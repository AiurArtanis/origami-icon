# Origami Icon README Visual Design Record

> Visual design specification & review log for `assets/readme/hero-light.svg` and `assets/readme/hero-dark.svg` (crafted following `beauty-readme` principles).

## Concept

- **Visual Metaphor:** *Origami Icon* is a **folded vellum architectural keyline specimen sheet** ("折纸工艺校样台").
- **Signature Details:**
  1. **45° Folded Origami Corner Flap** on the top-right of the main P1 paper specimen sheet, paired with a dashed fold-crease guide and Texzi's signature 120° ribbon top strip.
  2. **24×24 Keyline Blueprint Loupe** magnifying the real `workspace-folder` vector 10× over a 24-unit grid, 20×20 safe live-area frame, and optical circle + diagonal crease guidelines.
  3. **Live Split-Style Comparison Matrix** placing `STYLE 01 · DUOTONE 折纸双色` (`bold`, `refresh`, `search`) directly above `STYLE 02 · OUTLINE 纯线性` (`split-view`, `markdown-doc`, `settings`) using real icon paths extracted from `src/icons/classics.mjs`.
- **Rejected Candidates:**
  - *Generic Icon Grid Banner*: rejected (interchangeable with any icon library; fails exclusivity).
  - *Dark Neon Terminal Card*: rejected (contradicts Texzi's calm daylight-paper Origami Glass DNA).

## Evidence (Grounded in Repository Source)

| Visual Element | Value | Source |
| :--- | :--- | :--- |
| Icon Count | `86` | `dist/manifest.json` (`totalIcons`) |
| Official Styles | `2` (`duotone` / `outline`) | `src/motion.css` & `scripts/build.mjs` |
| SVG Deliverables | `258` (`86 × 3`) | `dist/animated/`, `dist/static/duotone/`, `dist/static/outline/` |
| Theme Linkage | `5×2` palettes | `spec/palettes.json` |
| Prototype Scope | `Texzi-Review.free · 87 屏` | `docs/PROTOTYPE_MAPPING.md` |
| Embedded Vectors | 7 real SVG icons | `src/icons/classics.mjs` |

## Variation Signature

`Swiss-Editorial Specimen · Document Skeleton · Asymmetrical 3-Zone Blueprint Split · 1280×540 · Left Editorial + Center-Right Keyline Loupe + Right Split Matrix · Texzi Soft Ribbon Brand Palette · Display Sans + Cascadia Mono · Vellum Paper + Fine Grid · Medium-High Density · Dark Reinterpretation: Midnight Drafting Lightbox`

## Color Tokens

- **Light (Daylight Folded Vellum):** Wash `#FCF0EF → #EFEFFF → #EAF8F6`, Card `#FCFCFE`, Ink `#151824`, Stroke `#262B3D`, Accent `#5B50E6`, Wash `#D8D1FF`.
- **Dark (Midnight Illuminated Drafting Lightbox):** Wash `#16192A → #181E35 → #13222E`, Card `#1B2133`, Border `#343D5C` (clear separation on GitHub `#0d1117`), Ink `#F2F5FC`, Stroke `#E8EDF8`, Accent `#A29AFF`, Wash `#383264`.
- **Font Note:** Uses clean cross-platform system display & monospace stacks (`Segoe UI Variable`, `-apple-system`, `Microsoft YaHei UI`, `Cascadia Mono`, `ui-monospace`) with zero remote font dependencies (`fonttools` path conversion optional).

## Review Log

- **V1 → Visual Check (830px & 360px on `#ffffff` & `#0d1117`):**
  1. Unscoped `.ic-duotone` classes collided when light & dark SVGs were previewed in one DOM, washing out strokes in the light preview.
  2. One-shot `opacity: 0.01 → 1` reveal animation rendered faded on immediate first-frame snapshot.
  3. Subtitle proof line touched the left edge of the 24×24 keyline box; blueprint caption nearly touched its right card border.
- **V2 → Fixed & Verified (`hero-github-check-v2.png`):**
  1. Scoped all CSS selectors per theme (`.hero-light-*` / `.hero-dark-*`) and validated via isolated `<img>` tags matching GitHub camo behavior.
  2. Removed fade-in opacity dip so frame 0 renders at 100% crisp contrast on GitHub, npm, and social previews.
  3. Tightened editorial column width (`52px` gutter before keyline box) and balanced callout padding; verified legible at both `830px` desktop and `360px` mobile in light and dark modes.
