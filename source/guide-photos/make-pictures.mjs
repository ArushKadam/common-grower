// Makes the guides' photos in website/assets/guides from the originals on Unsplash.
//   node source/guide-photos/make-pictures.mjs <a folder outside the project with sharp installed>
// Every photo gets the same color treatment, so they look like one shoot: warm colors lean to the site's tangerine and keep
// their strength, and every other color drops to a cool grey. Nothing is added to or painted into a photo.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const lab = path.resolve(process.argv[2]), sharp = createRequire(path.join(lab, "x.js"))("sharp");
const out = fileURLToPath(new URL("../../website/assets/guides/", import.meta.url));
fs.mkdirSync(out, { recursive: true });

// name: the photo's address, crop [left, top, width, height] as parts of the photo, and optional settings:
// lean = how far warm colors move to tangerine, warm = their strength, light = brightness, soft = areas to blur (a plate or a logo)
const covers = {
  "not-on-google-maps": { photo: "l_bZ5BZKmJo", crop: [0, 0.03, 0.785, 0.9], light: 1.08, soft: [[0.69, 0.685, 0.05, 0.055], [0.695, 0.63, 0.035, 0.055]] },
  "google-business-profile-video-verification": { photo: "DwFvQ_WWx0c", crop: [0.01, 0.245, 0.765, 0.36], soft: [[0.63, 0.44, 0.09, 0.03]] },
  "google-business-profile-suspended": { photo: "3wGP9A9V7ZY", crop: [0, 0.05, 0.86, 0.86], light: 0.86, lean: 0.75 },
  "remove-google-review": { photo: "tQmu2rQUs3E", crop: [0.02, 0.06, 0.96, 0.92], lean: 0.9 },
  "google-reviews-not-showing": { photo: "W6NGECt_yE4", crop: [0.3, 0.27, 0.62, 0.62], light: 0.94, lean: 0.95 },
  "rank-in-chatgpt": { photo: "pb_lF8VWaPU", crop: [0.2, 0.28, 0.66, 0.66], light: 1.6, warm: 1.25, quality: 84 },
  "seo-cost-small-business": { photo: "xkArbdUcUeE", crop: [0, 0.02, 0.97, 0.96], lean: 0.85 },
  "how-to-choose-an-seo-company": { photo: "9h8Nhj8fy_E", crop: [0.05, 0.2, 0.92, 0.5] },
  "how-long-does-seo-take": { photo: "8Az4VGvI_rY", crop: [0.04, 0.25, 0.94, 0.44], light: 1.04 },
};
const frames = {
  "film-sign": { photo: "rNg1TyoCWsA", crop: [0.02, 0.22, 0.96, 0.72] },
  "film-van": { photo: "e3X_0xDUE8E", crop: [0.27, 0.5, 0.52, 0.45], soft: [[0.612, 0.615, 0.082, 0.1]] },
  "film-tools": { photo: "3CKZS3-o3XU", crop: [0.55, 0.27, 0.32, 0.36] },
  "film-invoice": { photo: "DOkJvDeIGSM", crop: [0.0, 0.0, 1, 0.406] },
};

const HUE = 23;
const clamp = (n) => Math.max(0, Math.min(1, n));
function grade(px, { lean = 0.55, warm = 1, light = 1 }) {
  for (let i = 0; i < px.length; i += 3) {
    const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), c = max - min, y = 0.299 * r + 0.587 * g + 0.114 * b;
    let h = 0;
    if (c > 0) h = 60 * (max === r ? ((g - b) / c + 6) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4);
    if (h > 180) h -= 360;
    // 1 for reds, oranges and yellows, falling to 0 on both sides
    const w = clamp((h + 40) / 22) * clamp((78 - h) / 24);
    h += (HUE - h) * lean * w;
    const chroma = c * (0.07 + (warm - 0.07) * w);
    const k = ((h + 360) % 360) / 60, x = chroma * (1 - Math.abs((k % 2) - 1));
    const [R, G, B] = k < 1 ? [chroma, x, 0] : k < 2 ? [x, chroma, 0] : k < 3 ? [0, chroma, x] : k < 4 ? [0, x, chroma] : k < 5 ? [x, 0, chroma] : [chroma, 0, x];
    const m = y - (0.299 * R + 0.587 * G + 0.114 * B), cool = 0.014 * (1 - w);
    px[i] = 255 * clamp((R + m - cool) * light);
    px[i + 1] = 255 * clamp((G + m) * light);
    px[i + 2] = 255 * clamp((B + m + cool) * light);
  }
}

async function original(id) {
  const file = path.join(lab, id + ".jpg");
  if (!fs.existsSync(file)) {
    const answer = await fetch(`https://unsplash.com/photos/${id}/download?force=true&w=2400`);
    if (!answer.ok) throw Error(`${id}: ${answer.status}`);
    fs.writeFileSync(file, Buffer.from(await answer.arrayBuffer()));
  }
  return sharp(await sharp(file).rotate().toBuffer());
}

// soft edges, so a blurred patch does not show its outline
const feather = (b) => Buffer.from(`<svg width="${b.width}" height="${b.height}"><defs><filter id="f"><feGaussianBlur stdDeviation="${b.height / 10}"/></filter></defs><rect x="${b.height / 5}" y="${b.height / 5}" width="${b.width - b.height / 2.5}" height="${b.height * 0.6}" fill="#fff" filter="url(#f)"/></svg>`);

async function make(name, set, widths) {
  const photo = await original(set.photo), { width, height } = await photo.metadata();
  const box = ([l, t, w, h]) => ({ left: Math.round(l * width), top: Math.round(t * height), width: Math.min(width - Math.round(l * width), Math.round(w * width)), height: Math.min(height - Math.round(t * height), Math.round(h * height)) });
  const patches = await Promise.all((set.soft || []).map(async (s) => { const b = box(s); return { input: await photo.clone().extract(b).blur(b.height / 5).composite([{ input: feather(b), blend: "dest-in" }]).png().toBuffer(), left: b.left, top: b.top }; }));
  const whole = await photo.clone().composite(patches).toBuffer();
  const { data, info } = await sharp(whole).extract(box(set.crop)).resize({ width: widths[0], withoutEnlargement: true }).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  grade(data, set);
  const sizes = [];
  for (const w of widths) {
    const file = `${name}-${w}.webp`;
    const { size, height: h } = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).resize({ width: w }).webp({ quality: set.quality || 74, effort: 6 }).toFile(path.join(out, file));
    sizes.push(`${w}x${h} ${Math.round(size / 1024)} KB`);
  }
  console.log(name, sizes.join(", "));
}
await Promise.all([...Object.entries(covers).map(([n, s]) => make(n, s, [1400, 720])), ...Object.entries(frames).map(([n, s]) => make(n, s, [480]))]);
