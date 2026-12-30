// Turns the photo into the pictures on ppf-marketing.html. See README.md in this folder.
//   node source/ppf-photo/make-pictures.mjs <photo.jpg> <folder that has sharp in node_modules>
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { panels, never, hollows, partialEdge, gaps, car, path } from "./outlines.mjs";
const [photo, tools] = process.argv.slice(2);
const sharp = createRequire(join(resolve(tools), "x.js"))("sharp");
const OUT = fileURLToPath(new URL("../../website/assets/car/", import.meta.url));

const K = 4128 / 1920, X0 = 150, Y0 = 102, FW = 1660, FH = 933.75, Z = 2;         // the part of the photo we keep, worked on at twice its page size
const W = FW * Z, H = Math.round(FH * Z), N = W * H, PAGE = [233, 235, 237];
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, LIN = Float32Array.from({ length: 256 }, (_, i) => lin(i));
const srgb = v => v <= 0 ? 0 : v >= 1 ? 255 : 255 * (v <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055);
const step = (a, b, x) => { x = (x - a) / (b - a); return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;

const px = await sharp(photo).extract({ left: Math.round(X0 * K), top: Math.round(Y0 * K + 330), width: Math.round(FW * K), height: Math.round(FH * K) }).resize(W, H, { fit: "fill" }).removeAlpha().raw().toBuffer();
const draw = async (inner, blur = 0) => {
  let s = sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${X0} ${Y0} ${FW} ${FH}"><rect x="${X0}" y="${Y0}" width="${FW}" height="${FH}" fill="#000"/>${inner}</svg>`)).removeAlpha().toColourspace("b-w");
  if (blur) s = s.blur(blur);
  const { data, info } = await s.raw().toBuffer({ resolveWithObject: true }), f = new Float32Array(N);
  for (let i = 0; i < N; i++) f[i] = data[i * info.channels] / 255;
  return f;
};
const fill = (p, c = "#fff", grow = 0) => `<path d="${path(p)}" fill="${c}"${grow ? ` stroke="${c}" stroke-width="${grow}"` : ""}/>`;
const blurF = (src, r, times = 3) => {      // a box blur, run a few times so it looks round
  let a = src, b = new Float32Array(N);
  for (let t = 0; t < times; t++) {
    b = new Float32Array(N);
    for (let y = 0; y < H; y++) { let s = 0, o = y * W; for (let x = -r; x <= r; x++) s += a[o + Math.min(W - 1, Math.max(0, x))]; for (let x = 0; x < W; x++) { b[o + x] = s / (2 * r + 1); s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    const c = new Float32Array(N), s = new Float64Array(W);
    for (let y = -r; y <= r; y++) { const o = Math.min(H - 1, Math.max(0, y)) * W; for (let x = 0; x < W; x++) s[x] += b[o + x]; }
    for (let y = 0; y < H; y++) { const o = y * W, p = Math.min(H - 1, y + r + 1) * W, q = Math.max(0, y - r) * W; for (let x = 0; x < W; x++) { c[o + x] = s[x] / (2 * r + 1); s[x] += b[p + x] - b[q + x]; } }
    a = c;
  }
  return a;
};
const extreme = (src, r, max) => {          // the brightest (or darkest) value nearby
  const pick = max ? Math.max : Math.min, b = new Float32Array(N), c = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0, o = y * W; x < W; x++) { let v = src[o + x]; for (let k = Math.max(0, x - r); k <= Math.min(W - 1, x + r); k++) v = pick(v, src[o + k]); b[o + x] = v; }
  for (let y = 0; y < H; y++) { const lo = Math.max(0, y - r), hi = Math.min(H - 1, y + r); for (let x = 0; x < W; x++) { let v = b[y * W + x]; for (let k = lo; k <= hi; k++) v = pick(v, b[k * W + x]); c[y * W + x] = v; } }
  return c;
};

// ---- 1. badges, tyre lettering, a price sticker and a reflected tag come off: filled from the paint around them ----
const patches = [
  [[336, 572], [334, 562], [354, 548], [368, 543], [380, 548], [380, 556], [364, 568], [344, 575]],                     // hood
  [[304, 709], [318, 709], [319, 724], [306, 724]],                                                                    // reflected tag in the bumper
  [[1204, 266], [1220, 244], [1250, 248], [1236, 273]],                                                                // sticker in the windscreen
  [[971, 762], [970, 747], [982, 737], [999, 733], [999, 756], [992, 764]],                                            // front wheel cap
  [[1679, 549], [1684, 537], [1692, 540], [1693, 552], [1687, 563], [1680, 560]],                                      // back wheel cap
  [[913, 748], [914, 720], [925, 720], [921, 748]], [[908, 786], [910, 759], [919, 757], [918, 784]],                  // brake
  [[905, 638], [922, 614], [945, 596], [968, 583], [993, 576], [997, 584], [974, 594], [950, 607], [930, 624], [914, 645]], // tyre
  [[1022, 577], [1066, 594], [1064, 602], [1022, 588]], [[1698, 440], [1722, 438], [1724, 450], [1698, 452]],
  [[893, 896], [901, 890], [936, 916], [928, 926], [905, 914]],
];
const hole = await draw(patches.map(p => `<polygon points="${p.join(" ")}" fill="#fff"/>`).join(""));
for (const p of patches) {
  const xs = p.map(q => (q[0] - X0) * Z), ys = p.map(q => (q[1] - Y0) * Z), x0 = Math.floor(Math.min(...xs)) - 3, x1 = Math.ceil(Math.max(...xs)) + 3, y0 = Math.floor(Math.min(...ys)) - 3, y1 = Math.ceil(Math.max(...ys)) + 3, w = x1 - x0, h = y1 - y0;
  for (let c = 0; c < 3; c++) {
    const v = new Float32Array(w * h), free = []; let sum = 0, n = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = (y + y0) * W + x + x0, i = y * w + x; v[i] = px[o * 3 + c]; if (hole[o] > .02 && x && y && x < w - 1 && y < h - 1) free.push(i); else { sum += v[i]; n++; } }
    for (const i of free) v[i] = sum / n;
    for (let t = 0; t < 1200; t++) for (const i of free) v[i] += 1.85 * ((v[i - 1] + v[i + 1] + v[i - w] + v[i + w]) / 4 - v[i]);
    for (const i of free) { const o = (Math.floor(i / w) + y0) * W + i % w + x0; px[o * 3 + c] = Math.max(0, Math.min(255, v[i] + Math.sin(i * 12.9898) * 1.3)); }
  }
}

// the script on the door sits where a reflection ends, so that spot is copied from a little further along the same door
const script = await draw(fill([[1199, 511], [1260, 505], [1262, 527], [1220, 537], [1199, 537]]), 3), was = Buffer.from(px);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, k = script[i]; if (k > .004) { const o = (y - 9 * Z) * W + x + 66 * Z; for (let c = 0; c < 3; c++) px[i * 3 + c] = mix(was[i * 3 + c], was[o * 3 + c], k); } }

// ---- 2. calm the red brakes down to dark grey, and even out the blue in the shadows ----
const rgb = [0, 1, 2].map(() => new Float32Array(N)), L = new Float32Array(N);
for (let i = 0; i < N; i++) {
  let r = LIN[px[i * 3]], g = LIN[px[i * 3 + 1]], b = LIN[px[i * 3 + 2]];
  const x = X0 + (i % W) / Z, y = Y0 + Math.floor(i / W) / Z, red = r - Math.max(g, b), wheel = x > 860 && x < 1000 && y > 625 && y < 850 || x > 1650 && x < 1730 && y > 470 && y < 600;
  if (wheel && red > .004) { const k = step(.004, .02, red), v = Math.max(g, b) + red * .12; r = mix(r, v, k); g = mix(g, v, k); b = mix(b, v * 1.03, k); }
  L[i] = .2126 * r + .7152 * g + .0722 * b; const s = .55;                        // paint keeps about half its blue
  rgb[0][i] = mix(L[i], r, s); rgb[1][i] = mix(L[i], g, s); rgb[2][i] = mix(L[i], b, s);
  if (y > 565 && y < 620 && x > 830 && x < 940) { const k = step(.004, .03, r - b); rgb[0][i] = r; rgb[1][i] = mix(g, g * .62, k); rgb[2][i] = mix(b, b * .3, k); }   // the side marker stays amber
}

// ---- 3. the wall becomes the page, the floor keeps its tiles but goes quiet ----
const carM = await draw(fill(car)), pageLin = PAGE.map(lin), pl = pageLin[1];
// the tiles are kept at about a quarter of their contrast, and at full strength in the shadow right under the car
const under = await draw(fill([[236, 800], [300, 868], [400, 924], [540, 956], [700, 958], [830, 950], [930, 950], [1010, 934], [1070, 880], [1120, 818], [1300, 752], [1560, 660], [1665, 676], [1720, 645], [1752, 575], [1700, 500], [900, 560], [400, 700]].map(q => [...q, false])), 24);
const notCar = Float32Array.from(carM, v => 1 - v), softN = blurF(notCar, 7), softL = blurF(Float32Array.from(L, (v, i) => v * notCar[i]), 7);
const bare = [0, 1, 2].map(() => new Float32Array(N)), seen = new Float32Array(N), carEdge = await draw(fill(car, "#fff", 3), 1);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = y * W + x, fx = X0 + x / Z, fy = Y0 + y / Z, m = carM[i];
  const horizon = fx < 900 ? 529 + (270 - fx) * .24 : 499 + (fx - 1770) * .12;
  const near = step(horizon + 14, horizon + 260, fy), u = under[i], lit = Math.min(1.08, L[i] / .5);
  const sides = step(X0, X0 + 210, fx) * step(X0 + FW, X0 + FW - 190, fx) * step(Y0 + FH, Y0 + FH - 170, fy);
  const deep = Math.min(1, Math.max(0, softL[i]) / Math.max(softN[i], .03) / .42);
  const floor = mix(1, lit, near * .24) * mix(1, deep, u * step(horizon + 4, horizon + 40, fy) * .97);
  for (let c = 0; c < 3; c++) bare[c][i] = mix(Math.min(1, (fy < horizon + 4 ? 1 : floor) * pageLin[c]), rgb[c][i], m);
  // the floor turns see-through toward every side and there is nothing above it, so no edge of the photo can show
  seen[i] = Math.max(carEdge[i], sides * step(horizon + 4, horizon + 70, fy));
}

// ---- 4. film: tangerine that keeps every reflection in the photo ----
const all = Object.values(panels), full = await draw(all.map(p => fill(p, "#fff", .6)).join("") + never.map(p => fill(p, "#000", .8)).join(""));
const front = await draw([panels.hood, panels.farFender, panels.bumper, panels.fender, panels.mirror, panels.farMirror].map(p => fill(p, "#fff", .6)).join("") + never.map(p => fill(p, "#000", .8)).join(""));
const near = [...partialEdge, [930, 600], [930, 1000], [190, 1000], [190, 380]].map((q, i) => [q[0], q[1], i >= partialEdge.length - 1 || !i]);
const partCut = await draw(fill(near)), mirrors = await draw(fill(panels.mirror, "#fff", .6) + fill(panels.farMirror, "#fff", .6));
const close = extreme(extreme(L, 6, true), 6, false), nearGap = await draw(gaps.map(g => `<path d="${path(g, false)}" fill="none" stroke="#fff" stroke-width="6"/>`).join(""), 1.5);
const hollow = await draw(hollows.map(p => fill(p)).join(""), 2);
const drawnGap = await draw(gaps.slice(4, 6).map(g => `<path d="${path(g, false)}" fill="none" stroke="#fff" stroke-width="1.7"/>`).join(""), .7);
const inside = await draw(all.map(p => fill(p)).join("")), li = new Float32Array(N); for (let i = 0; i < N; i++) li[i] = Math.min(L[i], .4) * inside[i];
const ib = blurF(inside, 45), lb = blurF(li, 45);
const ORANGE = [.93, .142, .002];
const roomy = await draw(all.map(p => fill(p, "#fff", 26)).join(""));                 // past the panels the two pictures are the same, which keeps the file small
const film = [0, 1, 2].map(() => new Float32Array(N)), cover = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const around = Math.max(0, lb[i]) / Math.max(ib[i], .05);
  const dark = Math.max(drawnGap[i] * .85, hollow[i] * step(.03, .008, L[i]), nearGap[i] * step(.02, .06, close[i]) * step(.3, .7, (close[i] - L[i]) / (close[i] + .004)));
  const light = .34 + .95 * Math.sqrt(Math.min(1, around / .42));                 // how much light this part of the car gets
  const gloss = Math.min(1.75, ((L[i] + .035) / (around + .035)) ** .5);           // what the paint mirrors: the wall, the lamps, the floor
  const hot = step(.48, .84, L[i]);
  cover[i] = 1 - dark;
  for (let c = 0; c < 3; c++) {
    const v = ORANGE[c] * light * gloss + Math.max(0, L[i] - .012) * [.36, .33, .27][c];
    film[c][i] = mix(bare[c][i], mix(v, bare[c][i], hot), cover[i] * roomy[i]);
  }
}

// ---- 5. save ----
const pack = (f, m) => { const b = Buffer.alloc(N * 3); for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) b[i * 3 + c] = srgb(m ? mix(bare[c][i], f[c][i], m[i]) : f[c][i]) + .5; return sharp(b, { raw: { width: W, height: H, channels: 3 } }); };
const seenPic = await sharp(Buffer.from(seen.map(v => v * 255 + .5)), { raw: { width: W, height: H, channels: 1 } }).png().toBuffer();
const part = new Float32Array(N), masks = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) { part[i] = Math.max(mirrors[i], front[i] * partCut[i]); masks[i * 3] = part[i] * 255; masks[i * 3 + 1] = front[i] * 255; masks[i * 3 + 2] = full[i] * 255; }
const edge = await draw(`<path d="${path(partialEdge, false)}" fill="none" stroke="#fff" stroke-width="1.5"/>`, .6);     // the cut edge of the film catches the light
const partFilm = film.map(f => Float32Array.from(f, (v, i) => mix(v, .9, edge[i] * front[i] * cover[i] * .5)));
const size = [[1600, ""], [1080, "-1080"]], jobs = [];
for (const [name, f, m] of [["bare", bare], ["film", film], ["partial", partFilm, part], ["front", film, front], ["full", film, full]]) {
  const big = await pack(f, m).png({ compressionLevel: 1 }).toBuffer();
  for (const [w, tail] of size) jobs.push((async () => {                      // color and see-through are kept apart, or a line shows around the car
    const h = Math.round(w * 9 / 16), rgb3 = await sharp(big).resize(w, h).sharpen({ sigma: .5 }).toBuffer(), clear = await sharp(seenPic).resize(w, h).extractChannel(0).toBuffer();
    await sharp(rgb3).joinChannel(clear).webp({ quality: w > 1200 ? 84 : 72, alphaQuality: 90, smartSubsample: true, effort: 5, exact: true }).toFile(`${OUT}${name}${tail}.webp`);
  })());
}
for (const [w, tail] of size) jobs.push(sharp(masks, { raw: { width: W, height: H, channels: 3 } }).resize(w, Math.round(w * 9 / 16)).webp({ lossless: true, effort: 6 }).toFile(`${OUT}masks${tail}.webp`));
await Promise.all(jobs); console.log("saved to", OUT);
