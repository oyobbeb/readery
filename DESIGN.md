---
name: Readery
description: A Toss-like product feed and personal wiki for one reader's filtered tech reading, with a white ground, cool greys, rounded grey panels, fully round pills, bold Pretendard and one calm green.
colors:
  bg: "#ffffff"
  surface: "#f2f4f6"
  surface-2: "#e5e8eb"
  line: "#f2f4f6"
  line-2: "#e5e8eb"
  text: "#191f28"
  text-2: "#333d4b"
  text-3: "#4e5968"
  text-4: "#626d7a"
  accent: "#2b7a5b"
  accent-tint: "#e7f3ed"
  accent-ink: "#22654b"
typography:
  wordmark:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  doc-title:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2.375rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  section-title:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  item-title:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "-0.02em"
  panel-title:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.4
  lede:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.7
  prose:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.8
  body:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  meta:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
  stat:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, Pretendard Variable, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  inner: "6px"
  row: "16px"
  panel: "20px"
  pill: "999px"
spacing:
  edge-phone: "20px"
  edge-wide: "32px"
  column: "720px"
  wrap: "1024px"
  header: "64px"
  row: "16px 20px"
  section: "40px"
  day: "48px"
components:
  nav-pill:
    textColor: "{colors.text-3}"
    typography: "{typography.meta}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  nav-pill-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
  pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-3}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  pill-hover:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
  pill-accent:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-2}"
    typography: "{typography.meta}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  chip-interest:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  keyword-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-3}"
    typography: "{typography.meta}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  keyword-pill-active:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-ink}"
  grey-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "24px"
  feed-row:
    textColor: "{colors.text}"
    rounded: "{rounded.row}"
    padding: "16px 20px"
  feed-row-hover:
    backgroundColor: "{colors.surface}"
  entry-title:
    textColor: "{colors.text}"
    typography: "{typography.item-title}"
  entry-title-visited:
    textColor: "{colors.text-4}"
  wiki-card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "24px"
  wiki-card-hover:
    backgroundColor: "{colors.surface-2}"
  wikilink:
    textColor: "{colors.accent}"
  wikilink-missing:
    textColor: "{colors.text-4}"
  link-preview:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text-3}"
    rounded: "{rounded.row}"
    padding: "18px 20px"
    width: "340px"
  code-block:
    backgroundColor: "{colors.surface}"
    typography: "{typography.code}"
    rounded: "{rounded.row}"
    padding: "18px 20px"
  inline-code:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.inner}"
    padding: "0.125em 0.375em"
  stat-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.panel}"
    padding: "20px 22px"
  data-track:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "10px"
  data-bar:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    height: "10px"
---

# Design System: Readery

## Overview

**Creative North Star: "The Calm Product Feed"**

Readery is laid out like a well-made product app, not a publication. A plain header carries the wordmark on the left and three pills on the right. Below it, one column holds bold sans headlines, grey rounded panels and rows that light up grey under the pointer. The owner pinned this Toss-like world on 2026-12-03 for the whole site ("사이트 전체"), starting from the wiki mockup "Readery 위키 — 토스 결". It replaced the Substack front page of 2026-11-26, and the posts section was retired for a wiki in the same change. The page is white with cool, slightly blue greys. One green marks what is a link, a keyword, or the reason an item is here.

Density is an app feed's: generous rows, rounded grey grounds for grouping, and fully round pills for counts, keywords and status. Grouping comes from a tonal step (white, then grey panel, then a darker grey on hover), not from lines or shadows. The only floating layer is the wiki hover card, and it is the only element with a shadow. Every colour role has a dark twin, and the system colour scheme picks between them. No theme switch exists.

The owner refused a serif, newsletter chrome built from ruled headings, a side column and decorative imagery. Those refusals bind every surface.

**Key Characteristics:**
- White ground, cool blue-greys, one green; dark twins chosen by the system.
- Pretendard for everything, bold and tightly tracked in headings; mono only inside code.
- Rounded grey panels (20px) and rounded hover rows (16px) for grouping; pills fully round.
- A single 45rem column on every page, under a 64rem header.
- Flat at rest; one soft shadow, only on the floating link preview.
- Every text colour holds 4.5:1 on both white and the grey surface.

## Colors

A cool grey ramp on white with a single working green, mirrored by a dark twin for every role.

### Primary
- **Sea Green** (accent): wiki links, ordinary links inside wiki prose, "문서 열기 →" in the hover card, the focus outline, and every data mark (bars, histogram bins, highlights inside wiki figures). A muted green that is easy on the eyes, chosen in 2026-12 to replace the Toss-style blue; dark enough for 4.72:1 on the grey surface and 4.57:1 on its own wash. Dark twin #6fbf95.
- **Green Wash** (accent-tint): the ground of green pills ("N곳에서 화제", keyword pills, interest chips, the current keyword), text selection, and the histogram's pass band. Dark twin #1c2c24.
- **Deep Green** (accent-ink): text on Green Wash (6.08:1). Dark twin #9dd8b8.

### Neutral
- **White** (bg): the page ground, and the hover card's ground in light mode. Dark twin #17171c.
- **Toss Grey** (surface): the system's main grouping material. It forms the tool-news panel, 요약 panel, backlinks panel, updates panel, stat tiles, wiki cards, row hover grounds, current nav pill, grey pills and chips, code grounds, blockquotes, table header cells, data tracks and the histogram's drop band. Dark twin #202027.
- **Pressed Grey** (surface-2): hover on grey pills, keyword pills and wiki cards, a step darker than the ground they sit on. It is also the hover card's ground in dark mode. Dark twin #2c2c35.
- **Hairline** (line): the header's bottom edge, table cell rules, the 취향 colophon top. In light mode it equals Toss Grey, so it disappears on a grey panel. Dark twin #26262d.
- **Panel Rule** (line-2): dividers between rows inside a grey panel (tool news), table and hover-card outlines, the home colophon top, the dashed outline of the 2단계 placeholder, the underline of missing wiki links and colophon links, and the scrollbar. Dark twin #34343d.
- **Ink** (text): headings, titles, strong text, hovered nav and links. Dark twin #f9fafb.
- **Ink 2** (text-2): wiki prose body, tool-news lines, compact (maybe) titles, chips, values in data rows. Dark twin #e5e8eb.
- **Ink 3** (text-3): ledes, inactive nav pills, grey pill text, thread links, fold toggles, summaries in cards and rows, figure notes. Dark twin #b0b8c1.
- **Ink 4** (text-4): stamps, meta lines, dates, counts, aliases, captions, colophons, visited titles and missing wiki links. It was darkened from Toss grey600 #6b7684 (4.19:1 on the grey surface) to its current value (4.78:1). Dark twin #8b95a1.

### Named Rules
**The One Green Rule.** Green means "this is a link, a keyword, or why this is here", plus data marks, focus and selection. It is never a heading colour, a panel fill, a button slab or decoration. A green ground only appears as the pale Green Wash under a pill or chip.

**The Grey-Safe Rule.** Any colour used for text must reach 4.5:1 on Toss Grey as well as on White, because most text eventually sits inside a grey panel. That is why Ink 4 sits darker than its Toss original and the green was picked dark enough for the grey. New text colours are checked against the grey, not just against the page.

**The Twin Rule.** Every colour role ships a light and a dark value in the same custom property, and the system scheme picks. Components reference roles, never literal hex, so a new surface inherits dark mode for free.

## Typography

**Display Font:** Pretendard Variable (self-hosted, with Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic)
**Body Font:** Pretendard Variable, the same stack
**Label/Mono Font:** ui-monospace stack, for code only

**Character:** One Korean grotesque does all the work. Hierarchy comes from weight (700 to 800 against 400 to 500) and tight negative tracking on headings, the way a product app sets its titles. All text uses `word-break: keep-all`, so Korean wraps at word boundaries.

### Hierarchy
- **Wordmark** (800, 20px, -0.03em): "readery", top left in the header, always linking home.
- **Headline** (700, 32px at 48rem and up and 26px on phones, line-height 1.3, -0.03em, balanced): the home headline. Page titles on 위키 and 취향 use 32px at every width.
- **Document title** (700, 38px at 48rem and up and 32px on phones, -0.03em, balanced): wiki documents.
- **Section title** (700, 22px, line-height 1.35, -0.02em): day headings, wiki index sections and 취향 blocks. A count follows as a grey pill or as 15px 500 Ink 4 text.
- **Item title** (700, 19px, line-height 1.45, -0.02em): feed entries, wiki cards and document rows. Compact (maybe) entries drop to 17px 600 in Ink 2.
- **Panel title** (700, 17px, line-height 1.4): headings inside grey panels (도구 소식, 취향 업데이트) and figure titles. The 요약 and backlinks headings shrink to 15px 700.
- **Lede** (400, 19px at 48rem and up and 17px on phones, line-height 1.65 to 1.7, Ink 3): one-line summaries under a title.
- **Prose** (400, 17px, line-height 1.8, Ink 2): wiki body. Prose h2 is 26px 700 and h3 is 20px 700, both in Ink.
- **Body** (400, 16px, 1.6): interface default.
- **Meta** (15px): meta lines, stamps, nav pills, fold toggles (600), table text and captions.
- **Label** (500, 13px): pills, tool-news meta, dates in rows, colophons.
- **Stat** (700, 32px, -0.03em, tabular): the figure in a stat tile.

### Named Rules
**The One Face Rule.** Pretendard is the only face. Mono appears only inside code, and a serif never returns, not even for the wordmark or long prose.

**The Tabular Figures Rule.** Stamps, dates, counts, stat values and data labels use tabular numerals so columns of figures do not jitter.

## Layout

Each page is one centred column of 45rem (720px) plus the page edge on each side. The edge is 1.25rem on phones and 2rem from 48rem up, and it respects safe-area insets. The header spans a wider 64rem wrap, with the wordmark on the left and the nav pills on the right in a row at least 64px tall. No page has a side column at any width. 취향 stacks its blocks, its update panel and its statistics in the same column.

Hoverable rows (feed entries and wiki document rows) bleed 1.25rem past the column on each side, so their rounded hover ground extends beyond the text edge while the text stays aligned with everything else. Inside the column, grids exist only for repeated tiles: stat tiles auto-fit at a 10rem minimum, wiki cards at 14rem and 취향 figures at 26rem. From 40rem up, source bars put name, bar and value on one line. Below 48rem, tool-news rows stack the meta under the line.

Rhythm: page tops are 40 to 48px below the header, top-level sections on home and the wiki index are 40px apart, days are 48px apart, and 취향 blocks are 44px apart. Feed rows pad 16px by 20px (12px vertically when compact) and document rows 18px by 20px. Panels pad 20 to 24px. Prose paragraphs are 20px apart, with 52px above an h2.

### Named Rules
**The One Column Rule.** Everything sits in one 45rem column at every width. Wider screens get more margin, not more columns.

**The Bleed Row Rule.** A row that lights up on hover pulls out by its own padding (1.25rem) so its grey ground frames the text without shifting it out of line.

## Elevation & Depth

The system is flat and tonal. Grouping is a step in grey: White page, Toss Grey panel, Pressed Grey on hover. Grey panels sit on White and white pills sit on grey panels (backlinks). Lines are secondary. A Panel Rule divides rows inside a panel and a faint Hairline closes the header, but no heading stands on a rule. One shadow exists, and it belongs to the only element that floats: the wiki link preview. In dark mode a shadow barely reads, so the card also lifts its ground to Pressed Grey.

### Shadow Vocabulary
- **Floating card** (`box-shadow: 0 10px 30px rgba(25, 31, 40, 0.14)`; dark `0 10px 30px rgba(0, 0, 0, 0.5)`): the link preview only.

### Named Rules
**The Tonal Step Rule.** Depth at rest is a change of grey, never a shadow. A shadow means the element floats above the page and will go away.

**The Raised-In-Dark Rule.** Anything that floats also changes its ground in dark mode (to Pressed Grey), because the shadow alone disappears on a dark page.

## Shapes

Soft, consistent rounding in three sizes plus the full round. Panels, stat tiles and wiki cards use 20px. Rows, code blocks, blockquotes, tables, prose images, histogram bands and the hover card use 16px. Inline code and histogram bin tops use 6px. Pills, chips, nav items, data tracks and data bars are fully round (999px). Tables are outlined in Panel Rule with 16px corners and shrink to their content instead of stretching to the column (they scroll sideways when too wide). Inline code clones its rounded ground across line breaks. A dashed Panel Rule outline at 20px marks a feature that does not exist yet (the 2단계 placeholder on 취향).

### Named Rules
**The Full Round Rule.** Anything label-sized or navigational is fully round: nav items, pills, chips, keyword pills, count pills and data bars. Nothing small gets a 4 to 8px "almost pill".

## Components

### Header and Nav Pills
A plain app bar. The wordmark sits on the left. On the right are 목록 / 위키 / 취향 as fully round pills, 40px tall with 14px side padding, in Pretendard 500 15px Ink 3. Hover gives a Toss Grey ground with Ink text. The current section keeps that ground and steps to 700. A Hairline closes the header. The row wraps on narrow screens.

### Pills
The system's small label: fully round, 26px tall, 10px side padding, Pretendard 500 13px, no wrap.
- **Grey** (Toss Grey, Ink 3): status and other names, such as "초안 Claude", "2단계에서 생겨요" and backlinks. As a link it darkens to Pressed Grey with Ink text on hover. Inside a grey panel it flips to a White ground.
- **Green** (Green Wash, Deep Green): a keyword, or why an item is here ("N곳에서 화제"). As a link it turns Sea Green on hover.
- **Count pill**: day headings carry their count as a grey pill with tabular figures.

### Chips and Keyword Pills
Bigger pill-shaped lists. On 취향, interests are 44px Green Wash chips in 17px 700 Deep Green. Things the reader is not interested in are 36px grey chips in 15px 500 Ink 2, and followed tools are 32px grey chips at 14px. On the wiki index, keyword pills are 40px grey links with a 13px Ink 4 count inside. They darken on hover, and the current keyword (or 전체) turns Green Wash with Deep Green 700 text and count.

### Grey Panels
A Toss Grey block with 20px corners and 20 to 24px padding that groups one thing: 도구 소식 on home, 요약 at the top of a wiki document, 이 문서를 가리키는 문서 at its end, 취향 업데이트, and each stat tile. Headings inside are panel titles. Rows inside are divided by Panel Rule.

### Feed Entry
The home feed's signature row. The whole row is one link to the original article: a stretched pseudo-element covers the row, and thread links sit above it so they stay clickable. Items seen in more than one place carry a green "N곳에서 화제" pill above the title. Next comes the 19px 700 title, then a 15px Ink 4 meta line: the site, then discussion threads as Ink 3 links separated by middle dots, which underline and turn Ink on hover. On pointer devices the row takes a Toss Grey ground with 16px corners on hover. A visited title turns Ink 4, and that is the whole read state. Maybe items are listed compact inside a fold.

### Tool-News Row
Rows inside the 도구 소식 panel, divided by Panel Rule. The tool name is in Ink 700 and the change in Ink 2 at 15px. A 13px Ink 4 meta gives the date (MM.DD) and kind (릴리스, 새 API 문서, 블로그) in tabular figures. It is right-aligned from 48rem up and stacks under the line on phones. A visited tool name greys to Ink 3.

### Fold
A native disclosure set as text: a 15px 600 Ink 3 toggle at least 44px tall, with a 12px stroked chevron that rotates 90 degrees over 200ms (cubic-bezier(0.2, 0.8, 0.2, 1)). The contents fade in over the same 200ms. Motion is removed under reduced motion. It has no box and no button chrome.

### Wiki Card and Document Row
On the wiki index, the three most recently edited documents are grey cards: 20px corners, 24px padding, a green pill for the first keyword, a 19px 700 title, a three-line Ink 3 summary, and the edit date at the bottom in 13px Ink 4. Hover darkens the card to Pressed Grey. Every document then gets a bleeding row with the title and an optional grey "초안" pill, a 15px Ink 3 summary, and green keyword pills with the date pushed right. Hover gives the row a Toss Grey ground.

### Document Prose
Every document body goes through the shared `src/components/shared/Prose.astro` (`<Prose><Content /></Prose>`), so every document reads, cites and previews the same way. Shared document UI lives in `src/components/shared/` (Prose, LinkPreview, Diff), and what every document's Markdown goes through lives in `src/markdown.ts` (footnote labels, line diff). A new Markdown convention or visualisation (a figure style, a callout) is added there, never inside one page. Body text is 17px Ink 2 at a line height of 1.8, h2 is 26px 700 and h3 is 20px 700. A document that opens with 요약 shrinks that heading to a 15px label and turns its list into a grey panel. Prose links are Sea Green and underline on hover. Links that leave the site carry a small "↗". Blockquotes are 16px-cornered grey blocks in Ink 3. Code blocks sit on Toss Grey with 16px corners, Shiki light and dark token colours, and 14px mono. Inline code sits on Toss Grey with 6px corners. Tables, figures and images follow Shapes. Figure captions are 15px Ink 4 and centred. Inline SVG figures draw in currentColor plus Sea Green.

**Citations are footnotes, everywhere.** A claim that rests on a source carries a GFM footnote (`…정의한다[^rfc9110].`) at the claim, not a bare list at the end. In the text it shows as a 0.8em 600 Sea Green "[n]". The notes close the body under a visible "참고 자료" heading as a 15px Ink 3 numbered list. Each note reads "author, linked title ↗, venue, date" and ends with green "↩" links back ("↩²" for a second citation). The note or the citation a reader jumps to is tinted Green Wash. Resting on a footnote number for two seconds shows the note in the link preview card.

### Wiki Document
Green keyword pills (each a link to its keyword page) sit above the document title. Under the title come the aliases in 15px Ink 4, separated by middle dots, then the summary as a lede and a meta line with the edit date, the first-written date, a grey "초안 Claude" pill and, once published, a green "vN · 바뀐 내역" pill linking to the history. The body is Document Prose. The page ends with the backlinks panel and a quiet "← 위키 목차" link.
### Wiki History
`/wiki/<slug>/history/` lists the public versions newest first (the diff is the shared Diff component), each a grey panel with 20px corners: a chevron, a green "vN" pill, the one-line note in 17px 600 Ink, and the date with "+added −removed" in 13px Ink 4. The newest version is open. Its diff lists changed paragraphs with one paragraph of context on each side. Added lines sit on Green Wash in Deep Green with a "+" marker. Removed lines sit on the white ground in Ink 4 with a "−" marker. Context is Ink 3, clamped to two lines, and gaps fold to "…". There is no red: green means added and grey means removed. Screen readers hear "더함" and "뺌" before each line. v1 is a single row reading "처음 공개".

### Wiki Voices
A document the owner has rewritten in their own style has two versions, 내 문체 and the AI draft it rewrote, at `/wiki/<slug>/` and `/wiki/<slug>/ai/`. Under the meta line a segmented switch moves between them: a Grey Panel track with 999px corners and 4px padding holding two 15px 600 segments, the shown one lifted onto the White ground (Pressed Grey in dark) in Ink and the other in Ink 3. The switch replaces the "초안 Claude" pill, and in the index such a document carries a grey "내 문체" pill instead. In the history a 내 문체 version carries a grey "내 문체" pill after its "vN", and its first diff is against the AI draft, so the history shows what the owner changed.

### AI Share
How much of a document is still the AI draft, counted sentence by sentence: a sentence counts as the draft's when the draft has it word for word, and the share is the characters of those sentences over all prose characters (`src/wiki.ts` aiShare, floored so any rewrite reads under 100%). A document Claude drafted carries a grey 「AI 62%」 pill ringed in 1.5px Sea Green in its meta line; resting on it two seconds opens the shared hover card with the counts and, on a rewrite, "고친 곳 보기 →" to the history. A rewrite also gets 「AI 문장 표시」, a native checkbox drawn as a 30×18px switch (Ink 4 off, Sea Green on); on, the kept sentences sit on Green Wash with a 2px underline of the accent at 45%. The wiki index opens its list with the mosaic: a grey panel with "위키 전체 AI 사용률", the overall share in 40px 300, "N편 중 M편을 내 문체로 고쳤어요", one rounded square per document mixing the accent into the page from 16% (left as drafted) to full (a little over half rewritten), and a ramp legend. Each row ends with "AI N%" and a 32px ring whose accent arc is the rewritten part.

### Wiki Link and Link Preview
A wiki link is Sea Green 500 and underlines on hover. A link whose target does not exist stays Ink 4 at 400 with a dashed Panel Rule underline and a help cursor. Resting on a wiki link or a footnote number for 2000ms, by pointer or keyboard focus, opens a 340px preview card below the link (above it when there is no room, and kept 16px from the viewport edges). The card has a White ground (Pressed Grey in dark), a Panel Rule outline, 16px corners, the floating shadow, a green keyword pill, a 17px 700 title, a 14px Ink 3 summary and a 13px blue "문서 열기 →". For a footnote the card reads "각주 n" and shows the note itself, its source link live. It enters over 150ms with a fade and a 4px rise, and the entrance is skipped under reduced motion. It closes 180ms after the pointer leaves, stays open while hovered, and closes on Escape. It runs only on devices that report hover. On touch, a tap simply follows the link.

### Stat Tile and Data Marks
A stat tile is a grey panel with a 14px 600 Ink 3 label, a 32px 700 tabular figure and a 13px Ink 3 sub-line. Bars are a 10px Sea Green fill on a 10px Toss Grey track, both fully round. The histogram draws Sea Green bins with 6px top corners over a Toss Grey drop band and a Green Wash pass band, each with 16px corners and a 12px 600 label. Under forced colours, bars and bins switch to CanvasText.

### Named Rules
**The Whole-Row Rule.** A row that stands for one thing is one link, stretched over the row. Secondary links inside it are raised above the stretch, never nested.

**The Greyed Title Rule.** The read state is the title turning Ink 4 through :visited and nothing else. There is no 읽음 label, badge or icon.

**The Two-Second Rule.** Previews never open on a pass-by. They wait for a 2000ms rest, open on keyboard focus as well as pointer, and never open on touch.

## Do's and Don'ts

### Do:
- **Do** keep every page in the single 45rem column, with the page edge of 1.25rem on phones and 2rem from 48rem.
- **Do** group with a Toss Grey panel at 20px corners, and divide rows inside it with Panel Rule.
- **Do** make label-sized and navigational elements fully round (999px).
- **Do** check every text colour against Toss Grey as well as White (4.5:1 minimum), as Sea Green (4.72:1) and Ink 4 (4.78:1) do.
- **Do** reference colour roles so every element gets its dark twin automatically, and give anything floating a Pressed Grey ground in dark.
- **Do** make a row that stands for one thing a single stretched link, with secondary links raised above it.
- **Do** gate hover grounds on pointer devices with `(hover: hover)`, as the feed entry does.
- **Do** mark read items only by greying the title to Ink 4 through :visited.
- **Do** keep fold toggles and other primary tap targets at least 44px tall.

### Don't:
- **Don't** use a serif anywhere, including the wordmark and long prose.
- **Don't** stand headings on full-ink rules or build newsletter chrome from lines; group with grey, not rules.
- **Don't** use green for headings, panel fills or decoration; a green ground is only Green Wash under a pill or chip.
- **Don't** put a shadow on anything that does not float above the page.
- **Don't** add a side column, sidebar or second content column at any width.
- **Don't** add decorative imagery; the only pictures are figures that explain a wiki document.
- **Don't** bring back the retired Substack palette (deep green #2f5d50, warm proof greys) or the earlier ivory-and-clay look (#faf9f5, #d97757).

### Pending
- **Open item:** labels in inline SVG figures are drawn at 11 to 12px in a 400-wide viewBox, so they render small on phones.
- **Open item:** pills come in five heights (26, 32, 36, 40 and 44px) and are not yet reduced to a two-size scale. Grey pill links such as backlinks and document keywords are 26px tall, below the 44px target.
- **Open item:** rows, cards and pills have no pressed state on touch.
- **Owner-pinned placement, not a general pattern:** a pill above a heading appears in exactly two places, "N곳에서 화제" above a feed title and keyword links above a wiki document title. Both carry data or navigation. Other surfaces do not put labels above headings.
