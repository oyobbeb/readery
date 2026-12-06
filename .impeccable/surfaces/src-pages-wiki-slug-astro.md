---
version: 1
slug: "src-pages-wiki-slug-astro"
primary_target: "src/pages/wiki/[slug].astro"
related_targets: ["src/components/WikiIndex.astro", "src/pages/wiki/index.astro", "src/pages/wiki/k/[keyword].astro", "src/components/LinkPreview.astro"]
---

Scope: the owner's knowledge wiki: one document per concept (`/wiki/<slug>`), the table of contents (`/wiki`), one page per keyword (`/wiki/k/<keyword>`), and the hover card every wiki link shares. Mode: Read and look up.

Audience and job: the owner, looking something up or extending a note; developers arriving from a shared link. Understand one concept, see where it came from (references), follow `[[links]]` to neighbours, see which documents point here.
Content: front matter (title, aliases, keywords, summary, created, updated, drafted_by); Markdown body that opens with a 요약 list and ends with 관련 문서 and 참고 자료; wiki links resolved at build (missing targets stay grey); backlinks; inline SVG figures that draw in currentColor plus var(--accent).
Constraints: static build from D1 (published rows only; local drafts with `pnpm dev:drafts`); Korean prose; light and dark follow the system; the hover card is the only client script and opens only after a 2-second rest (pointer or keyboard focus), never on touch.
Unresolved: search; graph view; revision history is not exposed to the build; figure labels sized for a 400-wide viewBox read small on phones.

## Direction contract

THESIS: a Toss-like product page for a personal wiki (owner-pinned 2026-12-03, canvas mockup "Readery 위키 — 토스 결", replacing the Substack post page). Bold sans headings, grey rounded panels and pills, one blue. Refuses serif, hairline-ruled newsletter chrome and decorative imagery.

OWN-WORLD: the site tokens in Base.astro: white ground (#17171c dark), grey surface #f2f4f6, text #191f28 with greys #333d4b / #4e5968 / #626d7a, accent blue #2563df (#5b9bff dark) with tint #e8f0fe for keyword pills and wiki links; Pretendard only (mono for code); radius 16–20 for panels, pills fully round.

STORY: arrive from a link or the contents; read keywords (blue pills, each a link), the bold title, other names, the summary lede and the 요약 panel; read the body, resting on a blue link for two seconds to preview it; finish at 참고 자료 and the backlinks panel; go back to the contents. On the contents: keyword pills with counts, three most recently edited documents as grey cards, then every document as a row.

FIRST VIEWPORT (1440 and 390): header (wordmark left, 목록/위키/취향 as pills right, current one filled); keyword pills; title 38px (32px on phones); aliases; grey lede 19px; edited date with a "초안 Claude" pill; the 요약 panel.

FORM: owner-pinned Toss wiki (no concept roll). Keywords are plain words ("웹", not "웹 기본기"). The hover card: 340px, white with a hairline and a soft shadow, keyword pill, title, summary, "문서 열기 →".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
