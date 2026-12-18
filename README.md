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
3. **Our approach** presents the mission and vision alongside four values that guide each production.
4. **Services** includes a Contact Us link on each of the five service cards.
5. **I TESTIFY! podcast** keeps the Tukuza Awards story pinned through `podcast.featuredStory` in `src/data/siteData.js`. New entries in `podcast.episodes` appear under “More episodes” in descending episode order. Reduced motion disables the 3D effects and automatic scrolling.
6. **Experience & Partnerships** shows partners in two rows that scroll in opposite directions. Visitors can pause both rows, and those who prefer reduced motion see a stationary list.
7. **Contact Us** lets visitors describe an issue and open a draft in WhatsApp or their email app for review and sending. The Support Mission button leads here. Contact details come from `siteData.js`.
8. **Footer** links directly to each service card using its ID in `siteData.js`. It also includes site navigation, social profiles and direct contact options.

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
│   ├── js/app.js                              # Navigation, media controls and animations
│   ├── images/                                # Vector SVGs & custom 16:9 studio visuals
│   ├── brand/                                 # Rebrand reference banners (I TESTIFY! podcast)
│   └── reference-profile/                     # Ordered scans of the 9-page printed booklet
└── docs/
    ├── company-profile.md                     # Full company profile documentation
    └── brand-and-visual-guide.md              # Rebranded palette (#EA442A / #140E0B / #FFFFFF) & guide
```
