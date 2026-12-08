// Generates PNG PWA icons from scripts/icon-source.svg into public/.
// Run: npm run gen-icons  (requires the `sharp` devDependency)
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const svg = await readFile(join(here, 'icon-source.svg'));

const targets = [
  ['public/pwa-192.png', 192],
  ['public/pwa-512.png', 512],
  ['public/maskable-512.png', 512],
  ['public/apple-touch-icon.png', 180],
];

for (const [out, size] of targets) {
  await sharp(svg, { density: 384 }).resize(size, size).png().toFile(join(root, out));
  console.log('wrote', out, `${size}x${size}`);
}
console.log('icons done');
