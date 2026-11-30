---
name: Kareem Anbar Portfolio
description: A bilingual portfolio connecting industrial systems and software.
colors:
  signal-cyan: "#087F91"
  bright-cyan: "#46B8C4"
  marine-ink: "#132C3C"
  night-ink: "#102330"
  sage-status: "#7DA889"
  glacier-background: "#EEF3F5"
  clean-surface: "#F8FAF9"
  soft-panel: "#E6EEF0"
  contact-surface: "#DBE9E9"
  fine-border: "#C8D5D9"
  muted-copy: "#607580"
typography:
  display:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "clamp(52px, 7.2vw, 104px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.075em"
  headline:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "clamp(38px, 5vw, 68px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.06em"
  body:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.9
  label:
    fontFamily: "DM Mono, monospace"
    fontSize: "9px"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0.14em"
rounded:
  sm: "3px"
  md: "5px"
  lg: "10px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "clamp(82px, 9vw, 124px)"
components:
  button-primary:
    backgroundColor: "{colors.marine-ink}"
    textColor: "{colors.clean-surface}"
    rounded: "{rounded.sm}"
    padding: "13px 17px"
  button-primary-hover:
    backgroundColor: "{colors.signal-cyan}"
    textColor: "{colors.clean-surface}"
    rounded: "{rounded.sm}"
  language-toggle:
    backgroundColor: "{colors.clean-surface}"
    textColor: "{colors.marine-ink}"
    rounded: "{rounded.sm}"
    padding: "9px 12px"
  site-navigation:
    backgroundColor: "{colors.clean-surface}"
    textColor: "{colors.marine-ink}"
    rounded: "0px"
    padding: "0 32px"
  role-tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted-copy}"
    rounded: "0px"
    padding: "4px 7px"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.marine-ink}"
    rounded: "0px"
    padding: "10px 0"
  project-card:
    backgroundColor: "{colors.night-ink}"
    textColor: "{colors.clean-surface}"
    rounded: "0px"
    padding: "25px"
---

# Design System: Kareem Anbar Portfolio

## Overview

**Creative North Star: "Signal Bridge"**

The portfolio uses a precise, calm futurism to connect two kinds of work: industrial instrumentation and software. Engineering marks, coordinates, and fine grids suggest systems without turning the page into a technical dashboard. The visitor's attention stays on Kareem's identity, experience, and contact options.

Arabic and English share the same visual hierarchy. Arabic is the default, and layout direction follows the active language. The palette moves between pale glacier surfaces and deep marine panels; signal cyan provides the main point of emphasis.

**Key Characteristics:**
- A restrained engineering language built from lines, grids, coordinates, and circular diagrams.
- Strong contrast between open light sections and one deep work surface.
- Precise controls, thin borders, and minimal corner rounding.
- Arabic-first content with deliberate right-to-left and left-to-right support.

## Colors

The palette pairs cool, low-chroma surfaces with marine ink and a focused cyan signal.

### Primary
- **Signal Cyan** (`signal-cyan`): Marks active navigation, important actions, status, focus, and engineering details.

### Secondary
- **Bright Cyan** (`bright-cyan`): A lighter trace for illustration accents and small decorative emphasis.

### Tertiary
- **Sage Status** (`sage-status`): A restrained supporting color for the small oil-and-gas experience statistic; it does not compete with cyan.

### Neutral
- **Marine Ink** (`marine-ink`): Primary text, strong controls, and the light-surface foreground.
- **Night Ink** (`night-ink`): The dark work section and its card surfaces.
- **Glacier Background** (`glacier-background`): The cool, pale base for the page.
- **Clean Surface** (`clean-surface`): Header, form, and content surfaces.
- **Soft Panel** (`soft-panel`) and **Contact Surface** (`contact-surface`): Tonal separation between content sections.
- **Fine Border** (`fine-border`): Dividers, outlines, and input rules.
- **Muted Copy** (`muted-copy`): Secondary explanatory text; use a stronger color when readability is reduced.

**The Signal Rule.** Use cyan as a deliberate signal for action or system detail, not as a blanket fill.

## Typography

**Display Font:** Manrope with IBM Plex Sans Arabic for Arabic text  
**Body Font:** Manrope with IBM Plex Sans Arabic for Arabic text  
**Label/Mono Font:** DM Mono

**Character:** Manrope keeps the large English headlines clean and direct; IBM Plex Sans Arabic carries the same weight and clarity in Arabic. DM Mono is reserved for small technical labels and navigation metadata.

### Hierarchy
- **Display** (600, responsive 52–104px, 0.98 line-height): The hero name; reduce to a responsive 54–82px range on small screens.
- **Headline** (500–600, responsive 38–68px, 1.1 line-height): Section titles and major statements.
- **Title** (600, responsive 26–36px, 1.2 line-height): Work-card titles and compact content headings.
- **Body** (400, 12–14px, 1.8–1.95 line-height): Short descriptions, explanations, and career details.
- **Label** (400, 9px, 0.14em tracking, uppercase where appropriate): Coordinates, section numbers, dates, and metadata.

**The Two-Script Rule.** Keep Arabic display lettering free of Latin tracking values; switch typeface and direction with the language.

## Layout

The desktop hero uses a two-column composition: copy on one side and a geometric signal diagram on the other. Content sections share generous side insets and a consistent rail-and-divider pattern. Vertical section spacing is responsive rather than fixed.

The work area uses three cards on wide screens, two at the medium breakpoint, and one on narrow screens. At small widths the hero becomes a vertical stack, the navigation becomes a collapsible menu, and content grids move to one column. Use logical inset properties and preserve correct reading order in both RTL and LTR.

## Elevation & Depth

The system is flat and line-led. Depth comes primarily from alternating light and dark section surfaces, fine borders, and controlled background contrast. The sticky header uses a translucent surface and blur; a few hover states shift slightly. Shadows remain supporting details rather than the main source of hierarchy.

## Shapes

Most surfaces use crisp rectangular edges. Controls use small radii, while the monogram mark is the main rounded exception. Work cards rely on a fine outline and tonal contrast rather than a rounded floating-card treatment.

## Components

### Buttons
- **Shape:** Compact, nearly square corners (3px radius).
- **Primary:** Marine-ink fill with clean-surface text and a clear label.
- **Hover / Focus:** Cyan hover with a small upward shift; a visible 2px focus outline sits 4px outside the control.
- **Language toggle:** Fine border, transparent or clean-surface background, and a visible language label.

### Chips
- **Style:** Role tags use a quiet text label inside a fine border.
- **State:** Tags describe a role or category; do not make them look like clickable filters unless they become interactive.

### Cards / Containers
- **Corner Style:** Square edges by default.
- **Background:** Work cards sit within the night-ink section with a lighter engineering-diagram panel.
- **Shadow Strategy:** Primarily flat; use the small offset illustration shadow as decoration, not as a default card effect.
- **Border:** Fine, low-contrast outlines separate cards from the dark work surface.
- **Internal Padding:** Work-card details use compact, responsive padding.

### Inputs / Fields
- **Style:** Transparent fields with a bottom rule and no enclosing pill.
- **Focus:** The rule and a subtle underline emphasize the active field in signal cyan.
- **Error / Disabled:** Keep validation messages readable and associated with the form; do not rely on color alone.

### Navigation
- **Style:** A clean, compact header with small links and a fine lower rule.
- **Default / Hover / Focus:** Cyan is reserved for the active interaction; keyboard focus remains clearly visible.
- **Mobile:** The header keeps its controls visible while the links open as a stacked menu below it.

### Engineering Signal Diagram

The circular signal illustration is a signature visual. Keep its rings, coordinates, and cross-lines thin and subordinate to the hero text; adapt its placement and opacity rather than removing it on small screens.

## Do's and Don'ts

### Do:
- **Do** use cyan to identify actions, active states, and engineering details.
- **Do** preserve generous spacing and thin rules to separate content.
- **Do** verify Arabic and English layouts independently, including the mobile navigation.
- **Do** retain visible focus states and reduced-motion support.

### Don't:
- **Don't** place decorative grid lines behind essential paragraph text.
- **Don't** lower text contrast to make labels feel more atmospheric.
- **Don't** use dense ornament where spacing and a fine divider already establish hierarchy.
