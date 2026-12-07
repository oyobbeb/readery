// The wiki comes from D1 at build time, published rows only; drafts never reach the repo or the site.
// Without D1 credentials the site builds with an empty wiki, so a clone still builds.
// `pnpm dev:drafts` also shows drafts/wiki/*.md (local, git-ignored) so a draft can be read as a page before it goes to D1.
// Links are resolved here, across every document at once, so each page knows its backlinks and every link carries
// its target's summary for the hover card (src/wiki.ts). A published document also carries its public history: the
// revision that was live when it was first published, then every push after; draft revisions before that stay private.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { configured, envFrom, query } from "../scripts/lib/d1.ts";
import { parse } from "../scripts/lib/frontmatter.ts";
import { koreanFootnotes } from "./markdown.ts";
import { backlinks, history, index, linkify, toDoc, type Doc } from "./wiki.ts";

type Row = { slug: string; title: string; meta: string; body_md: string };
type RevRow = { slug: string; title: string; body_md: string; note: string | null; created_at: string };

const DRAFTS = "drafts/wiki";
function localDrafts(): Doc[] {
  if (process.env.READERY_DRAFTS !== "1" || !existsSync(DRAFTS)) return [];
  return readdirSync(DRAFTS)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, body } = parse(readFileSync(`${DRAFTS}/${f}`, "utf8"));
      return toDoc(f.slice(0, -".md".length), data, body);
    });
}

const link = z.object({ slug: z.string(), title: z.string() });
const revision = z.object({
  n: z.number(),
  date: z.string(),
  note: z.string(),
  title: z.string().optional(),
  added: z.number(),
  removed: z.number(),
  lines: z.array(z.object({ op: z.enum([" ", "+", "-", "…"]), text: z.string() })),
});
const wiki = defineCollection({
  schema: z.object({
    title: z.string(),
    aliases: z.array(z.string()),
    keywords: z.array(z.string()),
    summary: z.string(),
    draftedBy: z.string().optional(),
    created: z.string(),
    updated: z.string(),
    backlinks: z.array(link),
    revisions: z.array(revision),
  }),
  loader: {
    name: "d1-wiki",
    async load({ store, parseData, renderMarkdown, logger }) {
      const env = envFrom({ ...process.env, ...import.meta.env });
      store.clear();
      if (!configured(env)) logger.warn("D1 is not configured; building without the wiki");
      const rows = configured(env) ? await query<Row>(env, "SELECT slug, title, meta, body_md FROM wiki_docs WHERE status = 'published'") : [];
      const revRows = configured(env)
        ? await query<RevRow>(
            env,
            `SELECT r.slug, r.title, r.body_md, r.note, r.created_at FROM wiki_revisions r JOIN wiki_docs d ON d.slug = r.slug
             WHERE d.status = 'published'
               AND r.id >= COALESCE((SELECT MAX(x.id) FROM wiki_revisions x WHERE x.slug = d.slug AND x.created_at <= d.published_at), 0)
             ORDER BY r.id`,
          )
        : [];
      const revs = new Map<string, RevRow[]>();
      for (const r of revRows) revs.set(r.slug, [...(revs.get(r.slug) ?? []), r]);
      const published = rows.map((r) => toDoc(r.slug, { ...JSON.parse(r.meta), title: r.title }, r.body_md));
      const drafts = localDrafts();
      // A local draft with a published slug wins, so the edit is what you see.
      const docs = [...new Map([...published, ...drafts].map((d) => [d.slug, d])).values()];
      const byName = index(docs);
      const linked = docs.map((d) => ({ ...d, ...linkify(d.body, byName) }));
      const to = backlinks(linked);
      for (const d of linked) {
        const revisions = history(revs.get(d.slug) ?? []);
        // The last public revision is when it was last edited; a local draft keeps its front matter date.
        const updated = (!drafts.some((x) => x.slug === d.slug) && revisions.at(-1)?.date) || d.updated;
        const data = await parseData({
          id: d.slug,
          data: { title: d.title, aliases: d.aliases, keywords: d.keywords, summary: d.summary, draftedBy: d.draftedBy, created: d.created, updated, backlinks: to.get(d.slug) ?? [], revisions },
        });
        const rendered = await renderMarkdown(d.body);
        store.set({ id: d.slug, data, body: d.body, rendered: { ...rendered, html: koreanFootnotes(rendered.html) } });
      }
      logger.info(`${published.length} published document(s)${drafts.length ? `, ${drafts.length} local draft(s)` : ""}`);
    },
  },
});

export const collections = { wiki };
