import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const srcDir = 'public/images/office';
const outDir = 'public/images/office';
const names = {
  '0.jpg': 'office-exterior',
  '1.jpg': 'office-consultation',
  '2.jpg': 'office-library',
  '3.jpg': 'ca-india-mark',
  '4.jpg': 'office-signboard',
  '5.jpg': 'office-building',
  '6.jpg': 'office-entrance',
  '7.jpg': 'office-workspace',
  '8.jpg': 'office-interior',
  '9.jpg': 'office-nameplate',
};

await mkdir(outDir, { recursive: true });

for (const [file, name] of Object.entries(names)) {
  const input = path.join(srcDir, file);
  for (const width of [800, 1600]) {
    const out = path.join(outDir, `${name}-${width}.webp`);
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width === 800 ? 78 : 82, effort: 5 })
      .toFile(out);
    console.log(out);
  }
}

await sharp('public/images/ca-india-logo.png')
  .resize(600, 600, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .png({ compressionLevel: 9 })
  .toFile('public/images/ca-india-mark.png');

for (const size of [32, 48, 180, 192, 512]) {
  await sharp('public/images/ca-india-logo.png')
    .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(`public/favicon-${size}.png`);
}

// Social preview: office photo with a navy brand panel on the left.
const photo = await sharp('public/images/office/office-consultation-1600.webp')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .toBuffer();

const overlaySvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0d2c46" stop-opacity="1"/>
      <stop offset="0.46" stop-color="#0d2c46" stop-opacity="0.96"/>
      <stop offset="0.72" stop-color="#0d2c46" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#0d2c46" stop-opacity="0.12"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <text x="76" y="126" fill="#c6a45c" font-family="Arial, sans-serif" font-size="21" letter-spacing="4">CHARTERED ACCOUNTANTS</text>
  <text x="76" y="232" fill="#ffffff" font-family="Georgia, serif" font-size="60">Sushant Sharma &amp; Co.</text>
  <text x="76" y="292" fill="#c8d8e5" font-family="Arial, sans-serif" font-size="25">Professional financial solutions, built on trust.</text>
  <text x="76" y="482" fill="#c8d8e5" font-family="Arial, sans-serif" font-size="20">Mukerian, Punjab 144211</text>
  <text x="76" y="526" fill="#c8d8e5" font-family="Arial, sans-serif" font-size="20">+91 98553 16840  ·  casushant24@gmail.com</text>
  <rect x="76" y="570" width="92" height="3" fill="#c6a45c"/>
</svg>`;

const logo = await sharp('public/images/ca-india-logo.png')
  .resize(104, 104, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .toBuffer();

await sharp(photo)
  .composite([
    { input: Buffer.from(overlaySvg), left: 0, top: 0 },
    { input: logo, left: 76, top: 336 },
  ])
  .jpeg({ quality: 88 })
  .toFile('public/images/og-image.jpg');

console.log('done');
