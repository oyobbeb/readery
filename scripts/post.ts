// Our own articles, kept in D1 like a headless CMS: drafts and published posts both live there (the repo is public,
// so nothing about a post goes through git). The site build reads the published rows.
//   pnpm post init                 create the database (prints READERY_D1_ID for .env) and every table, posts and store.ts's
//   pnpm post push drafts/x.md     upsert a post from a file: front matter `title`, `description` (부제),
//                                        `period` (작업 시기, YYYY-MM[~YYYY-MM]), `slug` (default: file name);
//                                        status stays what it was; every change is kept as a revision
//   pnpm post pull <slug> [dir] [--rev N]   write the post (or revision N) back to <dir>/<slug>.md (default drafts/)
//   pnpm post history <slug>       list its revisions
//   pnpm post list
//   pnpm post publish <slug> | unpublish <slug>
// When live content changes (publish, unpublish, push of a published post) the Workers Builds deploy hook is called.
import { basename, join } from "node:path";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { configured, createDatabase, envFrom, query, requestRebuild } from "./lib/d1.ts";
import { parse, stringify } from "./lib/frontmatter.ts";
import { parsePeriod } from "./lib/period.ts";
import { SCHEMA as STORE_SCHEMA } from "./lib/store.ts";

type Post = { slug: string; title: string; description: string | null; period: string | null; status: "draft" | "published"; body_md: string; updated_at: string; published_at: string | null };
type Revision = { id: number; slug: string; title: string; description: string | null; period: string | null; body_md: string; created_at: string };

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS posts (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  period TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  body_md TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
)`,
  // Append-only history: a push that changes anything adds a row, so an overwrite can always be undone.
  `CREATE TABLE IF NOT EXISTS post_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  period TEXT,
  body_md TEXT NOT NULL,
  created_at TEXT NOT NULL
)`,
  `CREATE INDEX IF NOT EXISTS post_revisions_slug ON post_revisions (slug, id)`,
];

const env = envFrom();
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i < 0 ? undefined : args.splice(i, 2)[1];
};
const rev = flag("--rev");
const [cmd, arg, arg2] = args;
const now = () => new Date().toISOString();
const slugOk = (s: string) => /^[a-z0-9][a-z0-9-]*$/.test(s);

switch (cmd) {
  case "init": {
    if (!env.databaseId) {
      env.databaseId = await createDatabase(env, "readery");
      console.log(`created database readery\nadd to .env:\nREADERY_D1_ID=${env.databaseId}`);
    }
    for (const sql of [...SCHEMA, ...STORE_SCHEMA]) await query(env, sql);
    console.log("tables ready: posts, post_revisions, items, profile_revisions, judgments");
    break;
  }
  case "push": {
    if (!arg) throw new Error("push <file.md>");
    const { data, body } = parse(readFileSync(arg, "utf8"));
    const slug = data.slug ?? basename(arg).replace(/\.md$/, "");
    if (!slugOk(slug)) throw new Error(`slug must be lowercase letters, digits and dashes: ${slug}`);
    if (!data.title) throw new Error("front matter needs a title");
    parsePeriod(data.period); // refuse a malformed period before it reaches the site
    const row = [slug, data.title, data.description ?? null, data.period ?? null, body] as const;
    const [before] = await query<Post>(env, "SELECT status FROM posts WHERE slug = ?", [slug]);
    // Revision first, only when something differs from the latest one; then the post itself.
    const added = await query<{ id: number }>(
      env,
      `INSERT INTO post_revisions (slug, title, description, period, body_md, created_at)
       SELECT ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (
         SELECT 1 FROM post_revisions r WHERE r.id = (SELECT MAX(id) FROM post_revisions WHERE slug = ?)
           AND r.title = ? AND r.description IS ? AND r.period IS ? AND r.body_md = ?)
       RETURNING id`,
      [...row, now(), slug, data.title, data.description ?? null, data.period ?? null, body],
    );
    await query(
      env,
      `INSERT INTO posts (slug, title, description, period, body_md, updated_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(slug) DO UPDATE SET title = excluded.title, description = excluded.description, period = excluded.period, body_md = excluded.body_md, updated_at = excluded.updated_at`,
      [...row, now()],
    );
    console.log(added.length ? `pushed ${slug} (revision ${added[0].id})` : `pushed ${slug} (no change)`);
    if (added.length && before?.status === "published") console.log(await requestRebuild(env));
    break;
  }
  case "pull": {
    if (!arg) throw new Error("pull <slug> [dir] [--rev N]");
    const [post] = rev
      ? await query<Revision>(env, "SELECT * FROM post_revisions WHERE slug = ? AND id = ?", [arg, Number(rev)])
      : await query<Post>(env, "SELECT * FROM posts WHERE slug = ?", [arg]);
    if (!post) throw new Error(rev ? `no revision ${rev} of ${arg}` : `no post ${arg}`);
    const dir = arg2 ?? "drafts";
    mkdirSync(dir, { recursive: true });
    const data: Record<string, string> = { title: post.title, slug: arg };
    if ("status" in post) data.status = post.status;
    if (post.description) data.description = post.description;
    if (post.period) data.period = post.period;
    const file = join(dir, `${arg}.md`);
    writeFileSync(file, stringify(data, post.body_md));
    console.log(`wrote ${file}${rev ? ` (revision ${rev})` : ""}`);
    break;
  }
  case "history": {
    if (!arg) throw new Error("history <slug>");
    const rows = await query<Revision & { size: number }>(
      env,
      "SELECT id, created_at, title, length(body_md) AS size FROM post_revisions WHERE slug = ? ORDER BY id DESC",
      [arg],
    );
    for (const r of rows) console.log(`${String(r.id).padStart(4)} ${r.created_at.slice(0, 16)} ${String(r.size).padStart(6)}자  ${r.title}`);
    if (rows.length === 0) console.log("no revisions");
    break;
  }
  case "list": {
    const rows = await query<Post>(env, "SELECT slug, title, status, updated_at, published_at FROM posts ORDER BY updated_at DESC");
    for (const r of rows) console.log(`${r.status.padEnd(9)} ${r.updated_at.slice(0, 16)} ${r.slug}  ${r.title}`);
    if (rows.length === 0) console.log("no posts");
    break;
  }
  case "publish":
  case "unpublish": {
    if (!arg) throw new Error(`${cmd} <slug>`);
    const status = cmd === "publish" ? "published" : "draft";
    const rows = await query<{ slug: string }>(
      env,
      "UPDATE posts SET status = ?, published_at = CASE WHEN ? = 'published' THEN COALESCE(published_at, ?) ELSE published_at END WHERE slug = ? RETURNING slug",
      [status, status, now(), arg],
    );
    if (rows.length === 0) throw new Error(`no post ${arg}`);
    console.log(`${arg} is now ${status}`);
    console.log(await requestRebuild(env));
    break;
  }
  default:
    console.log(`usage: post init | push <file.md> | pull <slug> [dir] [--rev N] | history <slug> | list | publish <slug> | unpublish <slug>${configured(env) ? "" : "\n(D1 is not configured: see scripts/lib/d1.ts)"}`);
}
