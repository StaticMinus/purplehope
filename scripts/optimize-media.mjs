// Builds web-ready copies of the field photographs.
// Source: public/Images/** (the originals, kept at the same URLs as the live site)
//         public/img/*.webp (photos from the previous build)
// Output: public/media/**/<name>.webp (max 1600px) and <name>-sm.webp (720px)
// The Lagos chapter photos carry a phone-camera caption strip along the
// bottom; it is cropped off here so no page has to hide it.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "public");
const out = path.join(root, "media");
const jobs = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(jpe?g|webp)$/i.test(e.name)) jobs.push(p);
  }
};
walk(path.join(root, "Images"));
walk(path.resolve(root, "..", "media-src", "img"));

const manifest = {};
for (const src of jobs) {
  const rel = path.relative(root, src).replace(/\\/g, "/").replace(/^..\/media-src\//, "");
  const key = rel.replace(/^(Images|img)\//, "").replace(/\.(jpe?g|webp)$/i, "").toLowerCase();
  const dest = path.join(out, key);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let img = sharp(src).rotate();
  const meta = await img.metadata();
  let { width, height } = meta;
  if (/3-lagos-chapter-/.test(rel)) {
    const h = Math.round(height * 0.86);
    img = img.extract({ left: 0, top: 0, width, height: h });
    height = h;
  }
  const buf = await img.toBuffer();
  const big = Math.min(width, 1600);
  await sharp(buf).resize({ width: big }).webp({ quality: 76, effort: 5 }).toFile(dest + ".webp");
  await sharp(buf).resize({ width: Math.min(width, 720) }).webp({ quality: 72, effort: 5 }).toFile(dest + "-sm.webp");
  manifest[key] = { w: big, h: Math.round((height * big) / width), src: "/" + rel };
}
fs.writeFileSync(path.resolve(import.meta.dirname, "..", "src", "content", "media-manifest.json"), JSON.stringify(manifest, null, 1));
console.log(`optimised ${jobs.length} photos`);

// Video posters: one frame four seconds in (needs ffmpeg on PATH).
import { execFileSync } from "node:child_process";
import os from "node:os";
const vids = [];
const walkV = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkV(p);
    else if (/\.mp4$/i.test(e.name)) vids.push(p);
  }
};
walkV(path.join(root, "Images"));
fs.mkdirSync(path.join(out, "video"), { recursive: true });
for (const v of vids) {
  const name = path.basename(v, ".mp4");
  const tmp = path.join(os.tmpdir(), `${name}-poster.png`);
  try {
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", "4", "-i", v, "-frames:v", "1", tmp]);
    await sharp(tmp).webp({ quality: 74 }).toFile(path.join(out, "video", `${name}.webp`));
  } catch {
    console.warn(`poster skipped for ${name} (ffmpeg unavailable)`);
  }
}
console.log(`posters for ${vids.length} videos`);
