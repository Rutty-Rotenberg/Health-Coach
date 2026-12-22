---
name: "פשוט לחיות טבעי — Natural Living"
description: "Warm, calming, nature-inspired Hebrew RTL design system for personal health coaching and lifestyle management."
---

## Overview

**פשוט לחיות טבעי** is a personal health coaching and lifestyle management platform designed around warmth, freshness, and natural vitality. The interface avoids any clinical or hospital-like aesthetic in favor of crisp, airy white canvases paired with lively botanical green accents, soft mint-sage containers, and warm beige highlights. Every screen is built for native Hebrew right-to-left (`dir="rtl"`) reading with generous whitespace, rounded organic cards, and clear separation between client-facing guidance and private coach-only notes.

## Colors

The palette pairs a crisp white canvas (`surface` / `background`) with a lively, fresh botanical green (`primary`), soft mint-sage containers (`primary-container`), and warm sand accents (`secondary`). Status colors (`success`, `warning`, `info`, `error`) are clear and natural so feedback feels supportive and uplifting.

```yaml
colors:
  primary: "#2E7D4F"
  on-primary: "#FFFFFF"
  primary-container: "#D3F0DC"
  on-primary-container: "#144729"
  secondary: "#6B5C4C"
  on-secondary: "#FFFFFF"
  secondary-container: "#F1DCC8"
  on-secondary-container: "#3B2E21"
  tertiary: "#23633D"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#D9F3DF"
  on-tertiary-container: "#144729"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#690005"
  success: "#2E7D4F"
  on-success: "#FFFFFF"
  success-container: "#D7F3E0"
  on-success-container: "#144729"
  warning: "#8C5E22"
  on-warning: "#FFFFFF"
  warning-container: "#FAECD8"
  on-warning-container: "#4A3110"
  info: "#356B70"
  on-info: "#FFFFFF"
  info-container: "#E0F0F1"
  on-info-container: "#183B3E"
  background: "#FFFFFF"
  on-background: "#1C1C18"
  surface: "#FFFFFF"
  surface-dim: "#E3E8E4"
  surface-bright: "#FFFFFF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F7FAF8"
  surface-container: "#EFF5F1"
  surface-container-high: "#E6EFE9"
  surface-container-highest: "#DCE8E0"
  on-surface: "#1C1C18"
  surface-variant: "#E1EBE4"
  on-surface-variant: "#434842"
  outline: "#737872"
  outline-variant: "#C3CEC6"
  inverse-surface: "#31312D"
  inverse-on-surface: "#F3F0EA"
  inverse-primary: "#8AD4A6"
```

## Typography

A dual-font Hebrew-first pairing balances editorial warmth with crisp dashboard legibility. **Frank Ruhl Libre** brings an organic, human serif voice to display headings and welcome greetings, while **Heebo** provides clean, open counters for body text, navigation, forms, and data tables. **Red Hat Mono** is reserved for tabular timestamps and numeric codes. All text elements use `dir="rtl"` flow and `tabular-nums` for metrics and dates.

```yaml
typography:
  display-lg:
    fontFamily: "Frank Ruhl Libre"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Frank Ruhl Libre"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Frank Ruhl Libre"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Frank Ruhl Libre"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Frank Ruhl Libre"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Heebo"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Heebo"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Heebo"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Heebo"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Heebo"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Heebo"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Heebo"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Heebo"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a responsive **12-column Fluid Grid** on desktop (`1280px+`) with a persistent right-hand RTL navigation sidebar (`264px` wide) and generous main content padding. On tablet (`768px`) and mobile (`390px`), multi-column grids collapse cleanly to 2 or 1 columns and the sidebar transitions to a compact top bar with a slide-over drawer. A strict `4px` / `8px` spacing scale ensures breathing room around cards and sections.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is conveyed primarily through **tonal surface layering** (`surface` → `surface-container-low` → `surface-container-lowest` for elevated cards) paired with subtle `1px` `outline-variant` hairlines and extra-soft ambient shadows (`0 4px 20px -4px rgba(28, 28, 24, 0.05)`). Heavy drop shadows and glassmorphic blurs are avoided to keep the interface grounded and serene.

## Shapes

Rounded, organic corners soften every interaction. Primary cards and panels use `lg` (`16px`) or `xl` (`24px`), interactive buttons and inputs use `md` (`12px`), and status badges or pills use `full` (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, organic, and unhurried. Hover and active states respond smoothly without jarring snaps, and layout-shifting animations are avoided. All animations honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, encouraging, personal, and grounded in everyday natural living—never clinical, judgmental, or robotic.
- **Language & Direction:** All UI copy, labels, sample data, and dates are in natural Israeli Hebrew with `dir="rtl"`.
- **Terminology:** Use "ליווי" (coaching), "מתאמנת / מתאמן" (client), "פגישת היכרות" (intake meeting), "יעדים אישיים" (personal goals), and "הערות פנימיות למאמנת" (private coach-only notes).
- **Privacy Distinction:** Coach-only internal notes are always visually distinguished with warm beige/secondary container styling and an explicit lock/visibility badge (`לעיני המאמנת בלבד`) so they can never be confused with client-visible summaries (`משותף עם המתאמנת`).
- **Numbers & Dates:** Use `DD.MM.YYYY` and `24h` time format (`09:30`, `14:00`) with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
