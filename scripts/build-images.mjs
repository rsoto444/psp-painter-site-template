#!/usr/bin/env node
// Turns every photo in /images into small, correctly sized WebP files in
// public/img/, and writes lib/images.generated.json with their sizes.
// Runs automatically before `npm run dev` and `npm run build`.
// Drop a .jpg/.jpeg/.png/.webp into /images, reference its file name in
// site.config.ts, and this does the rest.
import { mkdirSync, readdirSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "images");
const OUT = join(ROOT, "public", "img");
const MANIFEST = join(ROOT, "lib", "images.generated.json");
const WIDTHS = [480, 800, 1200, 1600];

mkdirSync(OUT, { recursive: true });
const files = existsSync(SRC) ? readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];
const manifest = {};

for (const file of files) {
  const input = join(SRC, file);
  const { name } = parse(file);
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w <= meta.width);
  if (!widths.length) widths.push(meta.width);
  const variants = [];
  for (const w of widths) {
    const outName = `${name}-${w}.webp`;
    const outPath = join(OUT, outName);
    if (!existsSync(outPath) || statSync(outPath).mtimeMs < statSync(input).mtimeMs) {
      await sharp(input).resize({ width: w }).webp({ quality: 72 }).toFile(outPath);
    }
    variants.push({ width: w, src: `/img/${outName}` });
  }
  manifest[file] = { width: meta.width, height: meta.height, variants };
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`images: ${files.length} source photo(s) ready in public/img/`);
