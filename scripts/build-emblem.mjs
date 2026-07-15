/**
 * Regenerates public/emblem.png (the nav mark) from the source logo art.
 *
 * public/logo.png is the full lockup: the phoenix-and-gear emblem above an
 * "ENGINEERS CLUB" wordmark. The page draws that wordmark as live text, so we
 * cut the emblem out on its own — at nav size the baked-in wordmark would be
 * an illegible smudge.
 *
 * Unlike the .jpeg mockup, logo.png carries a real alpha channel, so the crop
 * bounds are measured from the alpha itself rather than guessed from colour:
 * scan for opaque pixels, find the horizontal gap between emblem and wordmark,
 * and take everything above it. That keeps this correct if the art is redrawn.
 *
 * Usage: node scripts/build-emblem.mjs
 *
 * Note: sharp isn't a declared dependency — this resolves it through Next's own
 * optional install. If that ever stops working, `npm i -D sharp` first. This is
 * a one-off asset step, not part of the app build.
 */
import sharp from "sharp";

const SRC = "public/logo.png";
const OUT = "public/emblem.png";
const ALPHA_FLOOR = 40; // treat anything fainter than this as background
const OUT_SIZE = 512;

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

const alphaAt = (x, y) => data[(y * W + x) * 4 + 3];

// Count opaque pixels per row, then find the first empty row below the emblem.
// That gap is what separates the emblem from the wordmark underneath it.
const rowCounts = [];
for (let y = 0; y < H; y++) {
  let n = 0;
  for (let x = 0; x < W; x++) if (alphaAt(x, y) > ALPHA_FLOOR) n++;
  rowCounts.push(n);
}

const firstInk = rowCounts.findIndex((n) => n > 0);
let gapY = H;
for (let y = firstInk; y < H; y++) {
  if (rowCounts[y] === 0) {
    gapY = y;
    break;
  }
}

// Bounding box of the emblem: opaque pixels above the gap.
let minX = W,
  maxX = 0,
  minY = H,
  maxY = 0;
for (let y = 0; y < gapY; y++) {
  for (let x = 0; x < W; x++) {
    if (alphaAt(x, y) > ALPHA_FLOOR) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

const w = maxX - minX;
const h = maxY - minY;
const side = Math.round(Math.max(w, h) * 1.08); // small breathing room

const cropped = await sharp(SRC)
  .extract({ left: minX, top: minY, width: w, height: h })
  .png()
  .toBuffer();

// Centre on a transparent square so the nav can scale it without distortion.
const squared = await sharp({
  create: {
    width: side,
    height: side,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([
    {
      input: cropped,
      top: Math.round((side - h) / 2),
      left: Math.round((side - w) / 2),
    },
  ])
  .png()
  .toBuffer();

await sharp(squared)
  .resize(OUT_SIZE, OUT_SIZE)
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(
  `wrote ${OUT} — emblem ${w}x${h} from (${minX},${minY}), wordmark gap at y=${gapY}`,
);
