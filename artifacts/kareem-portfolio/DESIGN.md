---
name: Kareem Anbar Portfolio
description: A bilingual portfolio connecting industrial systems and software.
colors:
  signal-cyan: "#087C8D"
  deep-teal: "#075A65"
  bright-cyan: "#8AD4D9"
  marine-ink: "#132C3C"
  night-ink: "#102330"
  glacier-background: "#E5F0F2"
  clean-surface: "#F8FAF9"
  soft-panel: "#EDF4F1"
  soft-surface: "#F1F6F3"
  contact-surface: "#DBECE6"
  fine-border: "#C4D5D8"
  muted-copy: "#3E5967"
  work-copy: "#D0DEDF"
  control-line: "#6A858B"
  dark-ink: "#EAF3F2"
  dark-deep: "#091B24"
  dark-accent: "#67C5CD"
  dark-signal: "#7BD5DC"
  dark-surface: "#10212A"
  dark-panel: "#18313A"
  dark-contact: "#1A393A"
  dark-muted: "#B7CBCD"
typography:
  display:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "clamp(52px, 7vw, 96px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "clamp(36px, 4.8vw, 62px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.75
  small:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  greeting:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
  title:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.4
  lead:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "clamp(24px, 2.5vw, 32px)"
    fontWeight: 500
    lineHeight: 1.3
  work-title:
    fontFamily: "Manrope, IBM Plex Sans Arabic, sans-serif"
    fontSize: "clamp(24px, 3vw, 32px)"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "DM Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.04em"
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
  input:
    backgroundColor: "transparent"
    textColor: "{colors.marine-ink}"
    rounded: "0px"
    padding: "10px 0"
---

# Design System: Kareem Anbar Portfolio

## Overview

**Creative North Star: "Signal Bridge"**

The portfolio uses a precise, calm futurism to connect two kinds of work: industrial instrumentation and software. Coordinates and a geometric signal diagram suggest systems without turning the page into a technical dashboard. The visitor's attention stays on Kareem's identity, experience, and contact options.

Arabic and English share the same visual hierarchy. Arabic is the default, and layout direction follows the active language. The palette moves between pale glacier surfaces and deep marine panels; signal cyan provides the main point of emphasis.

**Key Characteristics:**
- A restrained engineering language built from lines, coordinates, and a circular diagram.
- Strong contrast between open light sections and one deep work surface.
- Precise controls, thin borders, and minimal corner rounding.
- Arabic-first content with deliberate right-to-left and left-to-right support.

## Colors

The palette pairs cool, low-chroma surfaces with marine ink and a focused cyan signal.

### Primary
- **Signal Cyan** (`signal-cyan`): Marks active navigation, focus, and engineering details.

### Secondary
- **Deep Teal** (`deep-teal`): The branded action color for primary controls and key labels.
- **Bright Cyan** (`bright-cyan`): A readable trace for details on the deep work surface and the engineering diagram.

### Neutral
- **Marine Ink** (`marine-ink`): Primary text, strong controls, and the light-surface foreground.
- **Night Ink** (`night-ink`): The dark work section and its card surfaces.
- **Glacier Background** (`glacier-background`): The cool, pale hero and education surface.
- **Clean Surface** (`clean-surface`): Header, form, and content surfaces.
- **Soft Panel** (`soft-panel`) and **Soft Surface** (`soft-surface`): Separate profile and skills regions.
- **Contact Surface** (`contact-surface`): A sea-glass tint that groups direct contact details and the email handoff.
- **Fine Border** (`fine-border`): Dividers, outlines, and input rules.
- **Control Line** (`control-line`): The stronger rule around icons and the email fields, kept distinct from subtle section dividers.
- **Muted Copy** (`muted-copy`): Secondary explanatory text; use a stronger color when readability is reduced.
- **Work Copy** (`work-copy`): Secondary text on the dark work surface.

**The Signal Rule.** Use cyan as a deliberate signal for action or system detail, not as a blanket fill.

### Dark theme

Dark mode uses a composed marine palette rather than mechanically inverting the light theme. Content surfaces, the work panel, and contact area keep distinct roles; teal is reserved for actions and links, with light cyan for diagram and focus details.

## Typography

**Display Font:** Manrope with IBM Plex Sans Arabic for Arabic text  
**Body Font:** Manrope with IBM Plex Sans Arabic for Arabic text  
**Label/Mono Font:** DM Mono

**Character:** Manrope keeps the large English headlines clean and direct; IBM Plex Sans Arabic carries the same weight and clarity in Arabic. DM Mono is reserved for small technical labels and navigation metadata.

### Hierarchy
- **Display** (600, responsive 52–96px, 1.0 line-height): The hero name; reduce responsively on small screens.
- **Headline** (600, responsive 36–62px, 1.12 line-height): Section titles and major statements.
- **Lead / title** (500 at 24–32px; 600 at 20px): Primary statements and compact content headings.
- **Body** (400, 16px, 1.75 line-height): Descriptions, explanations, and career details.
- **Small / metadata** (400–600, 12–14px): Dates, labels, navigation, and supporting details; greetings use 18px.

**The Two-Script Rule.** Keep Arabic display lettering free of Latin tracking values; switch typeface and direction with the language.
Use balanced wrapping for headings and pretty wrapping for paragraphs. Keep prose within a readable 45–75 character measure.

## Layout

The desktop hero uses a two-column composition: copy on one side and a geometric signal diagram on the other. Content sections share generous side insets and a consistent rail-and-divider pattern. Vertical section spacing is responsive rather than fixed.

The work area uses two ruled entries rather than cards. At small widths the hero becomes a vertical stack, the navigation becomes a collapsible menu, and content grids move to one column. Use logical inset properties and preserve correct reading order in both RTL and LTR.

## Elevation & Depth

The system is flat and line-led. Depth comes primarily from alternating light and dark section surfaces, fine borders, and controlled background contrast. The sticky header uses a clean surface and bottom rule; hover and pressed states provide restrained feedback. Shadows remain supporting details rather than the main source of hierarchy.

## Shapes

Most surfaces use crisp rectangular edges. Controls use small radii, while the monogram mark is the main rounded exception. Work entries use dividers and tonal contrast rather than floating cards.

## Components

### Buttons
- **Shape:** Compact, nearly square corners (3px radius).
- **Primary:** Deep-teal fill with clean-surface text and a clear label.
- **Hover / Pressed / Focus:** Signal-cyan hover, a slight press response, and a visible 2px focus outline 4px outside the control.
- **Language toggle:** Fine border, transparent or clean-surface background, and a visible language label.
- **Theme toggle:** A labeled light/dark control follows the system preference by default and remembers a manual selection.

### Cards / Containers
- **Corner Style:** Square edges by default.
- **Background:** The work list sits directly on the night-ink section.
- **Shadow Strategy:** Primarily flat; use the small offset illustration shadow as decoration, not as a default card effect.
- **Border:** Fine dividers separate entries on the dark work surface.
- **Internal Padding:** Work-entry spacing stays compact and responsive.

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
