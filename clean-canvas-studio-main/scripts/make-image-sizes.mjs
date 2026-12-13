/**
 * Smaller copies of every photo, in public/r/<width>/..., plus the list <Img> reads (src/data/image-sizes.json).
 * Run `npm run images` after adding or replacing a picture in public/. Needs cwebp (`brew install webp`).
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PUBLIC = path.resolve(import.meta.dirname, "../public");
const OUT = path.join(PUBLIC, "r");
const LIST = path.resolve(import.meta.dirname, "../src/data/image-sizes.json");
const WIDTHS = [160, 320, 640, 1080];
const SKIP = /^\/(r|brand|cv|fonts|press\/logos)\/|^\/(kien-|og-|icon-|favicon|apple-)/;

const files = fs
  .readdirSync(PUBLIC, { recursive: true })
  .map((f) => `/${f}`)
  .filter((f) => /\.(webp|png|jpe?g)$/.test(f) && !SKIP.test(f))
  .sort();

/** Width from a WebP header: extended, lossless or plain. */
const widthOf = (file) => {
  const b = fs.readFileSync(file);
  const kind = b.toString("latin1", 12, 16);
  if (kind === "VP8X") return 1 + b.readUIntLE(24, 3);
  if (kind === "VP8L") return 1 + (b.readUInt32LE(21) & 0x3fff);
  return b.readUInt16LE(26) & 0x3fff;
};
const tmp = fs.mkdtempSync(path.join(fs.realpathSync("/tmp"), "img-"));
const list = {};
fs.rmSync(OUT, { recursive: true, force: true });

for (const f of files) {
  const src = path.join(PUBLIC, f);
  let probe = src;
  if (!f.endsWith(".webp")) {
    probe = path.join(tmp, "probe.webp");
    execFileSync("cwebp", ["-quiet", src, "-o", probe]);
  }
  const full = widthOf(probe);
  if (!full) throw new Error(`No width: ${f}`);
  const kept = [];
  for (const w of WIDTHS) {
    // a 160px copy only helps small marks; larger copies must be clearly smaller than the original
    if (w > full * 0.85 || (w === 160 && full > 700)) continue;
    const out = path.join(OUT, String(w), f.replace(/\.\w+$/, ".webp"));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    execFileSync("cwebp", ["-quiet", "-q", "80", "-m", "6", "-resize", String(w), "0", src, "-o", out]);
    if (fs.statSync(out).size >= fs.statSync(src).size) fs.rmSync(out);
    else kept.push(w);
  }
  if (kept.length) list[f] = [...kept, full];
}
fs.rmSync(tmp, { recursive: true });
fs.writeFileSync(LIST, `${JSON.stringify(list)}\n`);
console.log(`${Object.keys(list).length} of ${files.length} pictures have smaller copies`);
