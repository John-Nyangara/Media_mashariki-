# Media Mashariki Africa — Rebranded Theme & Visual Identity Guide

> Rebranded around the vibrant **Broadcast Vermilion, Obsidian Black, and Crisp White** palette extracted from the bottom banner of the **I TESTIFY! podcast** artwork ([`../assets/brand/i-testify-podcast-banner.png`](../assets/brand/i-testify-podcast-banner.png)), replacing the legacy green accents from the original printed booklet ([`../assets/reference-profile/`](../assets/reference-profile/)).

![I TESTIFY! Podcast Banner Reference](../assets/brand/i-testify-podcast-banner.png)

---

## 1. Rebranded Color Palette

Sampled directly from the **I TESTIFY! podcast** banner (`#EA442A` background, `#140E0B` bold accent characters, and `#FFFFFF` display lettering), expanded with harmonious UI/print shades:

| Role | Color Name | Hex | RGB | Usage Across Brand & UI |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Brand** | **Broadcast Vermilion** | `#EA442A` | `234, 68, 42` | Hero banners, primary CTAs, `Profile` & display accents, `LIVE` broadcast badges, agenda numerals (`01`–`07`), diagonal chevrons, circular media rings, and timeline connectors |
| **Primary Hover / Deep** | **Deep Crimson** | `#C6331C` | `198, 51, 28` | Button hover/active states, gradient depth, and keyline emphasis |
| **Primary Dark** | **Obsidian Black** | `#140E0B` | `20, 14, 11` | High-impact typographic contrast (like `I` and `!` in *I TESTIFY!*), dark section backgrounds, pill headers (`Listen`, `Plan`, `Prepare`, `Get it done`), icon badges, and corner blocks |
| **Elevated Dark Surface** | **Studio Espresso** | `#221B18` | `34, 27, 24` | Dark mode cards, navigation bars, video player frames, and footer surfaces |
| **Light Canvas / Display** | **Pure Crisp White** | `#FFFFFF` | `255, 255, 255` | Primary page canvas, knockout headlines on vermilion/obsidian backgrounds, and icon glyphs |
| **Subtle Tint Surface** | **Warm Vermilion Tint** | `#FDF1EE` | `253, 241, 238` | Soft highlight cards, callout panels, and subtle alternating section backgrounds |
| **Body Copy** | **Warm Slate** | `#4A423F` | `74, 66, 63` | Readable body copy, captions, and secondary metadata on light backgrounds |
| **Legacy Emblem Accent** | **Filmstrip Gold** *(Optional)* | `#C8A26A` | `200, 162, 106` | Used only when preserving the classic 35mm filmstrip badge; for modern unified layouts, render the filmstrip in `#EA442A` or monochrome `#140E0B` / `#FFFFFF` |

### Ready-to-Use CSS Design Tokens

```css
:root {
  /* Core Rebrand Palette (I TESTIFY! Theme) */
  --color-brand-primary: #EA442A;       /* Broadcast Vermilion */
  --color-brand-primary-hover: #C6331C; /* Deep Crimson */
  --color-brand-tint: #FDF1EE;          /* Warm Vermilion Wash */

  /* Neutrals & Dark Studio Surfaces */
  --color-obsidian: #140E0B;            /* Primary Dark / Accent Ink */
  --color-surface-dark: #221B18;        /* Elevated Dark Card / Footer */
  --color-surface-light: #FFFFFF;       /* Primary Light Canvas */
  --color-surface-muted: #F7F4F3;       /* Warm Neutral Gray */

  /* Typography Colors */
  --color-text-primary: #140E0B;
  --color-text-secondary: #4A423F;
  --color-text-on-brand: #FFFFFF;
  --color-text-accent-on-brand: #140E0B; /* Black emphasis on #EA442A (e.g., "I" and "!") */
}
```

---

## 2. Brand Lockups & Sub-Brands

### A. Corporate Emblem — *Media Mashariki Africa*
*Reference: [`01-cover.jpg`](../assets/reference-profile/01-cover.jpg), [`09-contact-us.jpg`](../assets/reference-profile/09-contact-us.jpg)*
- **Structure:** Horizontal 35mm cinema filmstrip with sprocket perforations framing three tiers of type: *Zemirah Harrup* (script) / **MEDIA MASHARIKI** (bold uppercase sans) / *Africa* (script).
- **Rebrand Treatment:**
  - **On Light Backgrounds:** Obsidian Black (`#140E0B`) wordmark with Broadcast Vermilion (`#EA442A`) filmstrip accent or warm monochrome frame.
  - **On Vermilion (`#EA442A`) or Dark (`#140E0B`) Backgrounds:** Crisp White (`#FFFFFF`) wordmark with Obsidian Black (`#140E0B`) accent details.

### B. Flagship Show Lockup — *I TESTIFY! podcast*
*Reference: [`i-testify-podcast-banner.png`](../assets/brand/i-testify-podcast-banner.png)*
- **Banner Field:** Solid Broadcast Vermilion (`#EA442A`).
- **Dual-Contrast Display Lockup:**
  - **`I`** in **Obsidian Black** (`#140E0B`) with a subtle black brush-stroke underline beneath `I T`
  - **`TESTIFY`** in **Pure Crisp White** (`#FFFFFF`)
  - **`!`** in **Obsidian Black** (`#140E0B`)
  - **`podcast`** in **Pure Crisp White** (`#FFFFFF`) energetic handwritten brush script

---

## 3. Typography System

Combines high-energy broadcast display lettering (from *I TESTIFY! podcast*) with clean corporate editorial structure (from the company profile):

| Element | Visual Character | Recommended Web / Google Fonts | Weight & Styling |
| :--- | :--- | :--- | :--- |
| **Broadcast / Hero Display** | Tall, condensed, high-impact grotesque uppercase (`I TESTIFY!`) | **Anton** or **Oswald** | Bold (`700`) / Regular (`400` for Anton), tight tracking, uppercase |
| **Expressive Sub-Brand Accent** | Casual slanted brush/marker script (`podcast`) | **Caveat Brush**, **Kalam**, or **Yellowtail** | Regular / Bold (`700`), used sparingly for show badges & callouts |
| **Corporate Section Headings** | Clean geometric sans-serif (`Agenda`, `About Us`, `Vision`) | **Montserrat** | Bold (`700`) / ExtraBold (`800`) |
| **Pill Badges & UI Labels** | Crisp medium-bold geometric sans (`Listen`, `Plan`, `LIVE`) | **Montserrat** | SemiBold (`600`) |
| **Body Copy & Descriptions** | Open counters, comfortable reading rhythm | **Inter** or **Montserrat** | Regular (`400`) / Medium (`500`), `1.6` line-height |

---

## 4. Legacy-to-Rebrand Visual Mapping

When recreating pages from the printed booklet ([`../assets/reference-profile/`](../assets/reference-profile/)) or building digital layouts, apply these direct color replacements:

| Profile Element | Legacy Booklet Style | New Rebranded Style |
| :--- | :--- | :--- |
| **Cover `Profile` Display Title** | Kelly Green (`#28A745`) | **Broadcast Vermilion (`#EA442A`)** |
| **Corner 45° Chevrons & Keylines** | Green + Charcoal | **Broadcast Vermilion (`#EA442A`) + Obsidian Black (`#140E0B`)** |
| **Agenda Numerals (`01`–`07`)** | Green numbers + dark divider | **Broadcast Vermilion (`#EA442A`)** numbers + Obsidian divider |
| **Values Pill Headers (`Listen`–`Get it done`)** | Dark charcoal pills | **Obsidian Black (`#140E0B`)** pills with `#EA442A` icon accents |
| **Segmented Circular Photo Rings** | Segmented green arcs | **Segmented Broadcast Vermilion (`#EA442A`) arcs** |
| **Services Timeline (`1`–`5`) & `LIVE` Badge** | Dark circles with green rings | **Obsidian (`#140E0B`) circles with `#EA442A` rings**; solid `#EA442A` `LIVE` badge |
| **Experience Chevron Badges (`01`–`03`)** | Green chevrons with white text | **Broadcast Vermilion (`#EA442A`) chevrons** with `#FFFFFF` numerals |
| **Full-Width Callout / CTA Banners** | White / dark header strip | **Solid `#EA442A` banner** with `#FFFFFF` headline and `#140E0B` emphasis words/punctuation |

---

## 5. Digital Asset Readiness Checklist

- [x] **Extracted Rebrand Banner Reference:** Saved cropped bottom banner to [`../assets/brand/i-testify-podcast-banner.png`](../assets/brand/i-testify-podcast-banner.png) and full reference to [`../assets/brand/i-testify-podcast-full-reference.jpg`](../assets/brand/i-testify-podcast-full-reference.jpg).
- [ ] **Master Vector Logos (`SVG` & Transparent `PNG`):** Recreate both the *Media Mashariki Africa* corporate emblem and the *I TESTIFY! podcast* lockup in vector format using the `#EA442A` / `#140E0B` / `#FFFFFF` palette.
- [ ] **Original Behind-the-Scenes Photography:** Source uncropped high-resolution camera, crew, studio podcast, and editing suite photos.
- [ ] **Showreel & Podcast Embeds:** Curate featured documentaries and *I TESTIFY! podcast* episodes from `@mediamashariki` on YouTube.
- [ ] **Clean Client Logo Vectors (`SVG`/`PNG`):** Collect official high-resolution logos for the 16 client slots on [`08-corporate-clients.jpg`](../assets/reference-profile/08-corporate-clients.jpg).
