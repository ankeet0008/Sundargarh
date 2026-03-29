# Design System Document

## 1. Overview & Creative North Star

### The Creative North Star: "The Majestic Curator"
This design system is built on the philosophy of **Majestic Heritage**. It is an editorial-first framework designed to elevate cultural and geographical storytelling into a premium digital experience. Unlike standard, grid-locked websites, this system functions like a high-end travel monograph—balancing the raw, industrial power of the land with sophisticated, modern restraint.

The "Majestic Curator" breaks the monotony of the "template look" through:
*   **Intentional Asymmetry:** Off-setting images and text blocks to create a sense of organic movement and discovery.
*   **Atmospheric Scale:** Using high-impact, full-bleed photography contrasted against expansive white space (the "silence" between the notes).
*   **Tonal Depth:** Replacing harsh lines with shifts in surface color to create a sense of physical layering.

---

## 2. Colors

The palette is rooted in deep, natural tones—forest depths and industrial minerals—interspersed with high-contrast neutrals to maintain an authoritative, premium feel.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning or container definition. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` (#f3f3f3) section should sit directly against a `surface` (#f9f9f9) background. This creates a seamless, "architectural" flow rather than a "boxed-in" web feel.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the surface-container tiers to create depth without shadows:
*   **Background (`surface` #f9f9f9):** The primary canvas.
*   **Cards/Inlays (`surface-container-lowest` #ffffff):** Use this to make elements "pop" against the slightly off-white background.
*   **Secondary Sections (`surface-container-low` #f3f3f3):** Use for large horizontal bands that house supporting information.

### Signature Textures & Glassmorphism
*   **The Glass Rule:** For floating navigation or over-image overlays, use `surface-container-highest` at 70% opacity with a `backdrop-blur` of 20px. This allows the atmospheric photography to bleed through the interface, softening the digital edge.
*   **CTAs:** Use a subtle vertical gradient from `primary` (#001935) to `primary-container` (#0f2e51) for main action buttons. This adds a "weighted" feel that flat hex codes cannot replicate.

---

## 3. Typography

The typography strategy is a dialogue between the old world (Newsreader) and the new (Plus Jakarta Sans).

*   **Display & Headlines (Newsreader):** A bold, modern serif that carries the "Majestic" weight of the brand. Use `display-lg` (3.5rem) for hero statements to command immediate attention. Headlines should use generous letter-spacing to feel "breathtaking."
*   **Body & Titles (Plus Jakarta Sans):** A clean, high-legibility sans-serif that provides a "Modern" counterpoint. 
*   **The Signature Element:** Use `caveatBrushFont` (from our brand profile) for subtle, hand-drawn annotations or decorative arrows. This breaks the rigidity of the serif/sans-serif pairing and adds a human, "curated" touch.

---

## 4. Elevation & Depth

We eschew traditional Material Design shadows in favor of **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. Place a `surface-container-lowest` card on a `surface-container-low` section. The subtle contrast is enough to define the object's physical presence.
*   **Ambient Shadows:** If an element must float (e.g., a high-priority modal), use an ultra-diffused shadow: `box-shadow: 0 20px 40px rgba(0, 25, 53, 0.06);`. The shadow color should be a tinted version of our `primary` blue, never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a border, use `outline-variant` (#c4c6cf) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** High-contrast `primary` (#001935) with `on-primary` (#ffffff) text. Shape: `md` (0.375rem) roundedness. No borders.
*   **Secondary:** `surface-container-highest` background. Subtle and integrated.
*   **Tertiary:** Text only in `primary` with the `label-md` token, accompanied by a hand-drawn arrow icon.

### Cards
*   **Style:** No borders. No heavy shadows. Use `surface-container-lowest` (#ffffff) backgrounds. 
*   **Spacing:** Use `spacing-8` (2.75rem) internal padding to maintain the "Spacious Layout" requirement.
*   **Interaction:** On hover, shift the background color to `primary-container` and change text to `on-primary`.

### Input Fields
*   **Style:** Use a "Minimalist Industrial" approach. Only a bottom border using `outline` (#74777f) at 30% opacity. 
*   **Focus State:** The bottom border becomes `primary` (#001935) and gains 1px thickness.

### Signature Component: The "Heritage Overlay"
A specialized component for this system: An atmospheric image with a `headline-lg` serif title, accompanied by a small, hand-drawn brush stroke element (`caveatBrushFont`) that acts as a decorative highlight or "editor's note."

---

## 6. Do's and Don'ts

### Do
*   **DO** use asymmetric margins. For example, a text block might be pushed 20% from the left, while the accompanying image is pushed 10% from the right.
*   **DO** use high-impact photography that features deep greens, misty greys, and dramatic lighting.
*   **DO** allow for extreme white space. If a section feels "full," it probably needs more `spacing-24`.

### Don't
*   **DON'T** use 1px solid dividers to separate content. Use a `spacing-16` gap or a background color shift instead.
*   **DON'T** use high-saturation "web" colors. Stick to the muted, natural tones of the land.
*   **DON'T** center-align long passages of body text. Keep body text left-aligned for an editorial, book-like feel.
*   **DON'T** use standard "drop shadows." They break the sophisticated, flat-layered aesthetic of the Majestic Heritage vibe.