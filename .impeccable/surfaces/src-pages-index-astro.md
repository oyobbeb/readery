---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/me.astro"]
---

Scope: the home page (`/`), the reader's daily digest. Mode: Operate (scan, decide what to read, open it).

Audience and job: the owner, several times a day on a phone and a laptop: what is new for me, is anything about my tools, what is worth opening. Visitors who come for the articles land here too, so the header offers 목록, 글 and 취향.
Content: tool news (subscribed items, last 14 days; each tool's newest item, four tools at most, the rest folded); the newest 7 KST days of items the filter passed, ranked by places seen, then Jev confidence; maybe items folded per day; drop only counted. Titles link to originals; discussion threads are quiet text links.
Constraints: static build, no client JS; Korean UI; light and dark follow the system (owner-pinned).
Unresolved: archive pages beyond 7 days; Korean summaries and title_ko; read state synced across devices.

## Direction contract

THESIS: a newsletter's front page (owner-pinned 2026-11-26, canvas mockup A "Substack 결", replacing the Toss + Anthropic ivory look the owner found AI-like). One centered masthead, one reading column, titles set like headlines. Refuses tinted grounds, pills, rounded panels and a side column.

OWN-WORLD: white ground, near-black ink #1c1c1c with neutral greys, hairlines #e6e6e6, a full-ink rule under each day heading, one deep green #2f5d50 used only for "N곳에서 화제" and link underlines. Noto Serif KR 700 for the wordmark, day headings and item titles; Pretendard for everything else. Square corners, no fills except code.

STORY: read the masthead (wordmark, tagline, collection time), skim tool news as plain rows, then each day under its ruled heading, most-discussed first; open a title; a title already opened turns grey. Maybe items wait folded.

FIRST VIEWPORT (390×844): centered serif wordmark, tagline with collection time, tabs 목록/글/취향 with an ink underline on the current one, a hairline; 도구 소식 rows; the day heading "11월 5일 (목)" over a full-ink rule with its count; the first serif title with "3곳에서 화제" in green above it. At ≥60rem the same single 45rem column, centered.

FORM: owner-pinned Substack publication front page (no concept roll; the earlier card-catalog roll ce9acd04 and the Toss + Anthropic blend are both retired). Kept: Pretendard for UI text. The :visited state only greys the title; the 읽음 label was dropped because hiding it in the ground colour left a ghost in dark mode.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
