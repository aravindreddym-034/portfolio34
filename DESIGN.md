---
name: Aravind Reddy M Portfolio
description: Flat minimalist Data Analyst portfolio built around rich blacks, crisp whites, hairline borders, and editorial serif-sans typography.
colors:
  ink-primary: "#09090b"
  ink-secondary: "#3f3f46"
  ink-muted: "#52525b"
  canvas-light: "#fafafa"
  surface-light: "#ffffff"
  surface-subtle-light: "#f4f4f5"
  border-light: "#e4e4e7"
  canvas-dark: "#09090b"
  surface-dark: "#111113"
  surface-subtle-dark: "#18181b"
  ink-primary-dark: "#fafafa"
  ink-secondary-dark: "#d4d4d8"
  ink-muted-dark: "#a1a1aa"
  border-dark: "#27272a"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.canvas-light}"
    rounded: "{rounded.full}"
    padding: "8px 14px"
  button-pill:
    backgroundColor: "{colors.surface-subtle-light}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.full}"
    padding: "8px 12px"
  card-surface:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: Aravind Reddy M Portfolio

## Overview

**Creative North Star: "The Editorial Ledger"**

This portfolio pairs the discipline of an analytical ledger with quiet editorial restraint. Every surface sits flat on a crisp paper canvas in light mode or rich obsidian black in dark mode, separated solely by 1px hairline borders and deliberate tonal shifts rather than drop shadows or decorative gradients.

Recruiter-essential proof—role, location, Resume PDF, project case studies, and direct contact—leads immediately while keeping the reading column calm, scannable, and free of visual noise.

**Key Characteristics:**
- Rich obsidian black (`#09090b`) and crisp paper white (`#fafafa`) polarity with high-contrast charcoal and zinc text steps.
- Zero drop shadows or colored glows; depth comes exclusively from surface stepping and 1px hairline borders.
- Classic editorial pairing of Instrument Serif (display & section headings) with Hanken Grotesk (UI, titles, and body copy).
- Strict single-column architectural spine framed by 60px diagonal hairline rails on larger viewports.

## Colors

The structural palette (surfaces, text, borders, and controls) is strictly monochrome across both themes using rich obsidian blacks and crisp whites. Brand logos, tool icons, the Spotify mark (`#1DB954`), and GitHub contribution heatmap cells (emerald ramp) retain their authentic semantic colors.

### Primary
- **Obsidian Ink** (`#09090b` in light / `#fafafa` in dark): Primary headings, primary pill CTA fills (`Resume`, `Get in Touch`), active progress indicators, and highest-emphasis text.

### Neutral
- **Canvas** (`#fafafa` light / `#09090b` dark): Page background behind the central reading column and diagonal side rails.
- **Surface** (`#ffffff` light / `#111113` dark): Flat elevated container ground for project cards, education/credential cards, Spotify player, About panel, and GitHub heatmap.
- **Subtle Surface** (`#f4f4f5` light / `#18181b` dark): Pill buttons, icon wells, skill tiles, and tag chips.
- **Secondary Ink** (`#3f3f46` light / `#d4d4d8` dark): Long-form body prose, card descriptions, and achievement bullets (`>= 9:1` contrast).
- **Muted Ink** (`#52525b` light / `#a1a1aa` dark): Dates, locations, tag metadata, and secondary links (`>= 4.5:1` contrast).
- **Hairline Border** (`#e4e4e7` light / `#27272a` dark): 1px structural dividers, card outlines, and container frames.

### Named Rules
**The Rich Contrast Rule.** Never drop secondary or heading text below `--ink-muted` (`#52525b` light / `#a1a1aa` dark). Subdued low-opacity grays (`opacity-20`, `opacity-40`) are banned so every label remains legible.
**The Structural Monochrome Rule.** Keep UI chrome, buttons, and surfaces within the rich black-and-white tonal ramp; reserve color strictly for authentic brand icons/logos, the Spotify mark, and GitHub contribution activity cells.

## Typography

**Display Font:** Instrument Serif (regular & italic, weight 400)
**Body Font:** Hanken Grotesk (weights 400, 500, 600, 700)

**Character:** Instrument Serif gives names, quotes, and section headings an unhurried editorial presence, while Hanken Grotesk keeps project descriptions, technical tags, and dates crisp and neutral.

### Hierarchy
- **Display** (400 italic, `1.875rem` to `2.5rem`, line-height `1.08`, tracking `-0.01em`): Hero name (`Aravind Reddy M`) and subpage titles (`Projects`, `Thoughts`).
- **Headline** (400, `1.5rem` to `1.625rem`, line-height `1.2`, tracking `-0.01em`): Section headings (`Education & Credentials`, `Projects`, `About`, `GitHub Activity`, `Thoughts`, `Stack I use`, `Let's connect`).
- **Title** (500, `1rem`, line-height `1.35`): Card titles, company/institution names, and list headers.
- **Body** (400, `0.9375rem` to `1rem`, line-height `1.65`, measure `65ch`): Bio copy, case-study paragraphs, and modal/article text.
- **Label** (500, `0.75rem` to `0.8125rem`, line-height `1.4`, `tabular-nums`): Metadata, dates, project tags, contribution counts, and pill controls.

### Named Rules
**The Real-Weight Rule.** Always load actual weights (`400`–`700`) for Hanken Grotesk rather than relying on faux browser bolding, and reserve Instrument Serif strictly for `400` regular/italic headings.
**The No-Kicker Rule.** Section headings stand on their own without eyebrow labels above them.

## Layout

The layout centers on an `896px` (`max-w-4xl`) outer frame. On `sm` (`640px+`) viewports, two `60px` diagonal hairline rails flank a `calc(100% - 120px)` inner reading column; every section shares identical `px-4 sm:px-8` horizontal padding so all headings, cards, dividers, and footers align to a single vertical edge.

Vertical cadence alternates generous section padding (`py-7 sm:py-8`) with full-width `1px` hairline dividers (`SectionBorder`). Project grids use equal-height `grid-cols-1 sm:grid-cols-2 gap-4 items-stretch` rows so paired cards match height regardless of title length.

## Elevation & Depth

This system uses **zero shadows** (`shadow-none`). Depth is expressed strictly through flat tonal layering (`Canvas` -> `Surface` -> `Subtle Surface`) and `1px` hairline borders (`--border-hairline`, strengthening to `--border-strong` on hover).

### Named Rules
**The Flat-By-Default Rule.** Cards, buttons, and modals carry no drop shadows or backdrop glows; state changes shift border contrast, fill tone, or opacity cleanly.

## Shapes

- **Cards & Panels:** Gently rounded rectangles (`12px` / `rounded-xl`) with `1px` hairline borders.
- **Media & Inner Thumbnails:** Crisp nested corners (`8px` / `rounded-lg`) inside padded card frames.
- **Controls, Tags & Badges:** Full pill geometry (`9999px` / `rounded-full`) for action buttons, social links, navigation capsules, and technology tags.

## Components

### Buttons
- **Shape:** Full pill (`9999px`) for primary header CTA (`Resume`) and circular icon controls (`32px × 32px`); rounded rectangle (`8px`) for full-width section CTAs (`Get in Touch`).
- **Primary:** Solid `Obsidian Ink` fill (`--ink-primary`) with inverse canvas text (`--background`), `8px 14px` padding, shifting to `85%` opacity on hover.
- **Secondary / Icon Pill:** `Subtle Surface` fill (`--surface-subtle`) with `1px` hairline border, darkening border to `--border-strong` and fill to `--surface-hover` on hover.

### Chips
- **Style:** `Subtle Surface` fill (`--surface-subtle`), `1px` hairline border, `12px` medium text (`--ink-secondary`), `rounded-full`.

### Cards / Containers
- **Corner Style:** `12px` (`rounded-xl`).
- **Background:** `Surface` (`--surface`: `#ffffff` light / `#111113` dark).
- **Shadow Strategy:** None (`flat`).
- **Border:** `1px solid var(--border-hairline)`, strengthening to `var(--border-strong)` on interactive hover.
- **Internal Padding:** `8px` frame padding on media-led project cards (`p-2`), `16px–20px` (`p-4 sm:p-5`) on credential and widget cards, `20px–24px` (`p-5 sm:p-6`) on prose/about panels.

### Navigation
- **Style:** Twin floating pill capsules (`bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-full h-8`) housing `Home` / `Back` links on the left and the view-transition theme toggle on the right.

## Do's and Don'ts

### Do:
- **Do** use CSS custom properties (`var(--surface)`, `var(--ink-primary)`, `var(--ink-secondary)`, `var(--ink-muted)`, `var(--border-hairline)`) for every color assignment.
- **Do** enforce equal-height grid alignment (`items-stretch` and `h-full`) across multi-column project cards.
- **Do** keep `tabular-nums` on all dates, visitor counters, star counts, and audio timestamps.

### Don't:
- **Don't** introduce colored drop shadows, glowing badges, or gradient pills.
- **Don't** use low-opacity text (`opacity-20` or `opacity-40`) that drops below 4.5:1 contrast.
- **Don't** add eyebrow kickers above section headings or nested shadows inside bordered cards.
