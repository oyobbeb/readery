// The wiki comes from D1 at build time, published rows only; drafts never reach the repo or the site.
// Without D1 credentials the site builds with an empty wiki, so a clone still builds.
// `pnpm dev:drafts` also shows drafts/wiki/*.md (local, git-ignored) so a draft can be read as a page before it goes to D1.
// Links are resolved here, across every document at once, so each page knows its backlinks and every link carries
// its target's summary for the hover card (src/wiki.ts). A published document also carries its public history: the
// revision that was live when it was first published, then every push after; draft revisions before that stay private.
// When the owner has rewritten a document in their own style (a 내 문체 revision, src/wiki.ts Voice), the page shows
// that rewrite and carries the AI version, rendered, for /wiki/<slug>/ai/. Every document also carries how much of it is
// still the AI draft (src/wiki.ts aiShare); a rewrite renders with those sentences marked for 「AI 문장 표시」.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { configured, envFrom, query } from "../scripts/lib/d1.ts";
import { parse } from "../scripts/lib/frontmatter.ts";
import { koreanFootnotes } from "./markdown.ts";
import { aiShare, backlinks, history, index, linkify, toDoc, type Doc, type Voice } from "./wiki.ts";

type Row = { slug: string; title: string; meta: string; body_md: string };
type RevRow = { slug: string; title: string; meta: string; body_md: string; note: string | null; voice: Voice; created_at: string };

// drafts/wiki/x.md is the AI version of x, drafts/wiki/me/x.md its 내 문체 version (scripts/wiki.ts).
function localDrafts(dir: string): Doc[] {
  if (process.env.READERY_DRAFTS !== "1" || !existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, body } = parse(readFileSync(`${dir}/${f}`, "utf8"));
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
  voice: z.enum(["ai", "me"]),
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
    // Set when the page shows a 내 문체 version: the AI version it rewrote.
    ai: z.object({ title: z.string(), summary: z.string(), updated: z.string(), html: z.string() }).optional(),
    // Characters still the AI draft, of all. A document nobody drafted with AI keeps none.
    share: z.object({ kept: z.number(), total: z.number() }),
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
            `SELECT r.slug, r.title, r.meta, r.body_md, r.note, r.voice, r.created_at FROM wiki_revisions r JOIN wiki_docs d ON d.slug = r.slug
             WHERE d.status = 'published'
               AND r.id >= COALESCE((SELECT MAX(x.id) FROM wiki_revisions x
                                     WHERE x.slug = d.slug AND x.voice = r.voice AND x.created_at <= d.published_at), 0)
             ORDER BY r.id`,
          )
        : [];
      const revs = new Map<string, RevRow[]>();
      for (const r of revRows) revs.set(r.slug, [...(revs.get(r.slug) ?? []), r]);
      const published = rows.map((r) => toDoc(r.slug, { ...JSON.parse(r.meta), title: r.title }, r.body_md));
      const drafts = localDrafts("drafts/wiki");
      const myDrafts = localDrafts("drafts/wiki/me");
      // A local draft with a published slug wins, so the edit is what you see.
      const ai = new Map([...published, ...drafts].map((d) => [d.slug, d]));
      // The newest public 내 문체 revision (rows come oldest first), or a local one.
      const mine = new Map<string, Doc>();
      for (const r of revRows) if (r.voice === "me") mine.set(r.slug, toDoc(r.slug, { ...JSON.parse(r.meta), title: r.title }, r.body_md));
      for (const d of myDrafts) if (ai.has(d.slug)) mine.set(d.slug, d);
      const docs = [...ai.values()].map((d) => mine.get(d.slug) ?? d);
      const byName = index(docs);
      const linked = docs.map((d) => ({ ...d, ...linkify(d.body, byName) }));
      const to = backlinks(linked);
      const local = new Set([...drafts, ...myDrafts].map((d) => d.slug));
      const html = async (body: string) => koreanFootnotes((await renderMarkdown(body)).html);
      for (const d of linked) {
        const revisions = history(revs.get(d.slug) ?? []);
        // A version's date is its last public revision; a local draft keeps its front matter date.
        const lastOf = (voice: Voice, doc: Doc) => (!local.has(d.slug) && revisions.findLast((r) => r.voice === voice)?.date) || doc.updated;
        const original = mine.has(d.slug) ? ai.get(d.slug) : undefined;
        // Marked before links resolve, so a sentence break never falls inside a link's data-summary.
        const raw = mine.get(d.slug) ?? ai.get(d.slug)!;
        const share = aiShare(raw.body, original?.body ?? (raw.draftedBy ? raw.body : ""));
        const data = await parseData({
          id: d.slug,
          data: {
            title: d.title, aliases: d.aliases, keywords: d.keywords, summary: d.summary, draftedBy: d.draftedBy, created: d.created,
            updated: lastOf(original ? "me" : "ai", d), backlinks: to.get(d.slug) ?? [], revisions,
            ai: original && { title: original.title, summary: original.summary, updated: lastOf("ai", original), html: await html(linkify(original.body, byName).body) },
            share: { kept: share.kept, total: share.total },
          },
        });
        const rendered = await renderMarkdown(original ? linkify(share.body, byName).body : d.body);
        store.set({ id: d.slug, data, body: d.body, rendered: { ...rendered, html: koreanFootnotes(rendered.html) } });
      }
      logger.info(`${published.length} published document(s), ${mine.size} in 내 문체${drafts.length + myDrafts.length ? `, ${drafts.length + myDrafts.length} local draft(s)` : ""}`);
    },
  },
});

export const collections = { wiki };
