// One-off regeneration after a source screenshot changes. Keep the original
// evidence for case pages. The static host does not run an image optimizer.
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const media = new URL('../public/media/', import.meta.url);
const destination = new URL('previews/', media);
await mkdir(destination, { recursive: true });
const assets = [
  ['carl-shi-cs-logo.webp', 'cs', 224, 94],
  ['build-hope-content-operations/hero-operating-model.webp', 'build-hope', 864, 86],
  ['dog-behavior-camera/case-study/detection-moving-frame.png', 'dog-camera', 864, 84],
  ['luggage-helper/app-showcase-flow.png', 'luggage', 960, 87],
  ['music-pulse/device-front.png', 'music-pulse', 330, 88],
  ['denture-preview/original-cover.webp', 'denture-small', 400, 85],
  ['build-hope-content-operations/hero-operating-model.webp', 'build-hope-small', 400, 82],
  ['dog-behavior-camera/case-study/detection-moving-frame.png', 'dog-camera-small', 400, 82],
  ['luggage-helper/app-showcase-flow.png', 'luggage-small', 512, 85],
];

for (const [source, name, width, quality] of assets) {
  const result = await sharp(fileURLToPath(new URL(source, media)))
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(fileURLToPath(new URL(name + '.webp', destination)));
  console.log(name, result.width, result.height, result.size);
}
