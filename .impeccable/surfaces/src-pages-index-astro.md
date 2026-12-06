---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/me.astro"]
---

Scope: the home page (`/`), the reader's daily digest. Mode: Operate (scan, decide what to read, open it).

Audience and job: the owner, several times a day on a phone and a laptop: what is new for me, is anything about my tools, what is worth opening. Visitors who come for the wiki land here too, so the header offers 목록, 위키 and 취향.
Content: tool news (subscribed items, last 14 days; each tool's newest item, four tools at most, the rest folded); the newest 7 KST days of items the filter passed, ranked by places seen, then Jev confidence; maybe items folded per day; drop only counted. Titles link to originals; discussion threads are quiet text links.
Constraints: static build; no client JS of its own (the shared wiki hover card is the only script); Korean UI; light and dark follow the system (owner-pinned).
Unresolved: archive pages beyond 7 days; Korean summaries and title_ko; read state synced across devices.

## Direction contract

THESIS: a Toss-like product feed (owner-pinned 2026-12-03, "사이트 전체" with the wiki's Toss look, replacing the Substack front page of 2026-11-26). Bold sans headline, grey rounded panel for tool news, rows that light up grey on hover, pills for counts and "N곳에서 화제". Refuses serif, ruled newsletter chrome, a side column and decorative imagery.

OWN-WORLD: the tokens in Base.astro shared with the wiki: white ground (#17171c dark), grey surface #f2f4f6, text #191f28 with greys, one blue #2563df (#5b9bff dark) whose tint #e8f0fe carries "N곳에서 화제"; Pretendard only; radius 16–20, pills fully round.

STORY: read the headline and collection time, skim tool news in its grey panel, then each day under its bold heading with a count pill, most-discussed first; open a title; a title already opened turns grey. Maybe items wait folded.

FIRST VIEWPORT (390×844): header (wordmark left, 목록/위키/취향 pills right, 목록 filled); headline "관심사로 걸러 모은 오늘의 기술 글" and collection time; the 도구 소식 panel; the day heading "12월 6일 (일)" with its count pill; the first title with a blue "2곳에서 화제" pill above it. At ≥48rem the same single 45rem column, centered.

FORM: owner-pinned Toss feed (no concept roll; the card-catalog roll ce9acd04, the Toss + Anthropic blend and the Substack front page are retired). The :visited state only greys the title.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
