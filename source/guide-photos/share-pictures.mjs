// Makes the picture people see when a guide's link is posted (1200 x 630), from the cover photos in website/assets/guides.
//   node source/guide-photos/share-pictures.mjs <a folder outside the project with sharp installed>
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const sharp = createRequire(path.join(path.resolve(process.argv[2]), "x.js"))("sharp");
const dir = fileURLToPath(new URL("../../website/assets/guides/", import.meta.url));

// how far down the cover the crop sits: 0 keeps the top, 1 keeps the bottom
const covers = {
  "not-on-google-maps": 0.6,
  "google-business-profile-video-verification": 1,
  "google-business-profile-suspended": 0.4,
  "remove-google-review": 0.5,
  "google-reviews-not-showing": 0.55,
  "rank-in-chatgpt": 0.5,
  "seo-cost-small-business": 0.45,
  "how-to-choose-an-seo-company": 0.45,
  "how-long-does-seo-take": 0.5,
};
for (const [name, down] of Object.entries(covers)) {
  const cover = sharp(path.join(dir, `${name}-1400.webp`)), { width, height } = await cover.metadata();
  const tall = Math.round((width * 630) / 1200);
  const { size } = await cover.extract({ left: 0, top: Math.round((height - tall) * down), width, height: tall }).resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(dir, `${name}-share.jpg`));
  console.log(name, Math.round(size / 1024) + " KB");
}
