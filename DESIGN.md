---
name: Nick Furlo
description: Personal résumé site that reads like an operations status page; current roles are services in service.
colors:
  graphite-ground: "#0e1013"
  panel: "#15181c"
  panel-raised: "#1b1f24"
  hairline: "#272c33"
  signal-white: "#e8eaed"
  slate-muted: "#9ba3ad"
  operational-green: "#3fb96b"
  infra-blue: "#5aa2f5"
  rescue-amber: "#e9a23b"
  research-violet: "#b294f2"
  award-gold: "#f0c76a"
typography:
  display:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline-close:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3.4vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.45rem, 2.4vw, 1.8rem)"
    fontWeight: 800
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.9vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  status:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 700
  title-entry:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
  label-nav:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.93rem"
    fontWeight: 500
  label:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 500
  meta:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 500
    lineHeight: 1.32
  meta-sm:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 500
  caption:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
  date:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.82rem"
    fontWeight: 400
    fontFeature: "tnum"
  small:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
  flag:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.3
  chip:
    fontFamily: "Figtree, Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
  data:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
  axis:
    fontFamily: "JetBrains Mono, ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    fontFeature: "tnum"
rounded:
  swatch: "2px"
  bar: "3px"
  summary: "4px"
  tag: "5px"
  thumb: "6px"
  button: "8px"
  panel: "12px"
  feature: "14px"
  portrait: "20px"
spacing:
  row-y: "1.2rem"
  row-x: "1.25rem"
  section: "clamp(4rem, 9vw, 6rem)"
  gutter: "clamp(1.1rem, 4vw, 2rem)"
  container: "64rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-white}"
    textColor: "{colors.graphite-ground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.button}"
    padding: "0.65rem 1.05rem"
  button-primary-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.graphite-ground}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.button}"
    padding: "0.65rem 1.05rem"
  button-small:
    backgroundColor: "{colors.signal-white}"
    textColor: "{colors.graphite-ground}"
    typography: "{typography.meta-sm}"
    rounded: "{rounded.button}"
    padding: "0.45rem 0.8rem"
  list-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "1.2rem 1.25rem"
  status-banner:
    backgroundColor: "rgba(63, 185, 107, .14)"
    textColor: "{colors.signal-white}"
    typography: "{typography.status}"
    rounded: "{rounded.panel}"
    padding: "1rem 1.25rem"
  contact-panel:
    backgroundColor: "rgba(63, 185, 107, .14)"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.feature}"
    padding: "clamp(1.5rem, 4vw, 2.6rem)"
  chip-award:
    textColor: "{colors.award-gold}"
    typography: "{typography.chip}"
    rounded: "{rounded.tag}"
    padding: "0.3rem 0.5rem"
  stack-tag:
    backgroundColor: "{colors.panel-raised}"
    textColor: "{colors.slate-muted}"
    typography: "{typography.data}"
    rounded: "{rounded.tag}"
    padding: "0.32rem 0.5rem"
  skip-link:
    backgroundColor: "{colors.operational-green}"
    textColor: "#06140b"
    rounded: "{rounded.thumb}"
    padding: "0.5rem 1rem"
---

# Design System: Nick Furlo

## Overview

**Creative North Star: "The Service Status Page"**

The site reads like the operations status page an IT team trusts. Current roles are services, marked "Operational" in green with live figures beside them; thirteen years of work collapse into one career timeline read at a glance; earlier roles, projects and publications are changelog rows. The register is calm, dark and exact: a graphite ground, panels lifted one step, hairline borders, and almost no decoration that is not also data.

Density is moderate and list-shaped. Content lives in bordered panels divided into rows, never in floating cards or equal-card grids. Color carries meaning only: green means "current / in service", and three track colors tag which line of work a row belongs to. Typography is one confident sans for everything people read, with a monospace reserved for figures, dates and data so numbers line up and look measured.

The system rejects the dark-dev-portfolio hero with a stat row and a grid of equal cards, and it rejects handwriting or novelty faces.

**Key Characteristics:**
- Graphite ground with one-step tonal panels and 1px hairlines.
- Green is a status, not a brand color.
- Three track colors (infra blue, rescue amber, research violet) identify line of work everywhere it appears.
- Figtree for language, JetBrains Mono for numbers.
- Bordered list panels with row dividers; no floating cards.
- One orchestrated motion: the timeline bars grow in once.

## Colors

A near-black graphite neutral scale carrying one status green and three categorical track hues.

### Primary
- **Operational Green** (operational-green): Means only "operational / current". Used on the "in service" banner, the Operational state dot and label, focus rings, link-underline hover, text selection, the skip link, and the contact panel tint. Its soft tint (14% alpha) fills the banner and contact panel; its line tint (40% alpha) borders them. Text set on a solid green fill (selection, skip link) uses the darkest step of its ramp (#06140b).

### Secondary (track colors)
- **Infra Blue** (infra-blue): IT Systems Engineering roles and projects.
- **Rescue Amber** (rescue-amber): Non-Profit Work (rescue, charity broadcast).
- **Research Violet** (research-violet): UI/UX Research.

Track colors appear as small swatches (role rows, legend), timeline bars, and as short text flags on a row of that line (the "Featured · in production" note under a project date takes its project's track color). They never fill panels or headings.

### Tertiary
- **Award Gold** (award-gold): Award chips on publications only, with a 45% border and 12% hover fill.

### Neutral
- **Graphite Ground** (graphite-ground): Page background and header (at 92% with blur).
- **Panel** (panel): Every bordered list panel.
- **Panel Raised** (panel-raised): Tech-stack tags inside panels.
- **Hairline** (hairline): All borders, row dividers, timeline year gridlines. Link underlines at rest and the scrollbar thumb use the next steps up its ramp.
- **Signal White** (signal-white): Primary text, the solid button fill, and the "still running" tick.
- **Slate Muted** (slate-muted): Secondary text, org names, role lines, descriptions, dates; 7.4:1 on the ground.

### Named Rules
**The Green Means Running Rule.** Operational Green marks only things that are current or in service (and interaction affordances: focus, selection, link hover, skip link). Never use it as decoration, for headings, or for past work.

**The Track Color Rule.** A track color names a line of work. Use the same hue for that line everywhere (role swatch, timeline bar, row flag), and never introduce a fourth track without a fourth line of work.

## Typography

**Display Font:** Figtree (self-hosted variable, 300-900; fallback Segoe UI, system-ui)
**Body Font:** Figtree
**Label/Mono Font:** JetBrains Mono (self-hosted; fallback ui-monospace, Cascadia Mono, Consolas)

**Character:** A friendly, sturdy geometric sans at heavy weights for headings, plain for reading; the mono is the instrument readout beside it.

### Hierarchy
The shipped ramp is fine-grained below 1rem: small text steps in 0.01-0.03rem increments, each tied to one job. Use the step for the job rather than inventing a new size.

- **Display** (800, clamp(2.5rem, 6vw, 4.4rem), 1, -0.035em): The name in the intro only.
- **Headline Close** (800, clamp(1.7rem, 3.4vw, 2.5rem), 1.05, -0.03em): The contact panel heading only.
- **Headline** (800, clamp(1.45rem, 2.4vw, 1.8rem), -0.02em): Section headings.
- **Lead** (400, clamp(1.1rem, 1.9vw, 1.3rem), 1.5): Intro sub, max 46ch.
- **Title** (700, 1.15rem, 1.35, -0.01em): Current-role titles; the About lead paragraph at 400 and 1.5.
- **Status** (700, 1.1rem): The "N roles in service" banner line.
- **Title Entry** (700, 1.08rem, 1.35): Changelog entry and project titles.
- **Body** (400, 1rem, 1.6): Copy; descriptions capped at 62-70ch.
- **Body Small** (0.95rem): Role descriptions, responsibility lists, button labels (700), capability and About sub-headings (700).
- **Label Nav** (500, 0.93rem): Header section links; capability list items.
- **Label** (0.92rem): Section side-notes, project role lines (muted, under the title), link rows (600).
- **Meta** (0.9rem): KPI rows, disclosure summaries (600), timeline labels (1.32), education detail.
- **Meta Small** (0.88rem): Small header button, footer, phone nav links.
- **Caption** (600, 0.85rem): Operational state label, timeline legend.
- **Date** (JetBrains Mono, 0.82rem, tabular): Changelog date column; timeline labels on narrow screens.
- **Small** (0.8rem): Portrait caption, banner "Updated" stamp, timeline org/date line.
- **Flag** (600, 0.78rem, 1.3): The track-colored note under a project date ("Featured · in production"), in Figtree inside the mono date column.
- **Chip** (600, 0.75rem, 0.02em): Award chips, Figtree.
- **Data** (JetBrains Mono, 500, 0.75rem, tabular): Stack tags.
- **Axis** (JetBrains Mono, 0.72rem, tabular): Timeline year axis.

KPI figures are JetBrains Mono 600 inside the Meta row; a KPI that is a word (Windows RDS) stays Figtree.

### Named Rules
**The Numbers Are Mono Rule.** Figures, dates, counts and year ranges are set in JetBrains Mono with tabular numerals; prose, labels, chips and word-valued KPIs are never set in mono.

## Layout

Single column inside a 64rem container with a fluid gutter (clamp(1.1rem, 4vw, 2rem)). Sections are separated by clamp(4rem, 9vw, 6rem). A section heading row puts the headline on the left and a muted side-note (often a mono range or count) on the right, baseline aligned, wrapping on narrow screens.

The intro is a two-column grid (text, then portrait at clamp(11rem, 20vw, 16rem)), vertically centered; it stacks below 52rem with the portrait at min(13rem, 60vw). Changelog rows are a two-column grid (8.5rem date column, content) that stacks below 36rem. The capabilities panel runs four columns divided by hairlines, then two below 52rem, then one below 36rem. Timeline rows pair a label column (10-16rem, 7.5rem on small screens) with a 12-year track.

Panel rows use 1.2-1.25rem padding on both axes. The header is sticky at 3.75rem.

## Elevation & Depth

Flat by default. Depth is tonal: ground, panel one step lighter, raised tag one step more, all separated by 1px hairlines. The only blur is the sticky header's backdrop (saturate 140%, blur 10px over a 92% ground).

### Shadow Vocabulary
- **Portrait offset (sanctioned exception)** (`box-shadow: 14px 14px 0 rgba(63,185,107,.14), 0 0 0 1px rgba(63,185,107,.14)`): The intro portrait only, at the owner's explicit request to carry over the previous site's drop shadow. It is not a general elevation token.

### Named Rules
**The No Floating Card Rule.** Nothing casts a shadow to lift off the page. Grouping is shown with a bordered panel and row dividers; the portrait offset is the single owner-sanctioned exception and does not extend to other surfaces.

## Shapes

Gently rounded, consistent corners, scaled to the size of the thing: 2px on track swatches, legend swatches and the "still running" tick; 3px on timeline tracks and bars and on focus rings; 4px on the disclosure summary's focus shape; 5px on chips and stack tags; 6px on the header thumbnail and skip link; 8px on buttons; 12px on every list panel and the timeline panel; 14px on the contact panel; 20px on the portrait. Panels that join (status banner over role rows) share one outline: the banner takes the top corners, the row panel the bottom. Borders are always 1px. Status dots are circles; track swatches are small rounded squares set inline before the title; the "still running" marker is a 3px vertical tick at a bar's end.

## Components

### Buttons
- **Shape:** Gently rounded (8px).
- **Primary:** Solid Signal White with Graphite text, 700 weight, padding 0.65rem 1.05rem; a trailing arrow icon nudges 3px right on hover. Hover lightens to pure white.
- **Ghost:** Transparent with a hairline border and white text; hover raises the border to Slate Muted.
- **Small:** padding 0.45rem 0.8rem (header Email button).
- **Focus:** 2px Operational Green outline, 3px offset, 3px radius (global).

### Chips
- **Award:** Figtree 600, 5px radius, Award Gold text with a 45% gold border; fills at 12% on hover. Sits in a wrapping row below a publication title.
- **Stack tags:** Mono on Panel Raised, no border, muted text, 5px radius, in a wrapping row.

### Cards / Containers (List Panels)
- **Corner Style:** 12px.
- **Background:** Panel.
- **Shadow Strategy:** None (see Elevation).
- **Border:** 1px Hairline around the panel and between rows.
- **Internal Padding:** 1.2-1.25rem per row.

### Navigation
- Sticky header, 92% graphite with blur and a bottom hairline. Left: 1.9rem photo thumbnail (6px radius) plus name in 700. Right: muted 500-weight section links that turn white on hover and for the section in view (scroll-spy sets aria-current), then the small solid Email button. Below 52rem the name hides and links scroll horizontally with a right-edge fade mask.
- A green skip link (6px radius, dark green text) appears top-left on focus.

### Status Banner + Role Rows (signature)
A green-tinted banner (14% tint, 40% border) with a check-circle icon and "N roles in service", a muted "Updated" stamp on the right. It opens a panel of role rows: an inline track square, the title, then the org in muted 500 after a middle-dot separator (the dot drops and the org moves to its own line below 36rem); an "Operational" label with a green dot on the right; a muted description; a KPI row (white mono figure + muted unit, word-valued KPIs in Figtree, an optional external link in 600 white); and an "All responsibilities" disclosure whose chevron rotates 90 degrees when open. Bullets everywhere are short 1.5px muted dashes.

### Career Timeline (signature)
A panel with a legend (track swatches plus a white "still running" tick), then one row per role on a shared 12-year axis: label and muted org/date line on the left, a track with faint yearly hairline gridlines on the right, and a bar positioned by months in its track color. Current roles end in a 3px white tick. Bars grow in from the left once, staggered 60ms, over 0.9s with cubic-bezier(.16, 1, .3, 1) when the chart enters view; static under reduced motion. A mono year axis runs underneath; on small screens only every third year shows and the org line hides.

### Changelog Entries
Rows in a list panel: mono muted date column (8.5rem) beside the content. On project rows a track-colored Figtree flag can sit under the date. Content is a title, then a muted role line (what Nick did), muted body (68ch), dash bullet points, stack tags, award chips, and a row of 600-weight links.

### Contact Panel
The closing call to action: a green-tinted panel (14px radius, 14% fill, 40% border) with an 800-weight headline and the solid email button aligned bottom-right.

## Do's and Don'ts

### Do:
- **Do** group content in bordered list panels (Panel fill, 1px Hairline, 12px radius) divided into rows.
- **Do** reserve Operational Green for current/in-service status and interaction affordances.
- **Do** tag every role or project with its track color consistently: infra blue for IT Systems Engineering, rescue amber for Non-Profit Work, research violet for UI/UX Research.
- **Do** set figures, dates and counts in JetBrains Mono with tabular numerals.
- **Do** put what Nick did on a project as a muted role line under its title, not as a label above it.
- **Do** keep motion to the single timeline reveal; every other change is an instant state change.
- **Do** end every path at the email call to action.

### Don't:
- **Don't** use floating cards, drop shadows or equal-card grids; the portrait offset is a one-off owner exception.
- **Don't** use green for decoration, headings or past work.
- **Don't** fill panels or headings with track colors.
- **Don't** put labels or chips above titles.
- **Don't** use handwriting or novelty display faces.
- **Don't** set prose, labels or chips in the monospace.
