---
name: Gima's Birthday Universe
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#ffb3ad'
  on-tertiary: '#5a1a19'
  tertiary-container: '#200001'
  on-tertiary-container: '#b6615c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#ffdad7'
  tertiary-fixed-dim: '#ffb3ad'
  on-tertiary-fixed: '#3d0506'
  on-tertiary-fixed-variant: '#77302d'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 84px
    fontWeight: '700'
    lineHeight: 90px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.15em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style

The design system is centered on a **Cinematic Dark** aesthetic that feels like a high-end film title sequence. The target audience is invited into a premium, celebratory digital experience that balances the vastness of deep space with the intimacy of a luxury event.

The visual style is a fusion of **Minimalism** and **Atmospheric Surrealism**. It prioritizes heavy whitespace (or "blackspace"), extreme high-contrast typography, and ethereal lighting effects. The UI should evoke a sense of wonder and prestige, utilizing "light-leaks" and subtle grain to move away from sterile digital interfaces toward a more tactile, filmic reality. 

Key emotional pillars:
- **Exclusivity:** A sense that this digital universe is a private, curated gala.
- **Vastness:** Deep layers and wide layouts that mimic the scale of a cosmos.
- **Refinement:** Every edge, font weight, and transition is polished and deliberate.

## Colors

The palette is anchored in absolute darkness to provide a canvas for light-based accents.

- **Foundational Neutrals:** The base is `#0a0a0a` (Near-Black). Surfaces use `#1a1a1a` and `#2d2d2d` to create subtle separation without breaking the dark immersion.
- **Primary Contrast:** `#ffffff` and `#c0c0c0` are used for maximum legibility and to mimic the glint of starlight or brushed metal.
- **The Accents:**
    - **Deep Burgundy (#4a0e0e):** Used for primary actions and "royal" highlights. It should feel like velvet in the dark.
    - **Refined Gold (#d4af37):** Reserved for celebratory moments, rare icons, and "active" constellation nodes.

## Typography

Typography in the design system is a play between classical elegance and modern utility.

- **Headlines:** Use **Playfair Display**. For large display moments, use tight tracking and bold weights to create a "Vogue-in-space" editorial feel. 
- **Body & Utility:** Use **Inter**. It provides a clean, technical counterpoint to the romanticism of the serif. 
- **Hierarchy Tip:** Use `label-caps` for navigation and small headers to introduce a "technical instrument" feel to the universe.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid**. Content is centered within a 1440px container to ensure an cinematic aspect ratio on ultra-wide screens, preventing the eye from traveling too far horizontally.

- **Rhythm:** An 8px base unit is used. However, section-to-section spacing should be generous (96px+) to simulate the emptiness of space.
- **Grid:** A 12-column grid is standard. On desktop, utilize asymmetrical offsets (e.g., content spanning columns 3-10) to create a more organic, less "boxed-in" feel.
- **Mobile:** Margins are tight (20px) but vertical breathing room is maintained to keep the elegant atmosphere.

## Elevation & Depth

Depth is not achieved through shadows alone, but through **Luminous Layering**:

1.  **Level 0 (The Void):** `#0a0a0a` background with a subtle film grain texture overlay at 3% opacity.
2.  **Level 1 (The Nebula):** Large, soft radial gradients of `#4a0e0e` at 10% opacity, placed behind content to provide "glow."
3.  **Level 2 (The Surface):** Surfaces use `#1a1a1a` with a 1px border of `rgba(255,255,255,0.1)`. 
4.  **Level 3 (The Portal):** Active components use a **Glassmorphism** effect: `backdrop-filter: blur(12px)` and a soft inner glow.

Shadows, when used, are extreme: `0px 20px 50px rgba(0,0,0,0.8)` to make elements feel like they are floating in an abyss.

## Shapes

The design system uses **Soft (1)** roundedness. 

- **Standard Elements:** 0.25rem (4px) corner radius. This keeps the look sharp and sophisticated rather than bubbly.
- **Celestial Cards:** Use `rounded-lg` (8px) for a slightly softer feel that implies a "frame" around content.
- **Interactive Nodes:** Navigation points and small buttons may use `rounded-full` (pill-shaped) to represent celestial bodies or orbital paths.

## Components

### Buttons (Portal Style)
Buttons should feel like doorways.
- **Primary:** Deep Burgundy background with a subtle inner gold glow. Hovering expands the glow (box-shadow) to simulate "light-speed."
- **Ghost:** White border (0.1 opacity) that becomes solid Gold on hover.

### Celestial Cards
Cards use the `#1a1a1a` surface with a 1px top-highlight border. They should never have a bottom shadow that is lighter than the background; instead, use a "drop-glow" using the Burgundy accent.

### Constellation Navigation
Instead of standard bars, use thin `#ffffff` lines (0.2 opacity) connecting small circular nodes (`rounded-full`). The active node glows in Gold with a 4px blur.

### Orbital Progress Indicators
Circular loaders that use a thin silver ring. The "progress" is a Gold trailing light that moves in a smooth, eased rotation.

### Inputs
Minimalist underlines or very dark containers (`#050505`). Focus state triggers a subtle "light trail" animation that travels across the bottom border from left to right.