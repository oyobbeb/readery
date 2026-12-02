---
name: Readery
description: A newsletter's pages for one reader's filtered tech reading and the owner's own essays, with white paper, near-black ink, hairlines, serif headlines and one deep green.
colors:
  bg: "#ffffff"
  surface: "#f6f6f4"
  surface-2: "#ececea"
  line: "#e6e6e6"
  line-2: "#cfcfcf"
  text: "#1c1c1c"
  text-2: "#3a3a3a"
  text-3: "#5c5c5c"
  text-4: "#6e6e6e"
  accent: "#2f5d50"
  accent-tint: "#e3eee9"
  accent-ink: "#244a40"
typography:
  wordmark:
    fontFamily: "Noto Serif KR, Nanum Myeongjo, AppleMyungjo, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Noto Serif KR, Nanum Myeongjo, AppleMyungjo, serif"
    fontSize: "2.625rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  section-title:
    fontFamily: "Noto Serif KR, Nanum Myeongjo, AppleMyungjo, serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  item-title:
    fontFamily: "Noto Serif KR, Nanum Myeongjo, AppleMyungjo, serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  prose:
    fontFamily: "Noto Serif KR, Nanum Myeongjo, AppleMyungjo, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.85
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
    lineHeight: 1.4
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, Pretendard Variable, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  none: "0"
  bar: "2px"
  inline-code: "4px"
  code: "6px"
spacing:
  edge-phone: "20px"
  edge-wide: "32px"
  column: "720px"
  post-column: "680px"
  row: "22px"
  section: "56px"
components:
  section-tab:
    textColor: "{colors.text-3}"
    typography: "{typography.meta}"
    height: "44px"
  section-tab-active:
    textColor: "{colors.text}"
  day-heading:
    textColor: "{colors.text}"
    typography: "{typography.section-title}"
    padding: "0 0 12px"
  entry-places:
    textColor: "{colors.accent}"
    typography: "{typography.label}"
  entry-title:
    textColor: "{colors.text}"
    typography: "{typography.item-title}"
  entry-title-visited:
    textColor: "{colors.text-3}"
  quiet-label:
    textColor: "{colors.text-4}"
    typography: "{typography.label}"
  code-block:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.code}"
    rounded: "{rounded.code}"
    padding: "18px 20px"
  inline-code:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.inline-code}"
    padding: "0.125em 0.375em"
  stat-tile:
    textColor: "{colors.text}"
    padding: "14px 0 0"
  data-bar:
    backgroundColor: "{colors.accent}"
    rounded: "{rounded.bar}"
    height: "10px"
  data-track:
    backgroundColor: "{colors.surface-2}"
    rounded: "{rounded.bar}"
    height: "10px"
---

# Design System: Readery

## Overview

**Creative North Star: "The Newsletter Front Page"**

Readery is set like a reader's own publication: one centred masthead, one reading column, titles set as headlines in a Korean serif, and nothing else on the page asking for attention. The owner chose this world on 2026-11-26 (mockup A, "Substack 결") to replace the ivory-and-clay look, which read as AI-made. The page is white paper with near-black ink. Grey hairlines separate rows, and a full-ink rule sits under each section heading. One deep green appears only where it explains something.

Density is a newspaper's, not a dashboard's. Rows are separated by space and a hairline, never by boxes. Lists of names are set as running text, and folded content waits behind a plain text toggle with a small chevron. Every colour role has a dark twin, and the system colour scheme picks between them. No theme switch exists.

The owner refused tinted grounds, pills, rounded panels and side columns, and those refusals bind every surface.

**Key Characteristics:**
- White ground, near-black ink, neutral greys; no warm or tinted paper.
- Noto Serif KR for the wordmark, headings, item titles, article prose and stat figures; Pretendard for all interface text.
- Hairline rows and full-ink heading rules instead of cards, panels or shadows.
- A single 45rem column on every page; articles narrow to 42.5rem.
- One deep green, used sparingly.
- Light and dark twins for every role, chosen by the system.

## Colors

A monochrome newsprint palette with one deep green, mirrored by a dark twin for every role.

### Primary
- **Press Green** (accent): marks why an item is here ("N곳에서 화제"), underlines links inside article prose, and fills the data marks on 취향 (bars, histogram bins). Inline SVG figures in posts draw their highlights with it. Dark twin #8cc4b2.
- **Green Tint** (accent-tint): text selection and the histogram's pass band. Dark twin #1d302a.
- **Green Ink** (accent-ink): the focus outline, prose link hover, and text set on the green tint. Dark twin #a8d6c7.

### Neutral
- **Paper** (bg): the only page ground. Dark twin #141414.
- **Proof Grey** (surface): the ground under code blocks and inline code, the placeholder ground behind covers, and the histogram's drop band. Dark twin #1e1e1e.
- **Track Grey** (surface-2): the empty track behind data bars. Dark twin #2a2a2a.
- **Hairline** (line): row separators, the masthead's bottom edge, the hairlines around the post meta, table cell rules, colophon tops. Dark twin #2a2a2a.
- **Strong Hairline** (line-2): the underline colour for hover on titles and quiet links, and the scrollbar. Dark twin #3d3d3d.
- **Ink** (text): body text, titles, the full-ink heading rules, the active tab underline, the blockquote rule. Dark twin #ececec.
- **Ink 2** (text-2): secondary prose such as quotes, tool-news lines, compact (maybe) titles and word lists. Dark twin #d4d4d4.
- **Ink 3** (text-3): ledes, inactive tabs, thread links, fold toggles, and visited titles. Dark twin #a9a9a9.
- **Ink 4** (text-4): meta lines, counts, dates, captions and quiet labels. Dark twin #949494.

### Named Rules
**The One Green Rule.** Green appears only for "N곳에서 화제", link underlines inside article prose, and data marks (bars, histogram bins, figure highlights), plus the focus outline and selection tint as interaction states. It is never a heading colour, a button fill, a background panel or decoration.

**The White Ground Rule.** The page ground is pure white (#141414 in dark). Grey fills are reserved for code, data tracks and the area behind a cover; a section, card or callout never gets a tinted ground.

**The Twin Rule.** Every colour role ships a light and a dark value in the same custom property, and the system scheme picks. Components reference roles, never literal hex, so a new surface inherits dark mode for free.

## Typography

**Display Font:** Noto Serif KR (with Nanum Myeongjo, AppleMyungjo, serif), loaded at 400 and 700 from Google Fonts
**Body Font:** Pretendard Variable (self-hosted, with -apple-system, Apple SD Gothic Neo, Malgun Gothic)
**Label/Mono Font:** ui-monospace stack, for code only

**Character:** A printed-essay serif carries everything a reader reads as content, and a neutral Korean grotesque carries everything that operates the page. The pairing reads as a publication, not an app.

### Hierarchy
- **Wordmark** (700, 32px on phones and 36px at 48rem and up on home, 24px elsewhere, -0.02em): "readery", centred in the masthead.
- **Headline** (700, 42px at 48rem and up, 32px on phones, line-height 1.3): article titles; page titles on 글 and 취향 use 32px.
- **Section title** (700, 26px at 48rem and up, 24px on phones, line-height 1.3): day headings, the archive heading and 취향 block titles, always over a full-ink rule with a Pretendard count at 15px Ink 4 on the right.
- **Item title** (700, 21px at 48rem and up, 20px on phones, line-height 1.45): digest items and archive rows. Compact (maybe) items drop to 17px in Ink 2.
- **Prose** (400, 19px at 48rem and up, 17px on phones, line-height 1.85): article body. Prose h2 is 26/24px and h3 is 21/20px, both serif 700.
- **Body** (Pretendard 400, 16px, 1.6): interface default. Ledes are Pretendard at 17px (20px/19px on the article page) in Ink 3.
- **Meta** (Pretendard 15px): meta lines, tabs, fold toggles, table text and captions.
- **Label** (Pretendard 500, 13px): quiet labels, dates in archive rows, tool-news meta and colophons. "N곳에서 화제" is this size in 700 and green.

### Named Rules
**The Two Voices Rule.** Serif is for what is read (wordmark, headings, titles, article prose, stat figures); Pretendard is for what is operated or annotated (tabs, meta, counts, captions, tables, toggles). Mono appears only inside code. A third face is never introduced.

**The Tabular Figures Rule.** Dates, counts, stat values and data labels use tabular numerals so columns of figures do not jitter.

## Layout

Each page is a single centred column: the content column is 45rem (720px) plus the page edge on each side. The edge is 1.25rem on phones and 2rem from 48rem up, and it respects safe-area insets. The article itself narrows to 42.5rem (680px). The masthead spans the wider 64rem wrap but centres its contents. No page uses a side column at any width; 취향 stacks its blocks, update log and statistics in the same single column.

Vertical rhythm is set by row padding and section gaps rather than by containers. Digest rows use 22px of vertical padding (15px when compact), archive rows 24px, and day sections are 56px apart. Prose blocks are 22px apart, with 52px above an h2. Only the data on 취향 uses a grid: stat tiles auto-fit at a 10rem minimum and figures at 26rem. Source bars put name, bar and value on one line from 40rem up. Tap targets for tabs and fold toggles are at least 44px tall.

### Named Rules
**The One Column Rule.** Everything sits in one reading column at every width. Wider screens get more margin, not more columns.

## Elevation & Depth

The system is flat. No box-shadow exists anywhere in the UI. Depth and grouping come from three kinds of line: a 1px Hairline between rows, a 1px full-Ink rule under section headings and table headers, and two hairlines bracketing the article meta line. The only soft shadow is inside the generated cover illustrations, where it belongs to the picture, not to the interface.

### Named Rules
**The Hairline Rule.** Rows are separated by a 1px hairline and space, never by boxes, shadows or alternating fills.

**The Ink Rule Rule.** A section heading stands on a 1px rule in full ink. The same ink line marks a table header and the left edge of a blockquote. Nothing else gets a full-ink line.

## Shapes

Corners are square. Covers, thumbnails, stat tiles, rows and the masthead all have square corners. Rounding is functional and small: 6px on code blocks and on images inside article prose, 4px on inline code, 2px on data bars and tracks, and 2px on the focus outline. Inline code uses clone box-decoration so its rounded ground survives a line break.

### Named Rules
**The Square Corner Rule.** Anything that frames content has square corners. Only code grounds (6px and 4px) and data bars (2px) round, and they stay small.

## Components

### Masthead and Sections
The masthead is a publication nameplate, not an app bar. The serif wordmark is centred, the home page adds an optional Ink 3 tagline (with collection time), and the three sections 목록 / 글 / 취향 sit below as text tabs 2rem apart. Tabs are Pretendard 500 at 15px in Ink 3, at least 44px tall, and turn Ink on hover. The current tab gets a 2px Ink underline. One Hairline closes the masthead. The wordmark links home except on home, where it is the h1.

### Digest Item
The digest's signature row. A serif item title links to the original article and opens it in a new tab. Under it, a Pretendard meta line at 15px in Ink 4 gives the site, then discussion threads as Ink 3 text links separated by middle dots. Items seen in more than one place carry "N곳에서 화제" in green 13px 700 Pretendard, which currently sits on its own line above the title (placement pending; see Do's and Don'ts). Hovering the title underlines it in Strong Hairline at 1.5px. A visited title turns Ink 3, and that is the whole read state. Maybe items are listed compact inside a fold.

### Tool-News Row
Plain rows with a Hairline under each. The tool name is in Ink 700 and the change is in Ink 2 at 15px. A right-aligned 13px Ink 4 meta shows the date (MM.DD) and the kind (릴리스, 새 API 문서, 블로그) with tabular figures. The meta wraps under the line on narrow screens. When visited, the tool name greys to Ink 3. The block's heading 도구 소식 is a small 13px Pretendard 700 label in Ink 3.

### Fold
A native disclosure set as text: a 15px Ink 3 toggle at least 44px tall with a 12px stroked chevron that rotates 90 degrees over 200ms (cubic-bezier(0.2, 0.8, 0.2, 1)). The contents fade in over the same 200ms. Motion is removed under reduced motion. No box, no border and no button chrome.

### Article
Under the masthead, the serif headline, Ink 3 lede and meta line come in that order. The meta line holds the work period and date, separated by middle dots and bracketed by hairlines. A 16:9 cover follows, then serif prose. Prose links are underlined in green at 1px and turn Green Ink on hover. Blockquotes are indented 20px behind a 1px Ink rule and set in Ink 2. Code blocks sit on Proof Grey with 6px corners, Shiki light and dark token colours, 14px mono and line-height 1.65. Tables switch to Pretendard 15px with hairline cells and an Ink rule under the header. Captions are Pretendard 15px Ink 4, centred. The foot is a hairline and a quiet "글 목록으로" back link.

### Post Archive
The newest post leads with a 16:9 cover and a serif headline (32px at 48rem and up). The rest are archive rows: serif title, a two-line Ink 3 lede, and a 13px Ink 4 date line, with a square thumbnail on the right. The thumbnail is 6.5rem and 1:1 on phones, and 9rem and 4:3 from 48rem up. Rows are separated by hairlines. Hover underlines the title in Strong Hairline.

### Quiet Label
A plain inline text label (Pretendard 500, 13px, Ink 4, no wrap) for work periods, stage notes and back links. As a link it carries a Strong Hairline underline that turns Ink on hover. It has no ground, border or radius. The class is still named `pill`, but nothing about it is a pill.

### Word List
Lists of names on 취향 (sources, topics) are running text: Pretendard 500 at 17px in Ink 2, each followed by a middle dot in Ink 4 except the last. Emphasised entries step up to serif 700 at 21px in Ink, and minor ones step down to 15px.

### Stat Tile and Data Marks
A stat tile is a 1px Hairline on top, a 14px Pretendard 600 label in Ink 3, a serif 700 32px figure with tabular numerals, and a 13px sub-line. Bars are a 10px Press Green fill on a Track Grey track, both with 2px corners. The histogram draws its bins in Press Green with 2px top corners. Under forced colours, bars and bins switch to CanvasText.

### Named Rules
**The Greyed Title Rule.** The read state is the title turning Ink 3 through :visited and nothing else. There is no 읽음 label, badge or icon, because a hidden ground-coloured label shows as a ghost in dark mode.

**The Running Text Rule.** Sources, threads, kinds and word lists are written as text separated by middle dots, never as chips, tags or pills.

## Do's and Don'ts

### Do:
- **Do** keep every page in the single 45rem column (42.5rem for the article) with the page edge of 1.25rem on phones and 2rem from 48rem.
- **Do** set section headings in Noto Serif KR 700 over a 1px full-ink rule, with any count in Pretendard 15px Ink 4 on the right.
- **Do** separate rows with a 1px hairline and vertical padding, not containers.
- **Do** reference colour roles (text, line, accent and so on) so every element gets its dark twin automatically.
- **Do** mark read items only by greying the title through :visited.
- **Do** write sources, threads and tags as middle-dot-separated text links.
- **Do** keep fold toggles, tabs and other tap targets at least 44px tall.

### Don't:
- **Don't** tint the page ground or give a section, card or callout a coloured or grey background; grey fills are for code and data tracks only.
- **Don't** use pills, chips or badges with a fill, border or radius, including for status or read state.
- **Don't** wrap content in rounded panels or cards; frames are square and usually just a hairline.
- **Don't** add a side column, sidebar or second content column at any width.
- **Don't** use green for headings, buttons, fills or decoration; it belongs to "N곳에서 화제", prose link underlines and data marks.
- **Don't** add box shadows to interface elements.
- **Don't** add a third typeface or set interface chrome in the serif.
- **Don't** bring back the retired ivory ground (#faf9f5), clay accent (#d97757) or warm-paper palette.

### Pending
- **Open with the owner:** whether "N곳에서 화제" stays on its own line above the item title (as in the approved mockup) or moves into the meta line. The craft floor reads a label above a heading as a kicker, so the current placement is not a pattern for other surfaces to copy until the owner decides.
- **Open item:** the pastel still-life palette in the generated covers (including clay #d97757 objects) is carried over from the retired look and is not part of this world. Covers keep their square frame and Proof Grey placeholder ground, but their palette is unresolved.
