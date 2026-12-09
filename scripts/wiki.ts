// The wiki, kept in D1 like a headless CMS: drafts and published documents both live there (the repo is public, so
// nothing about a document goes through git). The site build reads the published rows.
//   pnpm wiki init                 create the database (prints READERY_D1_ID for .env) and every table, wiki and store.ts's
//   pnpm wiki push drafts/wiki/x.md [-m 메모]   upsert a document from a file; slug = file name. Front matter: title,
//                                        aliases, keywords, summary, created, updated, drafted_by. Status stays what it
//                                        was; every change is kept as a revision, with the note when given. The site
//                                        shows a published document's revisions from the one first published (/wiki/x/history/)
//   pnpm wiki pull <slug> [dir] [--rev N]   write the document (or revision N) back to <dir>/<slug>.md (default drafts/wiki/)
//   내 문체판: a file in a directory named `me` (drafts/wiki/me/x.md) is the owner's rewrite of x in their own style.
//     `pull x drafts/wiki/me` starts one from the AI version (later pulls get the rewrite); `push drafts/wiki/me/x.md`
//     keeps it as its own line of revisions beside the AI version, which stays as it is. The site shows the rewrite
//     and links the AI version next to it.
//   pnpm wiki history <slug>       list its revisions
//   pnpm wiki list
//   pnpm wiki publish <slug> [slug...] | unpublish <slug> [slug...]   (one rebuild per call)
// When live content changes (publish, unpublish, push of a published document) the Workers Builds deploy hook is called.
import { basename, dirname, join } from "node:path";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { configured, createDatabase, envFrom, query, requestRebuild } from "./lib/d1.ts";
import { parse, stringify } from "./lib/frontmatter.ts";
import { SCHEMA as STORE_SCHEMA } from "./lib/store.ts";

type Row = { slug: string; title: string; meta: string; status: "draft" | "published"; body_md: string; updated_at: string; published_at: string | null };
type Revision = { id: number; slug: string; title: string; meta: string; body_md: string; note: string | null; voice: "ai" | "me"; created_at: string };

const SCHEMA = [
  // meta: the rest of the front matter as JSON (aliases, keywords, summary, created, updated, drafted_by).
  `CREATE TABLE IF NOT EXISTS wiki_docs (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  meta TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  body_md TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
)`,
  // Append-only history: a push that changes anything adds a row, so an overwrite can always be undone.
  `CREATE TABLE IF NOT EXISTS wiki_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  meta TEXT NOT NULL,
  body_md TEXT NOT NULL,
  created_at TEXT NOT NULL,
  note TEXT, -- what changed, in a line (push -m)
  voice TEXT NOT NULL DEFAULT 'ai' CHECK (voice IN ('ai', 'me')) -- ai: the drafted version, me: the owner's rewrite
)`,
  `CREATE INDEX IF NOT EXISTS wiki_revisions_slug ON wiki_revisions (slug, id)`,
];

// Columns added after the first tables were made; on a database that has them the statement fails and is skipped.
const ADDED = [`ALTER TABLE wiki_revisions ADD COLUMN voice TEXT NOT NULL DEFAULT 'ai' CHECK (voice IN ('ai', 'me'))`];

const env = envFrom();
// drafts/wiki/me/x.md is the 내 문체 version of x.
const voiceOf = (dir: string) => (basename(dir) === "me" ? "me" : "ai");
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(name);
  return i < 0 ? undefined : args.splice(i, 2)[1];
};
const rev = flag("--rev");
const note = flag("-m") ?? null;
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
    for (const sql of ADDED) await query(env, sql).catch((e: Error) => { if (!/duplicate column/i.test(e.message)) throw e; });
    console.log("tables ready: wiki_docs, wiki_revisions, items, profile_revisions, judgments");
    break;
  }
  case "push": {
    if (!arg) throw new Error("push <file.md>");
    const { data, body } = parse(readFileSync(arg, "utf8"));
    const slug = basename(arg).replace(/\.md$/, "");
    if (!slugOk(slug)) throw new Error(`file name must be lowercase letters, digits and dashes: ${slug}`);
    const { title, status: _status, ...rest } = data;
    if (!title) throw new Error("front matter needs a title");
    const meta = JSON.stringify(rest);
    const voice = voiceOf(dirname(arg));
    const [before] = await query<Row>(env, "SELECT status FROM wiki_docs WHERE slug = ?", [slug]);
    if (voice === "me" && !before) throw new Error(`no document ${slug}: push the AI version (drafts/wiki/${slug}.md) first`);
    // Revision first, only when something differs from the latest one in the same voice; then the document itself.
    const added = await query<{ id: number }>(
      env,
      `INSERT INTO wiki_revisions (slug, title, meta, body_md, note, voice, created_at)
       SELECT ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (
         SELECT 1 FROM wiki_revisions r WHERE r.id = (SELECT MAX(id) FROM wiki_revisions WHERE slug = ? AND voice = ?)
           AND r.title = ? AND r.meta = ? AND r.body_md = ?)
       RETURNING id`,
      [slug, title, meta, body, note, voice, now(), slug, voice, title, meta, body],
    );
    // wiki_docs holds the AI version and the status; a 내 문체 version lives in its revisions only.
    if (voice === "ai")
      await query(
        env,
        `INSERT INTO wiki_docs (slug, title, meta, body_md, updated_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(slug) DO UPDATE SET title = excluded.title, meta = excluded.meta, body_md = excluded.body_md, updated_at = excluded.updated_at`,
        [slug, title, meta, body, now()],
      );
    const what = `${slug}${voice === "me" ? " (내 문체)" : ""}`;
    console.log(added.length ? `pushed ${what} (revision ${added[0].id})` : `pushed ${what} (no change)`);
    if (added.length && before?.status === "published") console.log(await requestRebuild(env));
    break;
  }
  case "pull": {
    if (!arg) throw new Error("pull <slug> [dir] [--rev N]");
    const dir = arg2 ?? "drafts/wiki";
    // Into a `me` directory: the latest 내 문체 version, or the AI version to start one from.
    const [mine] = !rev && voiceOf(dir) === "me"
      ? await query<Revision>(env, "SELECT * FROM wiki_revisions WHERE slug = ? AND voice = 'me' ORDER BY id DESC LIMIT 1", [arg])
      : [];
    const [doc] = mine
      ? [mine]
      : rev
        ? await query<Revision>(env, "SELECT * FROM wiki_revisions WHERE slug = ? AND id = ?", [arg, Number(rev)])
        : await query<Row>(env, "SELECT * FROM wiki_docs WHERE slug = ?", [arg]);
    if (!doc) throw new Error(rev ? `no revision ${rev} of ${arg}` : `no document ${arg}`);
    mkdirSync(dir, { recursive: true });
    const data: Record<string, string> = { title: doc.title, ...JSON.parse(doc.meta) };
    if ("status" in doc) data.status = doc.status;
    const file = join(dir, `${arg}.md`);
    writeFileSync(file, stringify(data, doc.body_md));
    console.log(`wrote ${file}${rev ? ` (revision ${rev})` : ""}`);
    break;
  }
  case "history": {
    if (!arg) throw new Error("history <slug>");
    const rows = await query<Revision & { size: number }>(
      env,
      "SELECT id, created_at, title, note, voice, length(body_md) AS size FROM wiki_revisions WHERE slug = ? ORDER BY id DESC",
      [arg],
    );
    for (const r of rows) console.log(`${String(r.id).padStart(4)} ${r.created_at.slice(0, 16)} ${r.voice === "me" ? "내 문체" : "AI    "} ${String(r.size).padStart(6)}자  ${r.title}${r.note ? `  — ${r.note}` : ""}`);
    if (rows.length === 0) console.log("no revisions");
    break;
  }
  case "list": {
    const rows = await query<Row>(env, "SELECT slug, title, status, updated_at FROM wiki_docs ORDER BY updated_at DESC");
    for (const r of rows) console.log(`${r.status.padEnd(9)} ${r.updated_at.slice(0, 16)} ${r.slug}  ${r.title}`);
    if (rows.length === 0) console.log("no documents");
    break;
  }
  case "publish":
  case "unpublish": {
    const slugs = args.slice(1);
    if (slugs.length === 0) throw new Error(`${cmd} <slug> [slug...]`);
    const status = cmd === "publish" ? "published" : "draft";
    for (const slug of slugs) {
      const rows = await query<{ slug: string }>(
        env,
        "UPDATE wiki_docs SET status = ?, published_at = CASE WHEN ? = 'published' THEN COALESCE(published_at, ?) ELSE published_at END WHERE slug = ? RETURNING slug",
        [status, status, now(), slug],
      );
      if (rows.length === 0) throw new Error(`no document ${slug}`);
      console.log(`${slug} is now ${status}`);
    }
    // One rebuild for the whole batch.
    console.log(await requestRebuild(env));
    break;
  }
  default:
    console.log(`usage: wiki init | push <file.md> [-m 메모] | pull <slug> [dir] [--rev N] | history <slug> | list | publish <slug...> | unpublish <slug...>${configured(env) ? "" : "\n(D1 is not configured: see scripts/lib/d1.ts)"}`);
}
