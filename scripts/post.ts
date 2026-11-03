// Our own articles. Drafts live in D1 (private, the repo is public); the site builds only the published ones.
//   npm run post -- init                 create the database (prints READERY_D1_ID for .env) and the table
//   npm run post -- push drafts/x.md     upsert a draft from a file: front matter `title`, `description` (부제),
//                                        `period` (작업 시기, YYYY-MM[~YYYY-MM]), `slug` (default: file name);
//                                        status stays what it was
//   npm run post -- pull <slug> [dir]    write the row back to <dir>/<slug>.md (default drafts/)
//   npm run post -- list
//   npm run post -- publish <slug> | unpublish <slug>
import { basename, join } from "node:path";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { configured, createDatabase, envFrom, query } from "./lib/d1.ts";
import { parse, stringify } from "./lib/frontmatter.ts";
import { parsePeriod } from "./lib/period.ts";

type Post = { slug: string; title: string; description: string | null; period: string | null; status: "draft" | "published"; body_md: string; updated_at: string; published_at: string | null };

const SCHEMA = `CREATE TABLE IF NOT EXISTS posts (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  period TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  body_md TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
)`;

const env = envFrom();
const [cmd, arg, arg2] = process.argv.slice(2);
const now = () => new Date().toISOString();
const slugOk = (s: string) => /^[a-z0-9][a-z0-9-]*$/.test(s);

switch (cmd) {
  case "init": {
    if (!env.databaseId) {
      env.databaseId = await createDatabase(env, "readery");
      console.log(`created database readery\nadd to .env:\nREADERY_D1_ID=${env.databaseId}`);
    }
    await query(env, SCHEMA);
    console.log("posts table ready");
    break;
  }
  case "push": {
    if (!arg) throw new Error("push <file.md>");
    const { data, body } = parse(readFileSync(arg, "utf8"));
    const slug = data.slug ?? basename(arg).replace(/\.md$/, "");
    if (!slugOk(slug)) throw new Error(`slug must be lowercase letters, digits and dashes: ${slug}`);
    if (!data.title) throw new Error("front matter needs a title");
    parsePeriod(data.period); // refuse a malformed period before it reaches the site
    await query(
      env,
      `INSERT INTO posts (slug, title, description, period, body_md, updated_at) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(slug) DO UPDATE SET title = excluded.title, description = excluded.description, period = excluded.period, body_md = excluded.body_md, updated_at = excluded.updated_at`,
      [slug, data.title, data.description ?? null, data.period ?? null, body, now()],
    );
    console.log(`pushed ${slug}`);
    break;
  }
  case "pull": {
    if (!arg) throw new Error("pull <slug> [dir]");
    const [post] = await query<Post>(env, "SELECT * FROM posts WHERE slug = ?", [arg]);
    if (!post) throw new Error(`no post ${arg}`);
    const dir = arg2 ?? "drafts";
    mkdirSync(dir, { recursive: true });
    const data: Record<string, string> = { title: post.title, slug: post.slug, status: post.status };
    if (post.description) data.description = post.description;
    if (post.period) data.period = post.period;
    const file = join(dir, `${post.slug}.md`);
    writeFileSync(file, stringify(data, post.body_md));
    console.log(`wrote ${file}`);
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
    break;
  }
  default:
    console.log(`usage: post init | push <file.md> | pull <slug> [dir] | list | publish <slug> | unpublish <slug>${configured(env) ? "" : "\n(D1 is not configured: see scripts/lib/d1.ts)"}`);
}
