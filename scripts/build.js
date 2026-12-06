/**
 * Serverless Static Site Builder for Media Mashariki Africa
 * Compiles modular EJS templates + canonical siteData into standalone index.html
 * and verifies all local asset references.
 */

const fs = require('fs');
const path = require('path');
const ejs = require('ejs');
const siteData = require('../src/data/siteData');

async function build() {
  const rootDir = path.resolve(__dirname, '..');
  const entryTemplate = path.join(rootDir, 'views', 'index.ejs');
  const outputHtml = path.join(rootDir, 'index.html');

  const html = (await ejs.renderFile(
    entryTemplate,
    {
      site: siteData,
      currentYear: new Date().getFullYear(),
      buildTimestamp: new Date().toISOString()
    },
    {
      views: [path.join(rootDir, 'views')]
    }
  )).replace(/[ \t]+$/gm, '');

  fs.writeFileSync(outputHtml, html, 'utf8');

  // Verify all local asset paths referenced in compiled index.html
  const assetMatches = [...html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)].map((m) => m[1]);
  const uniqueAssets = [...new Set(assetMatches)];
  const missing = uniqueAssets.filter((relPath) => {
    const full = path.join(rootDir, relPath);
    return !fs.existsSync(full) || fs.statSync(full).size === 0;
  });

  if (missing.length > 0) {
    throw new Error(`Missing or empty local assets: ${missing.join(', ')}`);
  }

  console.log(
    `[serverless-build] Compiled views/index.ejs -> index.html (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`
  );
  console.log(`[serverless-build] Verified ${uniqueAssets.length} local asset paths OK.`);
}

build().catch((err) => {
  console.error('[serverless-build] Failed:', err);
  process.exit(1);
});
