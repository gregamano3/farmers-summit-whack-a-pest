---
name: Modern Rural Arcade
colors:
  surface: '#fff8f6'
  surface-dim: '#fed1b9'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1eb'
  surface-container: '#ffeae0'
  surface-container-high: '#ffe3d4'
  surface-container-highest: '#ffdbc9'
  on-surface: '#2d1607'
  on-surface-variant: '#42493e'
  inverse-surface: '#452a1a'
  inverse-on-surface: '#ffede5'
  outline: '#72796e'
  outline-variant: '#c2c9bb'
  surface-tint: '#3b6934'
  primary: '#154212'
  on-primary: '#ffffff'
  primary-container: '#2d5a27'
  on-primary-container: '#9dd090'
  inverse-primary: '#a1d494'
  secondary: '#7c5800'
  on-secondary: '#ffffff'
  secondary-container: '#fdc65c'
  on-secondary-container: '#745200'
  tertiary: '#003c5d'
  on-tertiary: '#ffffff'
  tertiary-container: '#17547a'
  on-tertiary-container: '#94c8f4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bcf0ae'
  primary-fixed-dim: '#a1d494'
  on-primary-fixed: '#002201'
  on-primary-fixed-variant: '#23501e'
  secondary-fixed: '#ffdea7'
  secondary-fixed-dim: '#f4be55'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5e4200'
  tertiary-fixed: '#cbe6ff'
  tertiary-fixed-dim: '#98ccf8'
  on-tertiary-fixed: '#001e30'
  on-tertiary-fixed-variant: '#044b71'
  background: '#fff8f6'
  on-background: '#2d1607'
  surface-variant: '#ffdbc9'
typography:
  display-lg:
    fontFamily: Domine
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Domine
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Domine
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Domine
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 40px
---

## Brand & Style

The design system is built upon a "Modern Rural Arcade" aesthetic, merging the grit and warmth of agricultural life with the high-energy responsiveness of a digital game. It targets a demographic that appreciates professional reliability but seeks a playful, tactile engagement. The brand personality is industrious, grounded, and energetic.

The visual language utilizes a **Tactile / Skeuomorphic-Lite** style. This isn't a return to heavy textures, but rather a refined use of physical metaphors—wooden grains, "pressable" depths, and organic curves—balanced against a clean, modern grid. The goal is to evoke the satisfaction of a physical "whack" while maintaining the sleekness of a contemporary SaaS application.

## Colors

The palette is rooted in the natural world but saturated for digital impact. 

- **Primary (Forest Green):** Represents the vitality of the farm. Used for success states and primary actions.
- **Secondary (Harvest Yellow):** Evokes sunlight and wheat. Used for highlights, warnings, and high-energy call-to-outs.
- **Tertiary (Sky Blue):** Provides a cooling contrast to the earthy tones. Used for information and secondary utility elements.
- **Neutral (Soil Brown):** Replaces traditional grays to maintain the "Rural" feel. Used for typography and deep shadows.
- **Background (Cream/Parchment):** A soft off-white that reduces eye strain compared to pure white, feeling more like organic paper or canvas.

## Typography

This design system employs a high-contrast typographic pairing. 

**Domine** serves as the display face. Its sturdy slab-serif construction mirrors the hand-painted signage found on barns and farm equipment. It should be used for all headers to establish an authoritative, "stamped" feel.

**Plus Jakarta Sans** is used for all UI elements and body copy. Its soft, rounded terminals complement the "friendly" aspect of the brand while ensuring high legibility in data-heavy or fast-paced gaming contexts. 

Use **Label-MD** for interactive elements like buttons and tabs to ensure they feel distinct from narrative content.

## Layout & Spacing

The layout follows a **Fluid-to-Fixed** hybrid model. On mobile, content uses a 4-column grid with generous 16px margins to prevent accidental "miss-clicks" during gameplay. On desktop, the system transitions to a 12-column grid with a max-width of 1280px to maintain a professional, organized appearance.

Spacing is governed by an 8px base unit. Vertical rhythm should be "airy" to evoke the open feel of a farm. Use the "stack" units for vertical spacing between different content modules.

## Elevation & Depth

Visual hierarchy is established through **Physical Layering**. Instead of ethereal blurs, the design system uses solid, high-opacity shadows that give elements a "weighty" feel.

- **The Ground Plane:** The background is the lowest level.
- **Raised Surfaces (Cards):** Use a 2px solid Soil Brown border with a subtle 4px offset shadow to appear as though they are wooden planks laid on the ground.
- **Interactive Elements (Buttons):** Use "Chunky" shadows (4px to 6px) that disappear on `:active` states, creating a mechanical "press" effect.
- **Overlays:** Use Sky Blue tinted backdrops with 10% opacity to isolate modals, maintaining a bright, outdoor atmosphere.

## Shapes

The shape language is organic and approachable. Sharp corners are avoided to keep the "friendly" promise of the brand.

- **Standard Elements:** Use a 0.5rem (8px) radius for most UI containers.
- **Buttons and Chips:** Use "Large" (1rem) roundedness to make them feel like smooth river stones or rounded wooden handles.
- **Iconography:** Icons should feature thick strokes (2px minimum) and rounded caps to match the secondary typeface.

## Components

### Buttons
Buttons are the "mallets" of this design system. They must feel heavy and satisfying. Use a 4px bottom-border "shadow" in a darker shade of the button's background color to create a 3D effect. On click, the button should translate 2px downward.

### Cards
Cards should be styled as "Planks." Use a very subtle, low-opacity wood grain SVG pattern overlay. Borders should be 2px thick in Soil Brown (#432818) at 10% opacity.

### Input Fields
Inputs should look like "troughs"—slightly recessed. Use an inner-shadow effect rather than a drop-shadow. The focus state should utilize the Sky Blue tertiary color for a crisp, clear highlight.

### Chips & Badges
Chips represent "harvested items." They should use the Secondary (Yellow) or Tertiary (Blue) colors with high-contrast brown text. They are fully pill-shaped.

### Progress Bars
The progress bar container should look like a hollow wooden fence rail, with the "fill" appearing as a vibrant Forest Green.

### Custom Component: The "Pest Counter"
A specialized dashboard component using display-sized Domine typography, housed in a Sky Blue container with a thick white border, designed to look like a mechanical arcade scoreboard.