// Makes the service pages' photos in website/assets/services from Unsplash originals.
//   node source/service-photos/make-pictures.mjs <folder-or-node_modules-parent-with-sharp>
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const sharpRoot = path.resolve(process.argv[2] || "C:/Users/asbte/freellmapi");
const sharp = createRequire(path.join(sharpRoot, "package.json"))("sharp");
const cacheDir = path.join(os.tmpdir(), "marcoseo-service-photos");
const out = fileURLToPath(new URL("../../website/assets/services/", import.meta.url));
fs.mkdirSync(cacheDir, { recursive: true });
fs.mkdirSync(out, { recursive: true });

const photos = {
  "local-seo": { id: "rhKC4uvk1LM", lean: 0.7, warm: 1.1, light: 1.03 },
  "aeo-services": { id: "wmkPVpQlZSc", lean: 0.65, warm: 1.05, light: 1.04 },
  "google-business-profile": { id: "sxb8StmTfaw", lean: 0.7, warm: 1.1, light: 1.02 },
  "seo-content-writing": { id: "n9AaeihA9HI", lean: 0.7, warm: 1.1, light: 1.04 },
  "review-management": { id: "MAGhG3x_AII", lean: 0.7, warm: 1.1, light: 1.03 },
  "missed-call-text-back": { id: "_2AlIm-F6pw", lean: 0.75, warm: 1.15, light: 1.02 },
  "seo-dashboard": { id: "hpjSkU2UYSU", lean: 0.7, warm: 1.1, light: 1.03 },
  "booking-scheduling": { id: "ebvCsRypmxM", lean: 0.7, warm: 1.1, light: 1.03 },
  "web-design": { id: "tZc3vjPCk-Q", lean: 0.7, warm: 1.1, light: 1.03 },
  "website-redesign": { id: "Yn8D5B8C-eY", lean: 0.7, warm: 1.1, light: 1.03 },
  "landing-page-design": { id: "c9xwaRnC_ck", lean: 0.7, warm: 1.1, light: 1.03 },
  "shopify-development": { id: "GopRYASfsOc", lean: 0.7, warm: 1.1, light: 1.03 },
  "website-maintenance": { id: "c-lSQecD9oI", lean: 0.7, warm: 1.1, light: 1.02 },
  "website-speed-optimization": { id: "xLs4XSQmxtE", lean: 0.7, warm: 1.1, light: 1.03 },
  "ada-accessibility": { id: "q10VITrVYUM", lean: 0.7, warm: 1.1, light: 1.03 },
  "brand-identity-design": { id: "65jwd7uuznI", lean: 0.7, warm: 1.1, light: 1.02 },
  "print-signage-design": { id: "Tzm3Oyu_6sk", lean: 0.7, warm: 1.1, light: 1.03 },
  "bilingual-marketing": { id: "ag5H7Nqbf9U", lean: 0.7, warm: 1.1, light: 1.03 },
  "saas-app-development": { id: "vpOeXr5wmR4", lean: 0.7, warm: 1.1, light: 1.03 },
};

const HUE = 23;
const clamp = (n) => Math.max(0, Math.min(1, n));
function grade(px, { lean = 0.65, warm = 1.05, light = 1 }) {
  for (let i = 0; i < px.length; i += 3) {
    const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), c = max - min, y = 0.299 * r + 0.587 * g + 0.114 * b;
    let h = 0;
    if (c > 0) h = 60 * (max === r ? ((g - b) / c + 6) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4);
    if (h > 180) h -= 360;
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

async function fetchOriginal(id) {
  const file = path.join(cacheDir, `${id}.jpg`);
  if (!fs.existsSync(file)) {
    const res = await fetch(`https://unsplash.com/photos/${id}/download?force=true&w=2000`);
    if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return sharp(await sharp(file).rotate().toBuffer());
}

for (const [slug, cfg] of Object.entries(photos)) {
  const img = await fetchOriginal(cfg.id);
  const meta = await img.metadata();
  const targetH = Math.round(meta.width * 9 / 16);
  const cropH = Math.min(meta.height, targetH);
  const top = Math.max(0, Math.round((meta.height - cropH) / 2));
  const { data, info } = await img
    .extract({ left: 0, top, width: meta.width, height: cropH })
    .resize({ width: 1200, height: 675, fit: "cover" })
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  grade(data, cfg);
  const outPath = path.join(out, `${slug}.jpg`);
  const res = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);
  console.log(`${slug}.jpg: ${res.width}x${res.height} (${Math.round(res.size / 1024)} KB)`);
}
