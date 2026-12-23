const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { unzipSync } = require('fflate');
const { getPageAssets } = require('../scripts/build');
const { createArchive } = require('../scripts/hostafrica');

test('asset collection includes lazy images, responsive candidates and video posters', () => {
  const html = `
    <img data-src="assets/image.jpg" data-preview="assets/thumb.webp"
         data-srcset="assets/small.webp?v=1 480w, assets/image.jpg 960w">
    <button data-video-poster="assets/poster.jpg"></button>
    <script src="assets/app.js?v=123"></script>`;
  assert.deepEqual(getPageAssets(html).sort(), [
    'assets/image.jpg', 'assets/thumb.webp', 'assets/poster.jpg', 'assets/app.js', 'assets/small.webp'
  ].sort());
  assert.throws(() => getPageAssets('<img src="assets/../package.json">'), /Invalid local asset/);
});

test('the HOSTAFRICA ZIP contains the page and only its public files at the document root', async () => {
  const files = unzipSync(await createArchive());
  const html = Buffer.from(files['index.html']).toString();
  assert.match(html, /<!DOCTYPE html>/);
  assert.match(Buffer.from(files['assets/.htaccess']).toString(), /Cache-Control/);
  const publicUrl = 'https://mediamasharikiafrica.digital/';
  assert.ok(html.includes(`<link rel="canonical" href="${publicUrl}"`));
  assert.ok(html.includes(`<meta property="og:url" content="${publicUrl}"`));
  const image = html.match(/property="og:image" content="([^"]+)"/)[1];
  assert.ok(image.startsWith(publicUrl) && files[image.slice(publicUrl.length)]);
  const assets = getPageAssets(html, publicUrl);
  assert.deepEqual(Object.keys(files).sort(), ['index.html', 'assets/.htaccess', ...assets].sort());
  for (const asset of assets) {
    assert.deepEqual(Buffer.from(files[asset]), fs.readFileSync(path.join(__dirname, '..', asset)));
  }
});
