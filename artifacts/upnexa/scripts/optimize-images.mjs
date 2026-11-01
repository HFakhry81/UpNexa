/**
 * Build-time image optimizer for the UpNexa marketing site.
 * Generates WebP (+ AVIF when possible) variants and resized widths
 * next to the source files under public/.
 *
 * Usage: node artifacts/upnexa/scripts/optimize-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '..', 'public');

/** @type {{ rel: string; widths: number[]; quality?: number; keepOriginal?: boolean }[]} */
const JOBS = [
  { rel: 'assets/icons/UpNexa_Symbol.jpg', widths: [36, 72, 128, 256], quality: 82 },
  { rel: 'assets/icons/UpNexa_Full_Logo.jpg', widths: [160, 320, 480], quality: 82 },
  { rel: 'assets/icons/Fanni_Clean_Icon.png', widths: [40, 64, 128, 256], quality: 85 },
  { rel: 'assets/icons/Spendy_Clean_Icon.png', widths: [40, 64, 128, 256], quality: 85 },
  { rel: 'assets/icons/Mawsed_Clean_Icon.png', widths: [40, 64, 128, 256], quality: 85 },
  { rel: 'assets/icons/Mawsed_Small_Icon.png', widths: [40, 80], quality: 85 },
  { rel: 'assets/services/infrastructure.jpg', widths: [480, 768, 1200], quality: 78 },
  { rel: 'assets/services/cybersecurity.jpg', widths: [480, 768, 1200], quality: 78 },
  { rel: 'assets/services/digital-transformation.jpg', widths: [480, 768, 1200], quality: 78 },
  { rel: 'assets/services/smart-cities.jpg', widths: [480, 768, 1200], quality: 78 },
  { rel: 'assets/services/training.jpg', widths: [480, 768, 1200], quality: 78 },
  // assets/images/image.png is a truncated/corrupt PNG in repo — skipped
];

const SCREENSHOT_GLOBS = [
  { dir: 'fanni_screenshots', widths: [360, 540, 720], quality: 72 },
  { dir: 'mawsed_screenshots', widths: [480, 768, 1080], quality: 72 },
];

function outPath(srcAbs, width, ext) {
  const parsed = path.parse(srcAbs);
  return path.join(parsed.dir, `${parsed.name}-${width}w.${ext}`);
}

async function writeVariant(pipeline, dest, ext, quality) {
  if (ext === 'webp') {
    await pipeline.webp({ quality, effort: 5 }).toFile(dest);
  } else if (ext === 'avif') {
    await pipeline.avif({ quality: Math.max(quality - 8, 40), effort: 4 }).toFile(dest);
  }
}

async function optimizeOne(srcRel, widths, quality) {
  const srcAbs = path.join(publicDir, srcRel);
  if (!fs.existsSync(srcAbs)) {
    console.warn(`skip missing: ${srcRel}`);
    return;
  }
  const meta = await sharp(srcAbs).metadata();
  const maxW = meta.width ?? Math.max(...widths);
  for (const width of widths) {
    const targetW = Math.min(width, maxW);
    for (const ext of ['webp', 'avif']) {
      const dest = outPath(srcAbs, targetW, ext);
      // Avoid regenerating identical smaller clamp duplicates with wrong name
      const named = outPath(srcAbs, width, ext);
      if (fs.existsSync(named) && fs.statSync(named).mtimeMs >= fs.statSync(srcAbs).mtimeMs) {
        continue;
      }
      const pipeline = sharp(srcAbs).rotate().resize({
        width: targetW,
        withoutEnlargement: true,
        fit: 'inside',
      });
      await writeVariant(pipeline, named, ext, quality);
      const kb = (fs.statSync(named).size / 1024).toFixed(1);
      console.log(`  ${path.relative(publicDir, named)} (${kb} KiB)`);
    }
  }
  // Also emit a full-size webp fallback at source dimensions (capped)
  const fullWebp = path.join(path.dirname(srcAbs), `${path.parse(srcAbs).name}.webp`);
  if (!fs.existsSync(fullWebp) || fs.statSync(fullWebp).mtimeMs < fs.statSync(srcAbs).mtimeMs) {
    const cap = Math.min(maxW, 1600);
    await sharp(srcAbs)
      .rotate()
      .resize({ width: cap, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toFile(fullWebp);
    console.log(`  ${path.relative(publicDir, fullWebp)} (${(fs.statSync(fullWebp).size / 1024).toFixed(1)} KiB)`);
  }
}

async function optimizeScreenshots() {
  for (const { dir, widths, quality } of SCREENSHOT_GLOBS) {
    const abs = path.join(publicDir, dir);
    if (!fs.existsSync(abs)) {
      console.warn(`skip missing dir: ${dir}`);
      continue;
    }
    const files = fs.readdirSync(abs).filter((f) => /\.(png|jpe?g)$/i.test(f));
    for (const file of files) {
      console.log(`screenshot ${dir}/${file}`);
      await optimizeOne(path.join(dir, file), widths, quality);
    }
  }
}

async function main() {
  console.log('Optimizing marketing images…');
  for (const job of JOBS) {
    console.log(job.rel);
    await optimizeOne(job.rel, job.widths, job.quality ?? 80);
  }
  await optimizeScreenshots();
  console.log('Done.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
