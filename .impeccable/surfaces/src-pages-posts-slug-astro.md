---
version: 1
slug: "src-pages-posts-slug-astro"
primary_target: "src/pages/posts/[slug].astro"
related_targets: ["src/pages/posts/index.astro"]
---

Scope: the owner's own publications: the article page (`/posts/<slug>`) and the list (`/posts`). Mode: Read.

Audience and job: developers and hiring readers arriving from a shared link, and the owner proofreading: understand one engineering story end to end, then find the next one.
Content: title, description (lede), work period, publish date, Markdown body with code blocks, tables, inline SVG figures that draw in currentColor plus var(--accent).
Constraints: static build from D1 (published rows only); Korean prose; light and dark follow the system; figures keep working through `--accent` and `currentColor`; covers are generated in code (no image files, no image service).
Unresolved: OG images from the same cover generator; revision history is not exposed to the build; series and tags do not exist.

## Direction contract

THESIS: A Toss-style tech article on Anthropic's warm ground, each post carrying a generated still-life cover. Refuses the magazine title page, serif display and stock or AI-generated imagery.

OWN-WORLD: the same ivory/warm-grey/clay tokens and Pretendard as the home page. Covers (src/cover.ts): a deterministic still life of blocks, cylinders, spheres and cones on a pale tinted tile (Anthropic's clay, cactus, iris, oat, fig; Toss's pale sky), soft gradients and a blurred shadow, chosen from the slug. Code on the surface panel with 12px corners; quotes as surface panels; links underlined in clay.

STORY: Arrive from a link, read period, title, lede, see the cover, read the body in a 680px column, return to 글 for the next post. On the list the newest post leads with a large cover; the rest are rows with a thumbnail.

FIRST VIEWPORT (1440 and 390): header; period pill and date; title 40px (32px on phones); lede 20px; the 16:9 cover with 16px corners; the first paragraph.

FORM: owner-pinned blend of toss.tech and anthropic.com/news with code-generated covers (no concept roll).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
