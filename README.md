# Media Mashariki Africa — Serverless One-Pager & Brand Documentation

![I TESTIFY! Podcast Brand Banner](assets/brand/i-testify-podcast-banner.png)

**Corporate Communications, Cinema & Documentary Production, Podcasting, Photography & Media Consultancy — Eldoret, Kenya**

Founded in **2006** as a communications consulting firm and registered on **4 June 2009**, **Media Mashariki Africa** (*Zemirah Harrup — Media Mashariki Africa*) is an Eldoret-based creative production and corporate communications agency led by **CEO Zemirah Harrup**.

---

## Serverless EJS Website Architecture

This project uses **modular EJS templates** (`views/`) compiled statically via `scripts/build.js` into a **100% serverless, zero-backend static website** (`index.html` + `assets/`):

- **Zero Runtime Server Needed:** Open [`index.html`](index.html) directly in any browser, launch with VS Code Live Server, or deploy straight to **Netlify**, **Cloudflare Pages**, **Vercel**, or **GitHub Pages**.
- **Edit & Rebuild Templates:** Update structured content in [`src/data/siteData.js`](src/data/siteData.js) or EJS partials in [`views/partials/`](views/partials/), then run:
  ```bash
  node scripts/build.js
  # or: npm run build
  ```

### Highlighted UI/UX Features
1. **Interactive Broadcast Switcher Hero:** Live `CAM A` (Cinema Rig), `CAM B` (4K & Dolby Suite), and `CAM C` (Podcast Stage) viewfinder switcher with real-time East Africa Time (`EAT`) telemetry and SMPTE frame counter.
2. **Dolby & Digital Audio Mastering Console:** Interactive Web Audio API studio reference pad demo paired with live animated equalizer spectrum bars.
3. **4-Stage Delivery Pipeline:** Interactive *Listen → Plan → Prepare → Get It Done* protocol rail highlighting production deliverables and early-booking advantages.
4. **5-Division Bento Grid:** One-click `"Add to Project Brief"` buttons that pre-populate the booking configurator.
5. ***I TESTIFY! podcast* Signature Band:** Full-bleed Broadcast Vermilion (`#EA442A`) section with authentic dual-contrast typography and studio showcase.
6. **Filterable Institutional Client Matrix:** Dynamic filtering across Corporate, Parliamentary/County Government, NGOs, Healthcare, Law, Academia, and Faith partners.
7. **Serverless Brief & Lead-Time Configurator:** Calculates pre-production lead-time readiness from the selected target date and dispatches structured briefs (`MMA-...`) via **1-click WhatsApp (`+254 723 340 413`)**, **Email (`hzemirah@gmail.com`)**, **Clipboard**, or **Netlify Forms**.

---

## Project Structure

```text
media mashariki/
├── index.html                                 # Compiled serverless standalone one-pager
├── netlify.toml                               # Zero-config serverless static deploy config
├── package.json                               # EJS build dependency & npm run build script
├── scripts/
│   └── build.js                               # Compiles views/index.ejs + siteData -> index.html
├── src/
│   └── data/
│       └── siteData.js                        # Canonical company profile, services & client data
├── views/
│   ├── index.ejs                              # Master one-pager EJS entry template
│   └── partials/                              # Modular EJS UI sections (navbar, hero, about, etc.)
├── assets/
│   ├── css/styles.css                         # Futuristic Broadcast Vermilion & Obsidian design system
│   ├── js/app.js                              # Client-side interactive UX & serverless brief dispatch
│   ├── images/                                # Vector SVGs & custom 16:9 studio visuals
│   ├── brand/                                 # Rebrand reference banners (I TESTIFY! podcast)
│   └── reference-profile/                     # Ordered scans of the 9-page printed booklet
└── docs/
    ├── company-profile.md                     # Full company profile documentation
    └── brand-and-visual-guide.md              # Rebranded palette (#EA442A / #140E0B / #FFFFFF) & guide
```
