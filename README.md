# Media Mashariki Africa — Serverless One-Pager & Brand Documentation

![I TESTIFY! Podcast Brand Banner](assets/brand/i-testify-podcast-banner.png)

**Corporate Communications, Cinema & Documentary Production, Podcasting, Photography & Media Consultancy — Eldoret, Kenya**

Founded in **2006** as a communications consulting firm and registered on **4 June 2009**, **Media Mashariki Africa** (*Zemirah Harrup — Media Mashariki Africa*) is an Eldoret-based creative production and corporate communications agency led by **CEO Zemirah Harrup**.

---

## Editing the website

Make routine content changes in [src/data/siteData.js](src/data/siteData.js). The build generates [index.html](index.html) and replaces any manual edits to that file.

1. Run `npm ci` once in a new checkout to install EJS and Sharp.
2. Run `npm run dev` in the project folder and leave it running while editing. Saving a change to content, templates, assets or scripts rebuilds the page. This uses Node's directory watch mode, tested on Windows with Node 24.
3. Open `index.html` in your browser and refresh after each successful build. VS Code Live Server can also refresh the page for you.
4. Press Ctrl+C to stop watching. For a one-time build, run `npm run build`. Netlify already runs this command on deployment.

### Where to make a change

All entries in this table are in [siteData.js](src/data/siteData.js).

| What you want to change | Where to edit |
| --- | --- |
| Hero headline and introduction | `hero.opening`, `hero.emphasis`, `hero.closing` and `company.aboutSummary` |
| Hero photos and captions | `hero.stories` in display order. Move an entire entry to move the photo and its caption together. |
| A photo used in multiple sections | `photos` at the top of the file. To change only one use, set that entry's `image` to a separate file path. |
| Desktop, mobile and footer navigation | `navigation`. The keys match section IDs. The order also controls page order. Use `footer: true` to reuse a label or `footerLabel` for different wording. |
| Core pillars, impact and approach | `corePillars`, `impact.stories`, `impact.supporter`, `company.mission`, `company.vision`, `approach` and `values` |
| Services and footer links | `servicesIntro` and `services`. Each card uses `id`, `title`, `summary`, `image` and `imageAlt`. Use `imageFocusY` to adjust the vertical crop from 0 (top) to 100 (bottom). The title is also the enquiry topic. The footer uses `shortTitle` or falls back to `title`. Keep existing IDs for bookmarked links. |
| Featured video | `podcast.featuredStory`. Its `title` sets the caption, player title and accessible label. |
| Podcast episodes | `podcast.episodes`. The highest episode number appears first. |
| Partner logos and names | `clientsIntro` and `clients`. Both scrolling rows use the same list. |
| Contact and social links | `company.phoneDisplay` including the country code, `company.email`, `company.postalAddress`, `company.socials` and `contact`. Telephone and WhatsApp links follow the display number. |

### Adding or hiding content

Place the new image inside `assets/images/` and add an entry to `hero.stories` like this one. Give replacement images new filenames so browsers pick up changes to cached photos.

```js
{
  image: 'assets/images/work/new-event.jpg',
  category: 'ON THE GROUND',
  title: 'Community event',
  description: 'Our team films the event.'
}
```

The site generates slide numbers, thumbnails and captions. Keep existing story IDs when reordering to preserve photo framing. The blurred background is on by default. Set `blur: false` to turn it off for one photo.

Add `visible: false,` inside a story, service, episode, featured video, partner or social entry to hide it. Remove the property to show it again. Setting it on `podcast` or `impact` hides that section and its links. An empty service or partner list also hides the section. An Impact image with `poster: true` needs only an image, alternative text and a caption. The current Impact totals are placeholders. Replace them with verified numbers and set `impact.showFigures` to `true` to display them.

The build creates small WebP previews and responsive copies under `assets/optimized/` using [Sharp](scripts/images.js). Keep the originals under `assets/images/`. A source photo change generates a new filename. Include the generated files with `index.html` when serving the site directly.

Hero actions use `company.supportLabel`, `hero.servicesLabel` and `hero.mentorshipLabel`. The mentorship action follows the service with ID `mentorship`. Support, guest and service links select the corresponding topic in Contact. Visitors can change the topic and review the draft before sending it in their chosen app.

### Checking a change

Run `npm test` to check links, assets, visibility, slide order and shared labels. If a build fails, fix the reported error and save again. Validation runs before the build replaces the last working page.

The site is static. [scripts/build.js](scripts/build.js) renders the [EJS templates](views/partials/) using [prepareSite.js](src/data/prepareSite.js) to filter and order the content. CSS and JavaScript filenames in the page include content hashes for cache invalidation.

## Project Structure

```text
media mashariki/
├── index.html                                 # Compiled serverless standalone one-pager
├── netlify.toml                               # Zero-config serverless static deploy config
├── package.json                               # EJS build dependency & npm run build script
├── scripts/
│   ├── images.js                              # Generates responsive WebP copies
│   └── build.js                               # Compiles views/index.ejs + siteData -> index.html
├── src/
│   └── data/
│       ├── siteData.js                        # Editable content
│       └── prepareSite.js                     # Shared visibility, ordering and contact links
├── views/
│   ├── index.ejs                              # Master one-pager EJS entry template
│   └── partials/                              # Modular EJS UI sections (navbar, hero, about, etc.)
├── assets/
│   ├── css/styles.css                         # Futuristic Broadcast Vermilion & Obsidian design system
│   ├── js/app.js                              # Navigation, media controls and animations
│   ├── images/                                # Vector SVGs & custom 16:9 studio visuals
│   ├── brand/                                 # Rebrand reference banners (I TESTIFY! podcast)
│   └── reference-profile/                     # Ordered scans of the 9-page printed booklet
├── test/                                      # Site generation checks
└── docs/
    ├── company-profile.md                     # Full company profile documentation
    └── brand-and-visual-guide.md              # Rebranded palette (#EA442A / #140E0B / #FFFFFF) & guide
```
