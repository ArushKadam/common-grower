// Turns the photo into the pictures and the bead list on ceramic-coating-marketing.html. See README.md in this folder.
//   node source/coating-photo/make-pictures.mjs <beads photo.jpg> <flat water photo.jpg> <folder that has sharp in node_modules> [folder for check pictures]
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const [photo, flat, tools, check] = process.argv.slice(2);
const sharp = createRequire(join(resolve(tools), "x.js"))("sharp");
const OUT = fileURLToPath(new URL("../../website/assets/coating/", import.meta.url));

const X0 = 300, Y0 = 1000, W = 2300, H = 1725, N = W * H;                        // the part of the 3000 x 4000 photo we keep
const px = await sharp(photo).extract({ left: X0, top: Y0, width: W, height: H }).removeAlpha().raw().toBuffer();
const PHONE = [480, 1380];                                                        // phones get a taller cut: where it starts, how wide it is
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const channel = c => { const f = new Float32Array(N); for (let i = 0; i < N; i++) f[i] = px[i * 3 + c]; return f; };
const RGB = [0, 1, 2].map(channel), grey = new Float32Array(N); for (let i = 0; i < N; i++) grey[i] = .3 * RGB[0][i] + .59 * RGB[1][i] + .11 * RGB[2][i];
const blur = (src, r, times = 3) => {                                            // a box blur, run a few times so it looks round
  let a = src;
  for (let t = 0; t < times; t++) {
    const b = new Float32Array(N), c = new Float32Array(N), n = 2 * r + 1;
    for (let y = 0; y < H; y++) { const o = y * W; let s = 0; for (let x = -r; x <= r; x++) s += a[o + clamp(x, 0, W - 1)]; for (let x = 0; x < W; x++) { b[o + x] = s / n; s += a[o + Math.min(W - 1, x + r + 1)] - a[o + Math.max(0, x - r)]; } }
    const s = new Float64Array(W); for (let y = -r; y <= r; y++) { const o = clamp(y, 0, H - 1) * W; for (let x = 0; x < W; x++) s[x] += b[o + x]; }
    for (let y = 0; y < H; y++) { const o = y * W, p = Math.min(H - 1, y + r + 1) * W, q = Math.max(0, y - r) * W; for (let x = 0; x < W; x++) { c[o + x] = s[x] / n; s[x] += b[p + x] - b[q + x]; } }
    a = c;
  }
  return a;
};
const fillIn = (src, keep, r) => { const m = Float32Array.from(keep), v = new Float32Array(N); for (let i = 0; i < N; i++) v[i] = src[i] * m[i]; const a = blur(v, r), b = blur(m, r); return a.map((x, i) => b[i] > 1e-4 ? x / b[i] : -1); };

// 1. The gap between hood and bumper: find its middle, then follow it
const soft = blur(grey, 3), mid = [];
for (let x = 1150; x < W; x += 6) { const guess = 810 + (2300 - x) * .832; let best = 1e9, at = 0; for (let y = Math.max(5, guess - 150 | 0); y < Math.min(H - 5, guess + 150); y++) if (soft[y * W + x] < best) { best = soft[y * W + x]; at = y; } if (best < 60 && at < H - 40) mid.push([x, at]); }
const fit = (pts, deg) => { const n = deg + 1, A = Array.from({ length: n }, () => new Float64Array(n + 1)); for (const [x, y] of pts) { const u = (x - 1800) / 600; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) A[i][j] += u ** (i + j); A[i][n] += y * u ** i; } }
  for (let i = 0; i < n; i++) { let p = i; for (let k = i; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; for (let k = 0; k < n; k++) if (k != i) { const f = A[k][i] / A[i][i]; for (let j = i; j <= n; j++) A[k][j] -= f * A[i][j]; } } return A.map((r, i) => r[n] / r[i]); };
let line = fit(mid, 3); const yAt = (c, x) => { const f = x => { const u = (x - 1800) / 600; return c[0] + u * (c[1] + u * (c[2] + u * c[3])); }; return x < 1360 ? f(1360) + (x - 1360) * (f(1400) - f(1360)) / 40 : f(x); };
line = fit(mid.filter(([x, y]) => Math.abs(y - yAt(line, x)) < 14), 3);
console.log("gap", line.map(v => +v.toFixed(2)), mid.length);
const slope = x => (yAt(line, x + 1) - yAt(line, x - 1)) / 2;
const across = new Float32Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) across[y * W + x] = (y - yAt(line, x)) / Math.hypot(1, slope(x));   // under 0 is the hood, over 0 the bumper
const GAP = 58, near = i => Math.abs(across[i]) < GAP;

// 2. Which pixels are water. Start from everything, throw out what differs, repeat
let keep = new Uint8Array(N); for (let i = 0; i < N; i++) keep[i] = near(i) ? 0 : 1;
const sides = [across.map(v => v < 0 ? 1 : 0), across.map(v => v >= 0 ? 1 : 0)];
const ground = (src, k, r) => { const p = sides.map(s => fillIn(src, k.map((v, i) => v * s[i]), r)); return p[0].map((v, i) => { const w = sides[0][i] ? 0 : 1; return p[w][i] >= 0 ? p[w][i] : p[1 - w][i]; }); };
const middle = (src, r, G = 8) => {                                             // the middle value nearby, on the same side of the gap. Drops cover less than half, so it lands on paint
  const gw = Math.ceil(W / G) + 1, gh = Math.ceil(H / G) + 1, g = [new Float32Array(gw * gh), new Float32Array(gw * gh)], bins = new Uint32Array(512);
  for (let s = 0; s < 2; s++) for (let v = 0; v < gh; v++) for (let u = 0; u < gw; u++) {
    bins.fill(0); let n = 0; const cx = u * G, cy = v * G;
    for (let R = r; n < 60 && R < 400; R *= 2) { const p = R > r ? 9 : 3; for (let y = Math.max(0, cy - R); y < Math.min(H, cy + R); y += p) for (let x = Math.max(0, cx - R); x < Math.min(W, cx + R); x += p) { const i = y * W + x; if (near(i) || !sides[s][i]) continue; bins[clamp(src[i] * 2 | 0, 0, 511)]++; n++; } }
    let k = 0, at = 0; while (at < 511 && (k += bins[at]) < n * .52) at++; g[s][v * gw + u] = (at + .5) / 2;
  }
  const o = new Float32Array(N);
  for (let i = 0; i < N; i++) { const x = (i % W) / G, y = (i / W | 0) / G, xi = x | 0, yi = y | 0, fx = x - xi, fy = y - yi, t = g[sides[0][i] ? 0 : 1], k = yi * gw + xi; o[i] = (t[k] * (1 - fx) + t[k + 1] * fx) * (1 - fy) + (t[k + gw] * (1 - fx) + t[k + gw + 1] * fx) * fy; }
  const c = blur(o, 5, 2); return o.map((v, i) => Math.abs(across[i]) < GAP + 24 ? v : c[i]);
};
const fine = blur(grey, 1, 2), off = (i, t) => Math.abs(fine[i] - base[i]) > Math.max(t * 200, t * base[i]);   // darker paint has more grain, so the limit does not shrink with it
let base = middle(grey, 48);
{ const left = grey.map((v, i) => v / base[i] * 128), m = middle(left, 27); base = base.map((v, i) => v * m[i] / 128); }
for (let i = 0; i < N; i++) keep[i] = near(i) ? 0 : off(i, .036) ? 0 : 1;
base = ground(grey, keep, 18).map((v, i) => v > 0 ? v : base[i]);
const grow = (m, r, on = 1) => { const a = blur(Float32Array.from(m, v => v == on ? 1 : 0), r, 1), o = new Uint8Array(N); for (let i = 0; i < N; i++) o[i] = a[i] > 1e-4 ? on : 1 - on; return o; };
const fillMiddles = (water, wall) => {
  const out = new Uint8Array(N), q = [], add = i => { if (!out[i] && !water[i]) { out[i] = 1; q.push(i); } };
  for (let x = 0; x < W; x++) { add(x); add((H - 1) * W + x); } for (let y = 0; y < H; y++) { add(y * W); add(y * W + W - 1); }
  if (wall) for (let i = 0; i < N; i++) if (near(i)) add(i);
  while (q.length) { const i = q.pop(), x = i % W; if (x) add(i - 1); if (x < W - 1) add(i + 1); if (i >= W) add(i - W); if (i < N - W) add(i + W); }
  return water.map((v, i) => out[i] ? 0 : 1);
};
let water = new Uint8Array(N); for (let i = 0; i < N; i++) water[i] = !near(i) && off(i, .042) ? 1 : 0;
water = fillMiddles(grow(grow(water, 2), 2, 0), true);                           // close small breaks in the rims, then fill the middles
// 3. One entry for each piece of water: its middle, half width, half height and pixels
const pieces = (mask, bad) => {
  const seen = new Uint8Array(N), list = [];
  for (let s = 0; s < N; s++) if (mask[s] && !seen[s]) {
    const q = [s], all = []; seen[s] = 1; let a = W, b = 0, c = H, d = 0, cut = 0;
    while (q.length) { const i = q.pop(), x = i % W, y = i / W | 0; all.push(i); if (bad(i)) cut++; a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); for (const j of [x && i - 1, x < W - 1 && i + 1, i - W, i + W]) if (j > 0 && j < N && mask[j] && !seen[j]) { seen[j] = 1; q.push(j); } }
    const hx = (b - a + 1) / 2, hy = (d - c + 1) / 2; if (all.length < 40 || cut > 3) continue;
    list.push({ x: (a + b + 1) / 2, y: (c + d + 1) / 2, hx, hy, all, full: all.length / (Math.PI * hx * hy), edge: a < 3 || c < 3 || b > W - 4 || d > H - 4 });
  }
  return list;
};
const DOWN = [.64, .768], LINE = 560, coated = (x, y) => (x - LINE) * DOWN[1] - y * DOWN[0];   // the coating starts on this line. The same numbers are in water.js
const beads = pieces(water, i => Math.abs(across[i]) < GAP + 2).filter(b => b.hx >= 4 && b.hy >= 4 && b.full > .5 && coated(b.x, b.y) > b.hx * .4 + 4);
const size = b => Math.sqrt(b.hx * b.hy);
console.log("beads", beads.length, "biggest", beads.map(size).sort((a, b) => b - a).slice(0, 8).map(Math.round));

// 4. The dry hood: real paint where there was no water, filled paint with the same grain where there was
const wide = grow(water, 5), clear = new Uint8Array(N); for (let i = 0; i < N; i++) clear[i] = wide[i] || near(i) ? 0 : 1;
const edge = blur(Float32Array.from(clear), 3, 2);
const dry = RGB.map(src => {
  const under = ground(src, clear, 14), far = ground(src, clear, 34), out = new Float32Array(N);
  const cover = blur(Float32Array.from(clear), 14);
  const smooth = under.map((v, i) => { const t = clamp(cover[i] * 12); return v < 0 ? far[i] : v * t + far[i] * (1 - t); });
  const grain = src.map((v, i) => clear[i] ? v - smooth[i] : 0);
  for (let i = 0; i < N; i++) { let g = 0; if (!clear[i]) for (let k = 1; k < 40; k++) { const j = i + ((k * 37) % 113 - 56) + ((k * 53) % 97 - 48) * W; if (j >= 0 && j < N && clear[j]) { g = grain[j]; break; } } const t = clear[i] ? clamp(edge[i] * 2 - 1) : 0; out[i] = t * src[i] + (1 - t) * (smooth[i] + g); }
  // along the gap, the middle value of what is nearby hides the few drops that hang over it
  const line2 = new Map(), T = GAP + 10, X1 = 1040, step = [];
  for (let t = -T; t <= T; t++) { const row = new Float32Array(W + 80); for (let x = X1; x < W + 40; x++) { const s = slope(x), n = Math.hypot(1, s), xx = clamp(x - t * s / n, 0, W - 2), yy = yAt(line, x) + t / n; if (yy < 0 || yy > H - 2) { row[x] = NaN; continue; } const xi = xx | 0, yi = yy | 0, fx = xx - xi, fy = yy - yi, o = yi * W + xi; row[x] = (src[o] * (1 - fx) + src[o + 1] * fx) * (1 - fy) + (src[o + W] * (1 - fx) + src[o + W + 1] * fx) * fy; }
    const med = new Float32Array(W + 80); for (let x = X1; x < W + 40; x++) { const v = []; for (let k = -130; k <= 130; k += 5) { const w = row[clamp(x + k, X1, W + 39)]; if (w == w) v.push(w); } v.sort((a, b) => a - b); med[x] = v.length ? v[v.length >> 1] : NaN; }
    const even = med.slice(); for (let x = X1; x < W + 40; x++) { let a = 0, n = 0; for (let k = -90; k <= 90; k += 3) { const w = med[clamp(x + k, X1, W + 39)]; if (w == w) { a += w; n++; } } if (n) even[x] = a / n; } line2.set(t, even); }      // evened out, so the black has no steps in it
  for (let i = 0; i < N; i++) { const d = across[i]; if (Math.abs(d) >= T - 1) continue; const x = i % W, s = slope(x), n = Math.hypot(1, s), foot = clamp(x + d * s / n, X1, W + 38), t = Math.floor(d), f = d - t, a = line2.get(t)[foot | 0], b = line2.get(t + 1)[foot | 0]; if (!(a == a && b == b)) continue; const m = a * (1 - f) + b * f, k = clamp((T - 1 - Math.abs(d)) / 10); out[i] = out[i] * (1 - k) + (m + (out[i] - smooth[i]) * 0) * k; }
  return out;
});
// 5. The flat water. A second photo, turned around so its light comes from the same side
const FX = 1650, FY = 560, FW = 1640, FH = 1230, HOLD = .5;                      // the part we use, and how much of its contrast. It was taken much harder than the first
const raw = await sharp(flat).extract({ left: FX, top: FY, width: FW, height: FH }).flop().median(9).resize(W, H, { kernel: "cubic" }).blur(1.5).greyscale().raw().toBuffer({ resolveWithObject: true });
const hard = new Float32Array(N); for (let i = 0; i < N; i++) hard[i] = raw.data[i * raw.info.channels];
sides[0].fill(1); sides[1].fill(0); const realAcross = across.slice(); across.fill(-1e4);      // no gap in this part of the photo
let calm = middle(hard, 70); { const left = hard.map((v, i) => v / calm[i] * 128), m = middle(left, 40); calm = calm.map((v, i) => v * m[i] / 128); }
across.set(realAcross);
const soften = blur(hard, 3, 2); let wetFlat = new Uint8Array(N); for (let i = 0; i < N; i++) wetFlat[i] = Math.abs(soften[i] / calm[i] - 1) > .13 ? 1 : 0;
wetFlat = fillMiddles(grow(grow(wetFlat, 3), 3, 0), false);
const patches = pieces(wetFlat, i => Math.abs(across[i]) < GAP - 4 || coated(i % W, i / W | 0) > 34).filter(b => b.all.length > 130 && coated(b.x, b.y) < -6);
console.log("patches", patches.length, "cover", (patches.reduce((a, b) => a + b.all.length, 0) / N).toFixed(3));
// Put both on the dry hood. Each piece brings a thin border with it, for its shadow
const owner = new Int32Array(N), all = [...beads, ...patches], reach = new Uint8Array(N); let front = [];
all.forEach((b, k) => { for (const i of b.all) { owner[i] = k + 1; front.push(i); } });
for (let step = 1; step <= 11; step++) { const next = []; for (const i of front) { const x = i % W; for (const j of [x && i - 1, x < W - 1 && i + 1, i - W, i + W]) if (j > 0 && j < N && !owner[j]) { owner[j] = owner[i]; reach[j] = step; next.push(j); } } front = next; }
const flatLight = hard.map((v, i) => { const r = Math.pow(Math.max(.03, v / calm[i]), HOLD), a = clamp((Math.abs(r - 1) - .01) / .05); return 1 + (r - 1) * a; });
const wet = dry.map((d, c) => { const o = Float32Array.from(d); for (let i = 0; i < N; i++) if (owner[i]) { const bead = owner[i] <= beads.length, t = clamp((bead ? 11 - reach[i] : 7 - reach[i]) / 5), r = bead ? RGB[c][i] / d[i] : flatLight[i]; o[i] = d[i] * (1 + (r - 1) * t); } return o; });
// A patch is ragged, so it is saved as a few circles that fill it. The page uses them to tell patches apart
const circles = b => {
  const x0 = b.x - b.hx - 1 | 0, y0 = b.y - b.hy - 1 | 0, w = Math.ceil(b.hx * 2) + 3, h = Math.ceil(b.hy * 2) + 3, d = new Float32Array(w * h), out = [];
  for (const i of b.all) d[((i / W | 0) - y0) * w + i % W - x0] = 1e3;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const o = y * w + x; if (d[o]) d[o] = Math.min(d[o], d[o - 1] + 1, d[o - w] + 1, d[o - w - 1] + 1.414, d[o - w + 1] + 1.414); }
  for (let y = h - 2; y > 0; y--) for (let x = w - 2; x > 0; x--) { const o = y * w + x; if (d[o]) d[o] = Math.min(d[o], d[o + 1] + 1, d[o + w] + 1, d[o + w + 1] + 1.414, d[o + w - 1] + 1.414); }
  for (let k = 0; k < 14; k++) { let m = 0, at = 0; for (let o = 0; o < d.length; o++) if (d[o] > m) { m = d[o]; at = o; } if (m < 2.5) break; const cx = at % w, cy = at / w | 0; out.push(Math.round(cx + x0), Math.round(cy + y0), Math.round(m)); const r = (m * 1.25 + 1) ** 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if ((x - cx) ** 2 + (y - cy) ** 2 < r) d[y * w + x] = 0; }
  return out;
};

// 6. The same light look for both pictures: deeper than the phone took it, so the light on the water stands out
const look = v => { v = clamp(v / 255); const s = v * v * (3 - 2 * v); return 255 * clamp(.4 * v + .6 * s - .02) ** 1.12; };
const save = async (planes, name) => {
  const b = Buffer.alloc(N * 3); for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) b[i * 3 + c] = Math.round(clamp(look(planes[c][i]), 0, 255));
  const s = () => sharp(b, { raw: { width: W, height: H, channels: 3 } });
  for (const [x, w0, w, q, tail] of [[0, W, 1840, 72, ""], [PHONE[0], PHONE[1], 1000, 66, "-phone"]]) { const r = await s().extract({ left: x, top: 0, width: w0, height: H }).resize(w, null, { kernel: "lanczos3" }).webp({ quality: q, effort: 6 }).toFile(OUT + name + tail + ".webp"); console.log(name + tail, Math.round(r.size / 1024) + " KB"); }
  if (check) await s().png().toFile(join(check, name + ".png"));
};
await Promise.all([save(wet, "wet"), save(dry, "dry")]);
if (check) await sharp(Buffer.from(wetFlat.map(v => v * 255)), { raw: { width: W, height: H, channels: 1 } }).png().toFile(join(check, "water.png"));
const list = v => JSON.stringify(v).replace(/"/g, "");
writeFileSync(OUT + "beads.js", `// Where the water sits in wet.webp. Made by source/coating-photo/make-pictures.mjs
// BEADS: middle x, middle y, half width, half height, and 1 if it is round enough to grow. PATCHES: the same four numbers, then circles that fill the patch: x, y, size.
export const W=${W},H=${H},PHONE=${list(PHONE)},LINE=${LINE},GAP=${list(line.map(v => +v.toFixed(3)))};
export const BEADS=[${beads.sort((a, b) => size(b) - size(a)).map(b => [Math.round(b.x), Math.round(b.y), Math.round(b.hx), Math.round(b.hy), +(!b.edge && across[(b.y | 0) * W + (b.x | 0)] < -90 && b.full > .88 && b.hx / b.hy < 1.5 && b.hy / b.hx < 1.35)].join()).join(",")}];
export const PATCHES=${list(patches.map(b => [Math.round(b.x), Math.round(b.y), Math.round(b.hx), Math.round(b.hy), ...circles(b)]))};
`);
