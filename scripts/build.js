/**
 * Serverless Static Site Builder for Media Mashariki Africa
 * Compiles modular EJS templates + canonical siteData into standalone index.html
 * with content-hashed CSS/JS cache-busting and verifies all local asset references.
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const siteData = require('../src/data/siteData');
const prepareSite = require('../src/data/prepareSite');
const preparePhotos = require('./images');
const rootDir = path.resolve(__dirname, '..');

function fileHash(filePath) {
  return crypto
    .createHash('sha256')
    .update(fs.readFileSync(filePath))
    .digest('hex')
    .slice(0, 10);
}

async function renderSite(data = siteData) {
  const entryTemplate = path.join(rootDir, 'views', 'index.ejs');
  const site = prepareSite(data);
  await preparePhotos(site);

  const cssVersion = fileHash(path.join(rootDir, 'assets', 'css', 'styles.css'));
  const jsVersion = fileHash(path.join(rootDir, 'assets', 'js', 'app.js'));
  const studioVersion = fileHash(path.join(rootDir, 'assets', 'js', 'studio.js'));

  return (await ejs.renderFile(
    entryTemplate,
    {
      site,
      currentYear: new Date().getFullYear(),
      assetVersions: {
        css: cssVersion,
        js: jsVersion,
        studio: studioVersion
      }
    },
    {
      views: [path.join(rootDir, 'views')]
    }
  )).replace(/\r\n/g, '\n').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
}

function validatePage(html) {
  const ids = new Set();
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) {
    if (ids.has(id)) throw new Error(`Duplicate page ID: ${id}`);
    ids.add(id);
  }
  for (const [, target] of html.matchAll(/\shref="#([^"]+)"/g)) {
    if (!ids.has(target)) throw new Error(`Missing link target: #${target}`);
  }
  const assetMatches = [...html.matchAll(/(?:src|href|content|data-preview)="(assets\/[^"]+)"/g)].map((m) =>
    m[1].split('?')[0]
  );
  for (const [, sources] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const source of sources.split(',')) assetMatches.push(source.trim().split(/\s+/)[0]);
  }
  const uniqueAssets = [...new Set(assetMatches)];
  const missing = uniqueAssets.filter((relPath) => {
    const full = path.join(rootDir, relPath);
    return !fs.existsSync(full) || fs.statSync(full).size === 0;
  });

  if (missing.length > 0) {
    throw new Error(`Missing or empty local assets: ${missing.join(', ')}`);
  }

  return uniqueAssets.length;
}

async function build() {
  const html = await renderSite();
  // Keep the last working page intact if an edit breaks a template or link.
  const count = validatePage(html);
  fs.writeFileSync(path.join(rootDir, 'index.html'), html, 'utf8');
  console.log(`Built index.html and verified ${count} local assets.`);
}

if (require.main === module) {
  build().catch((err) => {
    console.error('Build failed:', err);
    process.exitCode = 1;
  });
}

module.exports = { renderSite, validatePage };
