---
version: alpha
name: Aghili Labs
description: Free, browser-executable interactive engineering labs in programming, data engineering, systems, and AI by Dr. Ali Sadeghi Aghili, presented with the precision of an open technical laboratory notebook.
colors:
  ground: "#F1F2F0"
  surface: "#FFFFFF"
  surface-alt: "#E6E8EC"
  featured-surface: "#F3F6FB"
  ink: "#121722"
  muted: "#495261"
  signal: "#1652C2"
  signal-hover: "#10409D"
  dark-ground: "#17191D"
  dark-surface: "#1F2228"
  dark-signal: "#2360D4"
  dark-signal-text: "#7CB0FF"
  status-live: "#15664C"
  status-review: "#96540E"
  workbench: "#111622"
  workbench-surface: "#182030"
  workbench-ink: "#F0F3F8"
  workbench-muted: "#ADB8CA"
  workbench-cobalt: "#2558B8"
  workbench-brass: "#E2A84B"
  support-bg: "#10213F"
  support-surface: "#172C52"
  support-link: "#EBB964"
typography:
  display-fa:
    fontFamily: "Vazirmatn"
    fontSize: "clamp(2rem, 4.4vw, 3.35rem)"
    fontWeight: 700
    letterSpacing: "0"
  display-latin:
    fontFamily: "Bricolage Grotesque"
    fontSize: "clamp(2.1rem, 4.6vw, 3.5rem)"
    fontWeight: 700
    letterSpacing: "-0.025em"
  body-fa:
    fontFamily: "Vazirmatn"
    fontSize: "1rem"
    lineHeight: 1.75
  body-latin:
    fontFamily: "IBM Plex Sans"
    fontSize: "1rem"
    lineHeight: 1.65
  code:
    fontFamily: "IBM Plex Mono"
    fontSize: "0.875rem"
    lineHeight: 1.6
rounded:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
---

## Overview

Aghili Labs is an independent, open-access interactive learning suite created by Dr. Ali Sadeghi Aghili (PhD Industrial Engineering — Automation; data practitioner since 2012; instructor at Sharif University of Technology Training Center). Learners execute real Python, SQL, R, Git, dbt, DVC, and command-line challenges inside their browser without installation, prioritizing learners in Iran while remaining open globally.

The visual world comes from **Persian cobalt engineering blueprints, mineral drafting paper, and burnished brass instruments**: crisp mineral stone grounds (`#F1F2F0`), pure white elevated cards (`#FFFFFF`), deep obsidian-ink typography (`#121722`), an ownable Persian Cobalt primary signal (`#1B4596`), deep obsidian consoles strictly for executable code (`#111622`), and a distinct deep Persian Lapis night band (`#10213F`) warmed by burnished brass (`#E2A84B`) for the human mission & donation workbench.

## Colors

- **Ground (`#F1F2F0`):** Neutral mineral drafting paper (`HSL 90°, 8%, 95%`). Eliminates the generic warm-cream default while delivering clear tonal separation beneath pure `#FFFFFF` elevated cards.
- **Surface (`#FFFFFF`) & Surface Alt (`#E6E8EC`):** Crisp elevated cards, input fields, and quiet structural zones separated by 1px mineral hairlines (`#D4D8DF` / `#B4BCC9`). Flagship ready cards sit on blueprint paper (`#F3F6FB` with `#BDCBE2` hairline).
- **Ink (`#121722`):** Deep mineral navy-charcoal (`16.5:1` contrast on `#F1F2F0`).
- **Muted (`#495261`):** Cool slate-graphite (`7.1:1` contrast on `#F1F2F0`, `7.9:1` on `#FFFFFF` — exceeds WCAG AAA).
- **Signal (`#1652C2` light / `#2360D4` fill + `#78ACFF` text dark):** Energetic Persian Cobalt / Lapis Blueprint Ink (`6.96:1` with white text in light mode; `7.8:1` text link contrast in dark mode). Single unmistakable primary action and interactive focus accent across both themes.
- **Dark Mode (`html[data-theme="dark"]`):** First-class graphite-obsidian theme (`#17191D` ground, `#1F2228` elevated cards, `#F1F3F7` primary ink, `#AAB3C2` muted ink, `#5CC7A4` live status, `#E8A74C` review status) synced to `prefers-color-scheme` and `localStorage` (`aghili-labs:theme`) with a zero-flash inline `<head>` boot script and accessible header toggle.
- **Status Live (`#15664C`):** Deep pine (`6.9:1` on `#FFFFFF`). Strictly marks published, browser-executable courses and passing sandbox assertions.
- **Status Review (`#96540E`):** Burnished brass ochre (`5.9:1` on `#FFFFFF`, complementary warm balance to Persian Cobalt). Strictly marks nearly complete courses in final review.
- **Code Workbench (`#111622` / `#182030`) & Support Lapis Band (`#10213F` / `#172C52`):** Deliberately separated dark worlds — obsidian console for executable code (with cobalt `#2558B8` active tab, warm brass `#E2A84B` Run trigger, and `#8CB8FF` link) and deep Persian Lapis night for the mission & support section (with warm burnished brass `#E2A84B` donation CTA and `#EBB964` links).

## Typography

- **Persian (`fa`, RTL default):** `Vazirmatn` (400, 500, 600, 700) across display and body — eliminating mismatched rounded/poster display fonts (`Lalezar`, `Baloo Bhaijaan 2`) in favor of engineered legibility, balanced headings (`text-wrap: balance`), `letter-spacing: 0`, and Persian tabular numerals.
- **English & German (`en`, `de`, LTR):** `Bricolage Grotesque` (500, 600, 700) for display headings paired with `IBM Plex Sans` (400, 500, 600, 700) for technical prose and controls (`hyphens: auto` on `:lang(de)`).
- **Code & Sandbox (`dir="ltr"`):** `IBM Plex Mono` (400, 500, 600) strictly for executable code snippets, CLI commands, SQL queries, course slugs, and sandbox console output — never for decorative UI labels or buttons.
- **Scale & Measure:** Prose line length capped at `62ch–70ch`. Display H1 tops out at `3.35rem` (`fa`) / `3.5rem` (`en`/`de`) with clear hierarchy down through H2 (`2rem`), H3 (`1.2rem`), body (`1rem`), and technical metadata (`0.875rem`). No extra-heavy 800/900 weights.

## Layout

- **Full-width architectural top bar (`68px`):** Solid `#F6F7F5` sticky header with a crisp 1px bottom hairline (no glassmorphism, no floating pill island).
- **Variable container widths by section role:** Wide `1240px` structural container for the split hero workbench, flagship ready showcase, and full 89-course catalog; tighter `1080px` editorial grid for the Learning Tracks, How Every Lab Works specification ledger, and Founder Story spread; full-bleed dark architectural band for Support & Contribution.
- **Value-First Conversion Sequence (8 distinct sections):**
  1. Split Workbench Hero with live interactive browser-sandbox preview (`Python`, `SQL`, `Git`)
  2. Ready to Practice Now flagship showcase (`8 Published` + `7 Nearly Complete` switcher)
  3. How Every Lab Works (3-column architectural specification ledger, grounded in `ROADMAP.md`)
  4. Curated Learning Tracks (4 role-based progressive sequences with real live/roadmap status)
  5. Complete 89-Course Catalog & Public Roadmap (interactive readiness summary, normalized multilingual search, discipline tabs, clear distinction between clickable active courses and non-clickable roadmap items)
  6. Founder Authority & Mission Story (asymmetric biography dossier + narrative)
  7. Support & Open-Source Contribution workbench (dual CoffeeBede / Buy Me a Coffee switcher + QR codes for `fa`, Buy Me a Coffee only for `en`/`de`, plus Share & GitHub actions)
  8. Closing Commitment band + compact 2-column footer.

## Elevation & Depth

- Flat by default: surfaces rely on tonal separation (`#F6F7F5` ground vs `#FFFFFF` cards vs `#EDF0EE` secondary tiers) and 1px hairline borders rather than diffuse drop shadows.
- Elevation is reserved strictly for genuinely floating overlays: the toast notification and mobile navigation drawer.
- Zero `backdrop-filter: blur` glassmorphism, zero colored glow shadows, zero `.grain` viewport noise overlays.

## Shapes

- Radii scale strictly by element role (`6px` small chips and code tags, `8px` buttons and inputs, `12px` cards and panels, `16px` major architectural frames like the hero sandbox and support container). No reflexive `999px` pill buttons on primary CTAs.

## Components

- **Buttons:** Crisp `8px` radius, `min-height: 44px` touch target, explicit action labels, zero stapled Unicode arrows (`→`/`←`), tactile press scale (`scale(0.98)` at `140ms`).
- **Icons:** Custom inline SVGs drawn on a uniform `24x24` / `16x16` grid with `1.75px` stroke, `stroke-linecap="round"`, `aria-hidden="true"`. Zero emoji or sparkle glyphs.
- **Interactive Motion (`emil-design-eng`):** Explicit property transitions only (never `transition: all`), shared `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, all hover transitions gated behind `@media (hover: hover) and (pointer: fine)`, zero scroll fade-up on sections, zero card hover lifts (`translateY`), full `prefers-reduced-motion: reduce` support.
- **Internationalization & Logical CSS:** 100% CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline-start`, `text-align: start`) so switching `fa` (`RTL`) ↔ `en`/`de` (`LTR`) requires zero directional hacks.

## Do's and Don'ts

- **Do** reuse these tokens, type roles, nav, and footer verbatim across all future pages and courses.
- **Do** preserve all 89 courses, 9 disciplines, trilingual dictionaries, normalized search, Iran-resilient visitor counters, share fallbacks, and localized donation channels.
- **Don't change:** The founder brand mark (`assets/brand/mark.png`), course brand logos (`assets/logos/*.svg`), course slugs (`https://alisadeghiaghili.github.io/<slug>/`), or factual credentials.
- **Don't use:** `SD1` cream+terracotta, `SD2` near-black+acid-green, `SD4` ALL-CAPS tracked eyebrows or middle-dot meta strings, `SD5` accented word in headline, `SD6` decorative 01/02/03 numerals, `SD7` macOS traffic-light dots, `SD8` emerald fallback, `SD9` slate/sand grounds, `SD10` flat vivid hero blocks, `T1`/`T2` AI default fonts (`Inter`, `Fraunces`, `Space Grotesk`, `Syne`), `Lalezar`/`Baloo Bhaijaan 2`, `K3` glassmorphism, `M1` scroll fade-ups, `M8` card hover lifts, emoji icons, or generic superlatives (`blazing-fast`, `seamless`, `robust`).
