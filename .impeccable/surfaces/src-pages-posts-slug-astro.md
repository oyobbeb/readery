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
Unresolved: OG images from the same cover generator; revision history is not exposed to the build; series and tags do not exist (series is a line of prose for now); the cover palette still comes from the retired look.

## Direction contract

THESIS: a newsletter post (owner-pinned 2026-11-26, canvas mockup A "Substack 결"). The article is set like a printed essay: serif headline and serif body in one 680px column under the publication's masthead. Refuses panels, pills and rounded chrome around the text.

OWN-WORLD: the home page's white ground, ink, hairlines and single deep green. Noto Serif KR for title, headings and body (19px / 1.85); Pretendard for meta, captions, tables and UI; mono only for code. Code blocks on a pale neutral #f6f6f4 with 6px corners; quotes indented with a 1px ink rule; links underlined in green.

STORY: arrive from a link, read title, lede and the meta line between two hairlines (work period, date), see the cover, read the body, return to 글 for the next post. On the list, posts are archive rows: serif title, grey lede, date, thumbnail on the right; the newest leads larger.

FIRST VIEWPORT (1440 and 390): masthead; serif title 42px (32px on phones); lede 20px grey; meta line between hairlines; the cover; the first paragraph in serif.

FORM: owner-pinned Substack post page with code-generated covers (no concept roll).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
