const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const output = 'assets/optimized';

// File names change with the source image, so long-lived caches stay safe.
async function preparePhotos(site) {
  fs.mkdirSync(path.join(root, output), { recursive: true });
  const originals = new Map();

  async function variant(image, width, quality) {
    if (!originals.has(image)) {
      const file = path.resolve(root, image);
      if (!file.startsWith(path.join(root, 'assets') + path.sep)) {
        throw new Error(`Expected a local photo under assets/: ${image}`);
      }
      const input = fs.readFileSync(file);
      const hash = createHash('sha256').update(input).digest('hex').slice(0, 12);
      const metadata = await sharp(input).metadata();
      originals.set(image, { input, hash, sourceWidth: metadata.autoOrient.width });
    }
    const { input, hash } = originals.get(image);
    const src = `${output}/${hash}-${width}w-q${quality}.webp`;
    const file = path.join(root, src);
    if (!fs.existsSync(file) || !fs.statSync(file).size) {
      const buffer = await sharp(input).rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality }).toBuffer();
      fs.writeFileSync(file, buffer);
    }
    return src;
  }

  for (const story of site.hero.stories) {
    story.preview = await variant(story.image, 160, 72);
    const mobile = await variant(story.image, 960, 82);
    const { sourceWidth } = originals.get(story.image);
    story.desktop = /\.png$/i.test(story.image)
      ? await variant(story.image, 1920, 88)
      : story.image;
    const fullWidth = story.desktop === story.image ? sourceWidth : Math.min(sourceWidth, 1920);
    story.srcset = fullWidth > 960
      ? mobile + ' 960w, ' + story.desktop + ' ' + fullWidth + 'w'
      : mobile + ' ' + fullWidth + 'w';
  }
  for (const service of site.services) {
    if (service.image) service.photo = await variant(service.image, 960, 82);
  }
}

module.exports = preparePhotos;
