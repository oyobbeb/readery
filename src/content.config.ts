// The wiki comes from D1 at build time, published rows only; drafts never reach the repo or the site.
// Without D1 credentials the site builds with an empty wiki, so a clone still builds.
// `pnpm dev:drafts` also shows drafts/wiki/*.md (local, git-ignored) so a draft can be read as a page before it goes to D1.
// Links are resolved here, across every document at once, so each page knows its backlinks and every link carries
// its target's summary for the hover card (src/wiki.ts).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { configured, envFrom, query } from "../scripts/lib/d1.ts";
import { parse } from "../scripts/lib/frontmatter.ts";
import { backlinks, index, linkify, toDoc, type Doc } from "./wiki.ts";

type Row = { slug: string; title: string; meta: string; body_md: string };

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
  }),
  loader: {
    name: "d1-wiki",
    async load({ store, parseData, renderMarkdown, logger }) {
      const env = envFrom({ ...process.env, ...import.meta.env });
      store.clear();
      if (!configured(env)) logger.warn("D1 is not configured; building without the wiki");
      const rows = configured(env) ? await query<Row>(env, "SELECT slug, title, meta, body_md FROM wiki_docs WHERE status = 'published'") : [];
      const published = rows.map((r) => toDoc(r.slug, { ...JSON.parse(r.meta), title: r.title }, r.body_md));
      const drafts = localDrafts();
      // A local draft with a published slug wins, so the edit is what you see.
      const docs = [...new Map([...published, ...drafts].map((d) => [d.slug, d])).values()];
      const byName = index(docs);
      const linked = docs.map((d) => ({ ...d, ...linkify(d.body, byName) }));
      const to = backlinks(linked);
      for (const d of linked) {
        const data = await parseData({
          id: d.slug,
          data: { title: d.title, aliases: d.aliases, keywords: d.keywords, summary: d.summary, draftedBy: d.draftedBy, created: d.created, updated: d.updated, backlinks: to.get(d.slug) ?? [] },
        });
        store.set({ id: d.slug, data, body: d.body, rendered: await renderMarkdown(d.body) });
      }
      logger.info(`${published.length} published document(s)${drafts.length ? `, ${drafts.length} local draft(s)` : ""}`);
    },
  },
});

export const collections = { wiki };
