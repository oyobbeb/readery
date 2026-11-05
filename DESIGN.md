---
name: Readery
description: A daily, interest-filtered list of tech writing plus the owner's own articles, set as bold Korean rows on a warm ivory ground.
colors:
  ivory: "#faf9f5"
  oat-surface: "#f0eee6"
  oat-surface-2: "#e8e6dc"
  line: "#e8e6dc"
  line-strong: "#d1cfc5"
  ink: "#141413"
  ink-2: "#3d3d3a"
  ink-3: "#5e5d59"
  ink-4: "#73726c"
  clay: "#d97757"
  clay-tint: "#f5e1d8"
  clay-ink: "#9a4527"
  accent: "#c6613f"
  ivory-dark: "#141413"
  oat-surface-dark: "#1f1e1d"
  oat-surface-2-dark: "#30302e"
  line-dark: "#262624"
  line-strong-dark: "#3d3d3a"
  ink-dark: "#faf9f5"
  ink-2-dark: "#e8e6dc"
  ink-3-dark: "#b0aea5"
  ink-4-dark: "#9c9a92"
  clay-dark: "#d97757"
  clay-tint-dark: "#3a2a23"
  clay-ink-dark: "#eda587"
  accent-dark: "#e08a6c"
typography:
  display:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  display-phone:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.32
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.03em"
  lead-phone:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.45
    letterSpacing: "-0.02em"
  title-small:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.4
  lede:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.01em"
  prose:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
  caption:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
  wordmark:
    fontFamily: "Pretendard Variable, Pretendard, -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, Pretendard Variable, monospace"
    fontSize: "0.88em"
rounded:
  inline: "6px"
  tile: "12px"
  panel: "16px"
  pill: "999px"
spacing:
  edge-phone: "1.25rem"
  edge-wide: "2rem"
  row: "1.25rem"
  row-compact: "0.875rem"
  post-row: "1.5rem"
  day-gap: "2.5rem"
  section-gap: "3.5rem"
components:
  nav-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  nav-pill-hover:
    backgroundColor: "{colors.oat-surface}"
    textColor: "{colors.ink}"
  nav-pill-current:
    backgroundColor: "{colors.oat-surface-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  pill:
    backgroundColor: "{colors.oat-surface}"
    textColor: "{colors.ink-3}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  pill-hover:
    backgroundColor: "{colors.oat-surface-2}"
    textColor: "{colors.ink}"
  pill-clay:
    backgroundColor: "{colors.clay-tint}"
    textColor: "{colors.clay-ink}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  pill-hot:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "26px"
  read-mark-visited:
    backgroundColor: "{colors.oat-surface-2}"
    textColor: "{colors.ink-3}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  panel:
    backgroundColor: "{colors.oat-surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.panel}"
    padding: "20px 20px 12px"
  code-block:
    backgroundColor: "{colors.oat-surface}"
    rounded: "{rounded.tile}"
    padding: "18px 20px"
  quote:
    backgroundColor: "{colors.oat-surface}"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.tile}"
    padding: "16px 20px"
  cover:
    backgroundColor: "{colors.oat-surface}"
    rounded: "{rounded.panel}"
  cover-thumb:
    rounded: "{rounded.tile}"
    width: "13rem"
---

# Design System: Readery

## Overview

**Creative North Star: "Bold rows on warm ivory"**

Readery reads like a Toss tech-blog list set on Anthropic's newsroom ground: big, heavy Korean titles in one sans face, long calm rows separated by hairlines, a grey panel for side information, and small rounded pills for every label. The ground is a warm ivory with warm greys; one clay accent marks what deserves a second look. Nothing floats, nothing glows; depth comes from tone (ivory, then oat surface, then a darker oat) and from the code-generated still-life covers on the owner's articles.

Density is generous but finishable: the home page is a daily list you can get to the end of, the posts page is a lead post plus thumbnail rows, and an article is a single 680px reading column. Hierarchy is carried almost entirely by size and weight (Pretendard 700 at 20 to 40px against 400 body text) and by the grey ramp, not by colour or decoration.

The owner rejected magazine/editorial imitation, dark grounds with neon accents, overly decorative ornament, the earlier cream-paper serif look with terracotta, and the steel card-catalog look. Light and dark follow the system setting; every role has a dark twin.

**Key Characteristics:**
- Warm ivory ground and warm greys; clay as the single accent.
- One face, Pretendard, set bold and tight for titles; no serif anywhere.
- Rounded pills (999px) for navigation and every small label; 16px panels; 12px tiles.
- Flat: no box shadows; tone and hairlines separate things.
- Post covers are generated in code from the slug: same slug, same picture.
- Visited items show a quiet 읽음 pill and fade their title.

## Colors

A warm ivory-and-oat neutral ramp carries everything; clay appears only where an item has earned attention.

### Primary
- **Clay** (`clay`): solid fill of the hot pill (an item seen in three or more places), and the underline colour of links inside articles. Its dark twin is the same value.
- **Clay Tint** (`clay-tint`) with **Clay Ink** (`clay-ink`): the tinted pill for an item seen in two places, and the text selection colour (tint). Clay ink is also the hover colour of article links.
- **Figure Accent** (`accent`): reserved for inline SVG figures inside published posts, which draw with `currentColor` plus `var(--accent, …)`. The CSS custom property name `--accent` is permanent; renaming it breaks figures already published.

### Neutral
- **Ivory** (`ivory`): the page ground and the `theme-color`; also the paint of the hidden read mark.
- **Oat Surface** (`oat-surface`): the tool-news panel, plain pills, code blocks, quotes, inline code, cover backing, nav hover.
- **Oat Surface 2** (`oat-surface-2`): current nav pill, pill hover, visited read mark.
- **Line** (`line`) and **Line Strong** (`line-strong`): row hairlines and heading rules; strong is for hover underlines and the scrollbar thumb.
- **Ink 1 to 4** (`ink`, `ink-2`, `ink-3`, `ink-4`): titles; body and prose; ledes, secondary text, visited titles; dates, counts, metadata.

### Named Rules
**The One Clay Rule.** Clay is the only accent. It appears as a tinted pill (two places), a solid pill (three or more), the underline of article links (with its darker ink as the focus ring), and inside covers and the favicon. Never introduce a second accent hue in chrome.

**The Twin Rule.** Every colour role has a dark twin under `prefers-color-scheme: dark`; the system picks, there is no toggle. A new role ships with both values or not at all.

## Typography

**Display / Body Font:** Pretendard Variable (vendored dynamic subset, with -apple-system, Apple SD Gothic Neo, Malgun Gothic, sans-serif fallbacks)
**Mono Font:** the platform monospace stack (ui-monospace, SFMono-Regular, Menlo, Consolas), falling back to Pretendard for Hangul.

**Character:** Toss-like bold Korean sans: heavy weights, tight negative tracking on headings, `word-break: keep-all` so Hangul breaks at word boundaries.

### Hierarchy
The size scale is fixed at 13 / 15 / 17 / 20 / 24 / 32 / 40px (`--fs-*`).
- **Display** (700, 40px, 1.2 to 1.32, -0.035em): the posts page title and the article title from 48rem.
- **Display phone** (700, 32px): the article title below 48rem; also the lead post headline.
- **Lead** (700, 32px from 48rem, 24px on phones, -0.03em, balanced): the home page's one-line lead.
- **Headline** (700, 24px, 1.35): day headings, the 전체 글 list heading, article h2.
- **Title** (700, 20px, 1.45, -0.02em): entry titles, post-row headlines, article h3. Compact (maybe) entries drop to 17px / 600 in ink-2.
- **Lede** (400, 20px, 1.6): the article description under the title.
- **Prose** (400, 17px, 1.85): article body, in ink-2.
- **Body** (400, 16px, 1.6): base text.
- **Label** (600, 15px): nav pills, fold summaries; 15px also carries metadata and counts at 500/400.
- **Caption** (500, 13px): pills, dates, colophon.
- **Wordmark** (800, 20px, -0.03em): lowercase "readery".

### Named Rules
**The One Face Rule.** Pretendard is the only face; code uses the platform monospace stack. No serif, no second display face, no web-font service: the font is vendored and imported by the base layout.

**The Weight Carries It Rule.** Hierarchy comes from size and weight on the fixed scale; numbers use tabular figures. Do not add colour, caps, or letter-spaced labels to create hierarchy.

## Layout

One content width: 64rem plus a side edge of 1.25rem on phones and 2rem from 48rem, respecting safe-area insets. The header is a single row: wordmark left, pill nav right, 1.25rem above and below.

- **Home:** a single column on phones (lead, tool-news panel, days). From 60rem a two-column grid: days on the left, an 18.5rem tool-news panel sticky 1.5rem from the top on the right, 3.5rem apart; the lead spans both.
- **Days and rows:** a 24px day heading with a hairline under it; entries 1.25rem top and bottom with a hairline between; 2.5rem between days.
- **Posts:** a 40px title, then the lead post (cover first on phones; cover and text side by side at 1.15fr / 1fr with 2.5rem gap from 52rem), then 3.5rem down to the list: rows with text left and a thumbnail right (6.5rem at 4:3 on phones, 13rem at 16:10 from 48rem).
- **Article:** a 42.5rem (680px) reading column: meta row, title, lede, a 16:9 cover 2rem below, prose 2.5rem below that, a back-to-list pill 3.5rem after the end.

**The Finishable List Rule.** Content is rows separated by hairlines, never a card grid. External items get no thumbnails; only the owner's posts carry covers.

## Elevation & Depth

Flat. There is no `box-shadow` anywhere. Depth is tonal: ivory ground, oat surface for panels and code, darker oat for current and hover states, and 1px hairlines between rows. The only shadow in the system is painted inside the generated covers (a blurred ellipse under each object at 14% black), which belongs to the illustration, not the interface.

**The No Lift Rule.** Panels, pills and covers sit on the ground. Hover changes tone or adds an underline; it never raises.

## Shapes

Soft and rounded. Pills are fully rounded (999px) for navigation, labels, thread links, the read mark and the back link. Panels and large covers use 16px corners; code blocks, quotes, article images and row thumbnails use 12px; inline code and the focus ring use 6px. Rules are 1px hairlines; there are no outlined boxes. Fold chevrons are a small inline SVG stroke that rotates 90 degrees when open.

## Components

### Navigation
Two sections, 목록 and 글, as pills (36px tall, 14px side padding, 15px / 600). Default ink-3 on nothing; hover oat surface and ink; current page marked with `aria-current` in oat surface 2 and ink. The wordmark is the home link (and the page h1 on home).

### Pills
- **Plain:** oat surface, ink-3, 13px / 500, 26px tall. Thread links (Hacker News, GeekNews) and work periods. Linked pills darken to oat surface 2 on hover.
- **Clay (tinted):** clay tint with clay ink, 600: an item seen in two places, above its title.
- **Hot (solid):** clay with ink, 700: an item seen in three or more places.

Pills above a title carry data (a place count or a work period), never a section name.

### Tool-news panel
Oat surface, 16px corners, 20px padding (12px at the bottom). A 17px bold title, then rows: tool name bold in ink, the change in ink-2 at 15px, then date and kind at 13px; hairlines between rows; extra tools fold under "N개 더".

### Entry row and read mark
A row: optional place pill, the 20px bold title linking to the original (with 3.75rem right padding), then the site and thread pills at 15px ink-4.

**The Visited Ink Rule.** The 읽음 pill sits inside the title link so `:visited` can style it. Hidden, it is painted the opaque ground colour (background and text both ivory), because browsers keep the unvisited alpha: transparency would leak. Visited, it becomes an oat-surface-2 pill with ink-3 text at the row's top right, and the title fades to ink-3. Under forced colours the mark is removed entirely.

### Folds
Native `details` with an SVG chevron, 15px / 600 ink-3 summary, 44px tall target; content fades in over 200ms on `cubic-bezier(0.2, 0.8, 0.2, 1)`; motion is removed under reduced-motion.

### Generated cover
A deterministic still life drawn as inline SVG at build time from the slug (FNV-1a then mulberry32), so it needs no image file and no image service. The vocabulary: six palettes of pale ground and floor with three object colours (clay, cactus, iris, oat, fig, pale sky); two or three objects chosen from block, cylinder, sphere and cone, lit with a light-to-dark gradient; sometimes a small sphere stacked on a block or cylinder; a soft blurred floor shadow. 800×450 viewBox; lead and article covers at 16:9 with 16px corners, thumbnails with 12px. The favicon is drawn in the same language.

**The Same Slug Rule.** A cover is a pure function of its slug. Extend the palettes or shapes to grow the vocabulary; never hand-pick, upload, or generate an image for a post.

### Article prose
17px / 1.85 in ink-2; h2 24px and h3 20px in ink. Links in ink with a 1.5px clay underline, clay ink on hover. Code blocks on oat surface with 12px corners and 15px text, Shiki light/dark themes picked by the system scheme. Inline code on oat surface with 6px corners. Quotes are oat-surface panels in ink-3. Tables scroll horizontally with hairline rows.

### Focus
Every link and summary shows a 2px Clay Ink outline (`--clay-ink`), 3px offset, 6px corners. Plain clay is 2.96:1 on ivory, under the 3:1 non-text minimum, so the ring takes the darker ink of the same hue.

## Do's and Don'ts

### Do:
- **Do** follow the system colour scheme and give every new colour role a dark twin.
- **Do** keep clay as the only accent: tinted pill for two places, solid from three, article link underlines, and its darker ink as the focus ring.
- **Do** keep the `--accent` custom property name; published SVG figures read it.
- **Do** set titles in Pretendard 700 on the 13 / 15 / 17 / 20 / 24 / 32 / 40 scale, with the lead at 24px on phones and 32px from 48rem and the article title at 32px on phones and 40px from 48rem.
- **Do** hide the unvisited read mark by painting it the opaque ground colour and remove it under forced colours.
- **Do** generate post covers from the slug with `src/cover.ts`.

### Don't:
- **Don't** imitate a magazine or editorial layout.
- **Don't** use a dark ground with neon accents.
- **Don't** add overly decorative ornament.
- **Don't** bring back the cream-paper, serif and terracotta look, or the steel card-catalog look.
- **Don't** use a serif or a second face.
- **Don't** use box shadows or card grids; don't put thumbnails on external items.
- **Don't** use image files, stock or AI-generated imagery, or an image service for covers.
