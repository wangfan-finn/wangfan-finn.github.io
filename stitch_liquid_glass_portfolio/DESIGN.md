---
name: Liquid Glass Sea Breeze
colors:
  surface: '#f7f9ff'
  surface-dim: '#bddeff'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#edf4ff'
  surface-container: '#e2efff'
  surface-container-high: '#d8eaff'
  surface-container-highest: '#cde5ff'
  on-surface: '#001d32'
  on-surface-variant: '#404750'
  inverse-surface: '#0d334e'
  inverse-on-surface: '#e8f2ff'
  outline: '#717881'
  outline-variant: '#c0c7d1'
  surface-tint: '#00629d'
  primary: '#00629d'
  on-primary: '#ffffff'
  primary-container: '#5ba4e6'
  on-primary-container: '#00385d'
  inverse-primary: '#99cbff'
  secondary: '#1d695f'
  on-secondary: '#ffffff'
  secondary-container: '#a8f0e3'
  on-secondary-container: '#256f65'
  tertiary: '#725c1a'
  on-tertiary: '#ffffff'
  tertiary-container: '#b79c54'
  on-tertiary-container: '#443400'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cfe5ff'
  primary-fixed-dim: '#99cbff'
  on-primary-fixed: '#001d34'
  on-primary-fixed-variant: '#004a78'
  secondary-fixed: '#a8f0e3'
  secondary-fixed-dim: '#8dd4c7'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005047'
  tertiary-fixed: '#ffe090'
  tertiary-fixed-dim: '#e1c477'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584401'
  background: '#f7f9ff'
  on-background: '#001d32'
  surface-variant: '#cde5ff'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding-desktop: 64px
  container-padding-mobile: 24px
  gutter: 24px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system embodies a serene, high-end digital atmosphere inspired by the intersection of premium hardware aesthetics and the calming influence of the ocean. The brand personality is tranquil, sophisticated, and effortless, prioritizing clarity and breathability.

The visual style is **Glassmorphism** executed with extreme precision. It relies on multi-layered translucency, high-refraction background blurs, and "specular" highlights to create a sense of physical depth without visual clutter. The goal is to make the user feel as though they are interacting with light and water, housed within a precision-engineered glass interface.

## Colors
The palette is rooted in an "Oceanic High-Light" spectrum. The background is never a flat color but a soft, evolving gradient that suggests a hazy horizon. 

- **Ocean Blue (Primary):** Used for primary actions and brand identifiers.
- **Seafoam & Aqua (Secondary/Highlight):** Used for success states, active indicators, and interactive accents to reinforce the aquatic theme.
- **Sunlight Gold (Accent):** A rare, high-contrast color used sparingly for critical calls to action or "moment of delight" notifications.
- **Deep Navy (Text):** Provides grounding and accessibility, ensuring that the ethereal UI remains highly legible.
- **Glass Surface:** White at 40-70% opacity with a 20px-40px background blur.

## Typography
The system utilizes **Inter** for its neutral, modernist architecture which complements the complex glass effects. 

- **Weight Strategy:** Use 'SemiBold' (600) for headers to provide a structural anchor. Use 'Regular' (400) for body text to maintain an airy feel.
- **Hierarchy:** High contrast in scale between display titles and body text is encouraged to create a "gallery" feel.
- **Color:** Use Deep Navy (#183B56) for all primary text. Use it at 60% opacity for secondary/meta information.

## Layout & Spacing
This design system utilizes a **Fixed Grid** approach for content containers to maintain a premium, editorial look. 

- **Desktop:** 12-column grid with a max-width of 1200px. 
- **Margins:** Ultra-wide margins (64px+) are preferred to isolate content and reduce cognitive load.
- **Rhythm:** An 8px base unit drives all spacing. Elements should be "stacked" with generous vertical rhythm (48px or 64px between major sections) to simulate the openness of the sea.
- **Mobile:** Shifts to a 4-column grid with 24px side margins.

## Elevation & Depth
Depth is not communicated through traditional black shadows, but through **refraction and layering**.

- **Surface Layering:** Objects closer to the user have a higher `backdrop-filter: blur()` value (up to 40px) and a slightly higher background opacity.
- **Inner Light:** Use a 1px inner border (stroke) at the top and left edges with `rgba(255, 255, 255, 0.5)` to simulate a light source hitting the edge of the glass.
- **Soft Shadows:** If a shadow is required for legibility, use a very large, diffused shadow tinted with the primary color: `0 20px 40px rgba(91, 164, 230, 0.1)`.

## Shapes
Shapes are soft, organic, and inviting. The standard radius is **16px**, increasing to **24px** or **32px** for large container cards.

Avoid sharp 90-degree angles entirely. For abstract background decorations, use "blobs" with varying radii and Gaussian blurs to create a sense of movement and depth behind the glass panels.

## Components
Consistent application of the glass aesthetic across components:

- **Buttons:**
  - **Primary:** Solid #5BA4E6 with a subtle white inner-glow on the top edge. 16px radius.
  - **Secondary/Glass:** Background `rgba(255, 255, 255, 0.3)`, backdrop-blur 12px, 1px white border at 20% opacity.
- **Cards:** Use the "Glass Surface" definition. No heavy outer borders; instead, use a 0.5px white hairline border to define the shape.
- **Inputs:** Sunken appearance using a subtle inner-shadow and a slightly darker glass tint (`rgba(0, 0, 0, 0.02)`).
- **Abstract Placeholders:** Never use stock photography. Instead, use SVG mesh gradients blending Ocean Blue, Seafoam, and Sunlight Gold to represent imagery or empty states.
- **Chips/Badges:** Pill-shaped with Aqua Glow (#7EE3D8) backgrounds at 15% opacity and matching Deep Navy text.