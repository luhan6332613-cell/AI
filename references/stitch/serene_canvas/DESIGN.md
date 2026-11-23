---
name: Serene Canvas
colors:
  surface: '#fbf8ff'
  surface-dim: '#dbd9e3'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f2fd'
  surface-container: '#efecf7'
  surface-container-high: '#e9e7f1'
  surface-container-highest: '#e3e1ec'
  on-surface: '#1b1b22'
  on-surface-variant: '#4c4548'
  inverse-surface: '#303038'
  inverse-on-surface: '#f2effa'
  outline: '#7e7578'
  outline-variant: '#cfc4c7'
  surface-tint: '#675b60'
  primary: '#675b60'
  on-primary: '#ffffff'
  primary-container: '#f8e8ee'
  on-primary-container: '#73676c'
  inverse-primary: '#d1c3c8'
  secondary: '#556068'
  on-secondary: '#ffffff'
  secondary-container: '#d9e4ee'
  on-secondary-container: '#5b666e'
  tertiary: '#5d6056'
  on-tertiary: '#ffffff'
  tertiary-container: '#ebede0'
  on-tertiary-container: '#686b61'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eedee4'
  primary-fixed-dim: '#d1c3c8'
  on-primary-fixed: '#21191e'
  on-primary-fixed-variant: '#4e4449'
  secondary-fixed: '#d9e4ee'
  secondary-fixed-dim: '#bdc8d1'
  on-secondary-fixed: '#121d24'
  on-secondary-fixed-variant: '#3e4850'
  tertiary-fixed: '#e2e4d7'
  tertiary-fixed-dim: '#c5c8bb'
  on-tertiary-fixed: '#1a1d15'
  on-tertiary-fixed-variant: '#45483f'
  background: '#fbf8ff'
  on-background: '#1b1b22'
  surface-variant: '#e3e1ec'
typography:
  display:
    fontFamily: Inter, Noto Sans TC
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Inter, Noto Sans TC
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter, Noto Sans TC
    fontSize: 36px
    fontWeight: '500'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter, Noto Sans TC
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter, Noto Sans TC
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter, Noto Sans TC
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter, Noto Sans TC
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter, Noto Sans TC
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter, Noto Sans TC
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Inter, Noto Sans TC
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter, Noto Sans TC
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
---

## Brand & Style

This design system expresses a refined, contemplative aesthetic tailored for a personal 2D design portfolio. The experience evokes calm confidence, curation, and bespoke craft. It balances generous negative space with soft, ethereal color tones to ensure the showcased work remains the focal point while maintaining a distinct editorial presence.

### Aesthetic Direction
- **Minimalist & Soft:** Open layouts with expansive padding, avoiding unnecessary visual clutter.
- **Glassmorphic Accents:** Subtle translucency and frosted backdrops to lend lightness and layered depth without heaviness.
- **Editorial Poise:** Harmonious bilingual typography pairing clean Latin sans-serifs with neutral Traditional Chinese letterforms.
- **Tactile Softness:** Pillowed corners and gentle borders that convey warmth rather than clinical austerity.

## Colors

The palette revolves around tinted pastel tones anchored by deep slate typography to deliver soft visual warmth alongside WCAG AA/AAA compliance.

### Roles & Application
- **Primary (`#F8E8EE`):** Soft rose tint. Used for accent badges, delicate card container fills, tag highlights, and subtle hero glow washes.
- **Secondary (`#E5F0FA`):** Soft powder blue. Used for secondary tags, active indicator states, and complementary background gradients.
- **Canvas & Surface (`#FFFFFF`, `#FAFAFA`):** Pristine white base with alternating off-white surface layers (`#F7F8F9`) to define visual architecture.
- **Neutral Dark (`#33333B`):** Dark slate grey. Primary text color, primary interactive icons, and solid CTA buttons ensuring strong contrast against pale backdrops.
- **Neutral Muted (`#6B7280`):** Mid-tone grey used strictly for metadata, dates, secondary labels, and descriptive captions.
- **Borders (`#F1E5EB`, `#E2E8F0`):** Ultra-light structural borders that define containers without rigid dividing lines.

## Typography

The typographic hierarchy prioritizes clarity, whitespace balance, and seamless bilingual flow between Latin numerals/copy and Traditional Chinese glyphs.

- **Typeface Stacking:** Primary headings and body copy utilize `Inter` falling back immediately to `Noto Sans TC`. This ensures unified optical weight across both alphabets and ideograms.
- **Rhythm & Optical Density:** Line heights are kept relaxed (1.45–1.55x) to accommodate Traditional Chinese vertical visual density without crowding.
- **Display Treatment:** Large titles adopt slight negative letter-spacing for refined editorial authority, while small meta labels use loose tracking for micro-legibility.

## Layout & Spacing

A 12-column responsive fluid grid governs page compositions, pairing structured alignment with generous outer margins to let visual artwork breathe.

### Grid Architecture
- **Desktop (1024px+):** 12 columns, `margin` of `3rem`, `gutter` of `1.5rem`. Max container width capped at `1280px` for optimal viewing ergonomics.
- **Tablet (768px - 1023px):** 8 columns, `margin` of `2rem`, `gutter` of `1.25rem`.
- **Mobile (< 768px):** 4 columns, `margin-mobile` of `1.25rem`, `gutter-mobile` of `1rem`.

### Spatial Rhythm
- **Artwork Presentations:** Full-bleed image groupings use `space-lg` to create intentional pauses between distinct project phases.
- **Text & Metadata Clustered:** Project metadata sits alongside headline elements using `space-xs` and `space-sm` for immediate contextual association.

## Elevation & Depth

Visual hierarchy uses subtle tonal transitions and frosted glass layers instead of pronounced, dark shadows.

- **Base Layer (Level 0):** Flat `#FFFFFF` or `#FAFAFA` surfaces with ultra-faint borders (`rgba(51, 51, 59, 0.05)`).
- **Surface Elevation (Level 1 - Project Cards):** Soft shadow tinted with neutral dark: `0 8px 30px rgba(51, 51, 59, 0.04)`, combined with a 1px border of `#F1E5EB`.
- **Floating Overlay (Level 2 - Navigation / Lightbox):** Glassmorphic surface configured with `rgba(255, 255, 255, 0.82)`, `backdrop-filter: blur(16px)`, a crisp inner border (`rgba(255, 255, 255, 0.6)`), and an ambient drop shadow: `0 12px 40px rgba(51, 51, 59, 0.06)`.
- **Active / Drag State (Level 3):** Smooth lift effect using `0 20px 48px rgba(248, 232, 238, 0.65)` layered over `rgba(51, 51, 59, 0.06)`.

## Shapes

The design system embraces generous, pillowed forms to complement its soft pastel palette.

- **Core Radius (`roundedness: 2` / 0.5rem - 1.5rem):** Standard interactive surfaces, text fields, and thumbnail containers adopt `1rem` (`rounded-lg`) to `1.5rem` (`rounded-xl`).
- **Feature Surfaces:** Major project showcase cards, interactive modals, and imagery containers use larger `1.5rem` to `2rem` radii to preserve organic softness.
- **Pill Geometry:** Navigation pills, badges, chips, and primary buttons use fully rounded capsule shapes (`border-radius: 9999px`) for a polished, friendly silhouette.

## Components

### Buttons
- **Primary:** Dark slate background (`#33333B`), text in pure white (`#FFFFFF`), capsule shape, smooth transition on hover (`background-color: #4A4A54`, subtle scale 1.02).
- **Secondary (Tinted):** Filled with `#F8E8EE`, dark slate text (`#33333B`), border in `#F1E5EB`. On hover: transition to `#E5F0FA`.
- **Ghost:** Transparent background, text in `#33333B`, subtle border `rgba(51, 51, 59, 0.12)`. On hover: background `#FAFAFA`.

### Project Showcase Cards
- Encapsulated in `rounded-xl` with thin borders (`border: 1px solid #F1E5EB`).
- Top artwork container framed with subtle off-white background (`#FAFAFA`) to cushion artwork edges.
- Typography container below utilizing `space-md` padding, presenting title in `headline-sm`, client/date metadata in `label-md` (`#6B7280`), and role chips.

### Chips & Badges
- Capsule shape with `space-xs` vertical and `space-sm` horizontal padding.
- Light pastel backgrounds (`#F8E8EE` or `#E5F0FA`) with `#33333B` typography in `label-sm`. Border: 1px solid translucent tone.

### Input Fields & Contact Elements
- Generously rounded (`rounded-lg`), background `#FAFAFA`, border `1px solid #E2E8F0`.
- Focus state: soft glow using `#E5F0FA` ring and `#33333B` border transition, eliminating harsh focus outlines.
- Placeholder text in `#6B7280`.

### Selection Controls (Checkboxes & Radios)
- Checkboxes: `rounded-md` (0.375rem) with `#E2E8F0` border. Checked state fills `#33333B` with a white checkmark.
- Radio buttons: Circular geometry with soft blue `#E5F0FA` outer halo on active selection.

### Image Lightbox & Media Viewer
- Full-screen view with frosted backdrop blur (`rgba(255, 255, 255, 0.94)`, `backdrop-filter: blur(20px)`).
- Floating capsule action bar at bottom containing zoom, metadata toggles, and navigation buttons.