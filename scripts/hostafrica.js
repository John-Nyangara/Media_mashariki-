const fs = require('node:fs');
const path = require('node:path');
const { zipSync } = require('fflate');
const { renderSite, getPageAssets, validatePage } = require('./build');
const siteData = require('../src/data/siteData');

const root = fs.realpathSync.native(path.resolve(__dirname, '..'));
const publicUrl = 'https://mediamasharikiafrica.digital/';

async function createArchive() {
  const html = await renderSite({ ...siteData, publicUrl });
  const assets = getPageAssets(html, publicUrl);
  validatePage(html, assets);

  // Package only the files this page uses, including lazy and responsive images.
  const files = {
    'index.html': Buffer.from(html),
    'assets/.htaccess': fs.readFileSync(path.join(root, 'deploy/hostafrica/assets.htaccess'))
  };
  for (const asset of assets) {
    const file = path.join(root, asset);
    // A case mismatch can work on Windows but return a 404 on the hosting server.
    if (fs.realpathSync.native(file) !== file) {
      throw new Error(`Check the filename case or symlink for ${asset}`);
    }
    files[asset] = fs.readFileSync(file);
  }
  return zipSync(files, { os: 3, attrs: 0o100644 << 16 });
}

if (require.main === module) {
  createArchive().then(archive => {
    const output = path.join(root, 'dist', 'hostafrica.zip');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, archive);
    console.log(`Built ${output} (${(archive.length / 1024 / 1024).toFixed(2)} MiB).`);
  }).catch(err => {
    console.error('HOSTAFRICA build failed:', err);
    process.exitCode = 1;
  });
}

module.exports = { createArchive };
