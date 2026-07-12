/**
 * Preoptimización de imágenes para export estático (T014).
 *
 * Genera versiones WebP y AVIF junto a cada imagen raster autoalojada en
 * `public/assets`. Los componentes las sirven vía <picture> con el original
 * (PNG/JPG) como fallback (ver components/ui/Picture.tsx). Compatible con
 * `output: 'export'` porque corre en build (script `prebuild`), no en runtime.
 *
 * - Convierte .png/.jpg/.jpeg → .webp + .avif (mismo nombre base).
 * - Ignora .svg, vídeo (.mp4/.webm) y ficheros ya generados.
 * - Salta la conversión si el derivado está al día (mtime), para builds rápidos.
 */
import { readdir, stat, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

// Carpetas con imágenes raster a optimizar.
const DIRS = [path.join(ROOT, 'public', 'assets', 'img')];
// Ficheros sueltos adicionales (p. ej. el póster del vídeo hero).
const EXTRA_FILES = [path.join(ROOT, 'public', 'assets', 'video', 'hero-poster.jpg')];

const RASTER = new Set(['.png', '.jpg', '.jpeg']);

/** ¿El derivado `out` existe y es más nuevo que la fuente `src`? */
async function upToDate(src, out) {
  if (!existsSync(out)) return false;
  const [s, o] = await Promise.all([stat(src), stat(out)]);
  return o.mtimeMs >= s.mtimeMs;
}

async function convert(file) {
  const ext = path.extname(file).toLowerCase();
  if (!RASTER.has(ext)) return { skipped: true };
  const base = file.slice(0, -ext.length);
  const webp = `${base}.webp`;
  const avif = `${base}.avif`;

  const jobs = [];
  if (!(await upToDate(file, webp))) {
    jobs.push(
      sharp(file)
        .webp({ quality: 80 })
        .toFile(webp)
        .then(() => 'webp')
    );
  }
  if (!(await upToDate(file, avif))) {
    jobs.push(
      sharp(file)
        .avif({ quality: 55 })
        .toFile(avif)
        .then(() => 'avif')
    );
  }
  const done = await Promise.all(jobs);
  return { done };
}

async function collectFiles() {
  const files = [];
  for (const dir of DIRS) {
    if (!existsSync(dir)) continue;
    for (const name of await readdir(dir)) {
      files.push(path.join(dir, name));
    }
  }
  for (const f of EXTRA_FILES) {
    if (existsSync(f)) files.push(f);
  }
  return files;
}

async function main() {
  const files = await collectFiles();
  let converted = 0;
  for (const file of files) {
    const { done } = await convert(file);
    if (done && done.length) {
      converted += done.length;
      console.log(`  ${path.relative(ROOT, file)} → ${done.join(', ')}`);
    }
  }
  console.log(`optimize-images: ${converted} derivados generados (${files.length} fuentes).`);
}

main().catch((err) => {
  console.error('optimize-images falló:', err);
  process.exit(1);
});
