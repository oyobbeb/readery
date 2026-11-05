---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

Scope: the home page (`/`), the reader's daily digest. Mode: Operate (scan, decide what to read, open it).

Audience and job: the owner, several times a day on a phone and a laptop: what is new for me, is anything about my tools, what is worth opening. Visitors who come for the articles land here too, so the header offers 목록 and 글.
Content: tool news (subscribed items, last 14 days; each tool's newest item, four tools at most, the rest folded); the newest 7 KST days of items the filter passed, ranked by places seen, then Jev confidence; maybe items folded per day; drop only counted. Titles link to originals; discussion threads are pills.
Constraints: static build from `data/`, no client JS; Korean UI; light and dark follow the system (owner-pinned).
Unresolved: archive pages beyond 7 days; Korean summaries and title_ko; read state synced across devices.

## Direction contract

THESIS: Toss tech blog clarity on Anthropic's warm ground (owner-pinned, 2026-11-05). A calm, finishable daily list: big bold Korean titles, why-it's-here as a clay pill above the title, threads as quiet pills. Refuses card grids, thumbnails for external items, and serif/paper styling.

OWN-WORLD: Anthropic ivory ground #faf9f5 with warm greys (surface #f0eee6, surface-2 #e8e6dc, text #141413 to #73726c), clay #d97757 as the one accent (tinted pill for 2 places, solid from 3), dark twin on #141413. Pretendard only; Toss-like weights and sizes (13/15/17/20/24/32/40). Rounded pills (999px) and 16px panels; no shadows.

STORY: Read the lead line and collection time, glance at the tool-news panel, then today's items most-discussed first; open a title; a visited item shows a 읽음 pill at the row's top right and its title fades. Maybe items wait folded.

FIRST VIEWPORT (390×844): header with lowercase bold wordmark and pill nav (목록 current); lead line "관심사로 걸러 모은 오늘의 기술 글" at 24px with the collection time; the grey tool-news panel (four rows, fold); the day heading "10월 12일 (월)" with its count; first item with "2곳에서 화제". At ≥60rem the tool panel sits sticky in a right column.

FORM: owner-pinned blend of toss.tech and anthropic.com/news (no concept roll; the earlier card-catalog roll ce9acd04 was rejected by the owner). Kept from it: the :visited read mark and Pretendard.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
