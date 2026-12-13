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

function fileHash(filePath) {
  return crypto
    .createHash('sha256')
    .update(fs.readFileSync(filePath))
    .digest('hex')
    .slice(0, 10);
}

async function build() {
  const rootDir = path.resolve(__dirname, '..');
  const entryTemplate = path.join(rootDir, 'views', 'index.ejs');
  const outputHtml = path.join(rootDir, 'index.html');

  const cssVersion = fileHash(path.join(rootDir, 'assets', 'css', 'styles.css'));
  const jsVersion = fileHash(path.join(rootDir, 'assets', 'js', 'app.js'));
  const studioVersion = fileHash(path.join(rootDir, 'assets', 'js', 'studio.js'));

  const html = (await ejs.renderFile(
    entryTemplate,
    {
      site: siteData,
      currentYear: new Date().getFullYear(),
      buildTimestamp: new Date().toISOString(),
      assetVersions: {
        css: cssVersion,
        js: jsVersion,
        studio: studioVersion
      }
    },
    {
      views: [path.join(rootDir, 'views')]
    }
  )).replace(/[ \t]+$/gm, '');

  fs.writeFileSync(outputHtml, html, 'utf8');

  // Verify all local asset paths referenced in compiled index.html (ignoring query strings)
  const assetMatches = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map((m) =>
    m[1].split('?')[0]
  );
  const uniqueAssets = [...new Set(assetMatches)];
  const missing = uniqueAssets.filter((relPath) => {
    const full = path.join(rootDir, relPath);
    return !fs.existsSync(full) || fs.statSync(full).size === 0;
  });

  if (missing.length > 0) {
    throw new Error(`Missing or empty local assets: ${missing.join(', ')}`);
  }

  console.log(
    `[serverless-build] Compiled views/index.ejs -> index.html (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB, css=${cssVersion}, js=${jsVersion})`
  );
  console.log(`[serverless-build] Verified ${uniqueAssets.length} local asset paths OK.`);
}

build().catch((err) => {
  console.error('[serverless-build] Failed:', err);
  process.exit(1);
});
