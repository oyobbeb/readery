// Our own articles come from D1 at build time, published rows only; drafts never reach the repo or the site.
// Without D1 credentials the site builds with no posts, so a clone still builds.
// `npm run dev:drafts` also shows drafts/*.md (local, git-ignored) so a draft can be read as a page before it goes to D1.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { configured, envFrom, query } from "../scripts/lib/d1.ts";
import { parse } from "../scripts/lib/frontmatter.ts";
import { parsePeriod } from "../scripts/lib/period.ts";

type Row = { slug: string; title: string; description: string | null; period: string | null; body_md: string; published_at: string };

function localDrafts(): Row[] {
  if (process.env.READERY_DRAFTS !== "1" || !existsSync("drafts")) return [];
  return readdirSync("drafts")
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, body } = parse(readFileSync(`drafts/${f}`, "utf8"));
      return { slug: data.slug ?? f.slice(0, -".md".length), title: data.title ?? f, description: data.description ?? null, period: data.period ?? null, body_md: body, published_at: new Date().toISOString() };
    });
}

const posts = defineCollection({
  // period: when the work happened ({ start, end } in YYYY-MM), shown next to the real publish date.
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    publishedAt: z.string(),
    period: z.object({ start: z.string(), end: z.string() }).optional(),
  }),
  loader: {
    name: "d1-posts",
    async load({ store, parseData, renderMarkdown, logger }) {
      const env = envFrom({ ...process.env, ...import.meta.env });
      store.clear();
      if (!configured(env)) logger.warn("D1 is not configured; building without published posts");
      const published = configured(env)
        ? await query<Row>(env, "SELECT slug, title, description, period, body_md, published_at FROM posts WHERE status = 'published' ORDER BY published_at DESC")
        : [];
      const drafts = localDrafts();
      // A local draft with a published slug wins, so the edit is what you see.
      for (const r of [...published, ...drafts]) {
        const data = await parseData({
          id: r.slug,
          data: { title: r.title, description: r.description ?? undefined, publishedAt: r.published_at, period: parsePeriod(r.period) },
        });
        store.set({ id: r.slug, data, body: r.body_md, rendered: await renderMarkdown(r.body_md) });
      }
      logger.info(`${published.length} published post(s)${drafts.length ? `, ${drafts.length} local draft(s)` : ""}`);
    },
  },
});

export const collections = { posts };
