// The hood at the top of ceramic-coating-marketing.html. One half is coated, the other is bare paint.
// All the water is real. Each bead and each flat patch is cut out of a photo (wet divided by dry), so moving one moves its real light and shadow.
// The pictures and the lists in beads.js come from source/coating-photo. All positions are in pixels of the 2300 x 1725 picture.
import { W, H, PHONE, LINE, GAP, BEADS, PATCHES } from "./beads.js";
const DOWN = [.64, .768], EDGE = 12;                                           // which way water runs, and the border each piece brings with it
const HEAD = `#version 300 es
precision highp float; precision highp int;
uniform vec4 view;
vec4 place(vec2 q) { vec2 u = (q - view.xy) / view.zw; return vec4(u.x * 2. - 1., 1. - u.y * 2., 0., 1.); }
`;
const PAINT_VERTEX = HEAD + `in vec2 corner; out vec2 u; void main() { u = corner * .5 + .5; gl_Position = place(view.xy + u * view.zw); }`;
const PAINT = HEAD + `in vec2 u; out vec4 color; uniform sampler2D dry; void main() { color = vec4(texture(dry, u).rgb, 1.); }`;
const WATER_VERTEX = HEAD + `
in vec2 corner; in vec4 from, to; in vec3 pull; in float id;                    // from: where it is in the photo. to: where it is now, how big, how strong. pull: stretch
out vec2 o, src, q; flat out vec4 it; uniform float labels;
void main() {
  o = corner * (from.zw + ${EDGE}.); src = from.xy + o; vec2 v = o * to.z; v += pull.xy * dot(pull.xy, v) * pull.z;
  q = labels > .5 ? src : to.xy + v; it = vec4(from.zw, to.w, id); gl_Position = place(q);
}`;
const WATER = HEAD + `
in vec2 o, src, q; flat in vec4 it; out vec4 color; uniform sampler2D dry, wet, owner; uniform float labels;
void main() {
  float away = (length(o / it.xy) - 1.) * min(it.x, it.y), id = it.w; bool patch_ = id < 0.; id = abs(id);
  if (!patch_ || labels > .5) { if (away > ${EDGE}.) discard; gl_FragDepth = clamp(.5 + away / 400., 0., 1.); } else gl_FragDepth = .5;
  if (labels > .5) { color = vec4(mod(id, 256.) / 255., floor(id / 256.) / 255., 0., 1.); return; }
  vec2 u = (src - view.xy) / view.zw, w = texture(owner, vec2(u.x, 1. - u.y)).rg * 255.;
  if (abs(floor(w.x + .5) + floor(w.y + .5) * 256. - id) > .5) discard;
  vec3 r = texture(wet, u, -.5).rgb / max(texture(dry, u).rgb, .02);
  if (!patch_) r = mix(r, vec3(1.), smoothstep(${EDGE - 5}., ${EDGE}., away));
  color = vec4(texture(dry, (q - view.xy) / view.zw).rgb * pow(r, vec3(it.z)), 1.);
}`;
const SPRAY_VERTEX = HEAD + `in vec2 corner; in vec4 seg; in vec2 look; out vec2 l; out float a; void main() { vec2 d = seg.zw - seg.xy, n = normalize(vec2(-d.y, d.x)); l = corner; a = look.y; gl_Position = place(mix(seg.xy, seg.zw, corner.y * .5 + .5) + n * corner.x * look.x); }`;
const SPRAY = `#version 300 es
precision highp float; in vec2 l; in float a; out vec4 color; void main() { float s = (1. - l.x * l.x) * smoothstep(-1., -.1, l.y) * smoothstep(1., .7, l.y); color = vec4(vec3(.97, .985, 1.) * a * s, a * s); }`;

const picture = async url => { const i = new Image(); i.src = url; await i.decode(); return i; };
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const gapY = x => { const f = x => { const u = (x - 1800) / 600; return GAP[0] + u * (GAP[1] + u * (GAP[2] + u * GAP[3])); }; return x < 1360 ? f(1360) + (1360 - x) * .915 : f(x); };
const across = (x, y) => (y - gapY(x)) * .74, coated = (x, y) => (x - LINE) * DOWN[1] - y * DOWN[0], along = (x, y) => x * DOWN[0] + y * DOWN[1];

export async function mount(small) {
  const view = small ? [PHONE[0], 0, PHONE[1], H] : [0, 0, W, H], here = n => new URL(n, import.meta.url).href, tail = small ? "-phone" : "";
  const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: true, powerPreference: "low-power" });
  if (!gl) throw new Error("no WebGL");
  const images = await Promise.all([`dry${tail}.webp`, `wet${tail}.webp`].map(n => picture(here(n))));

  // ---------- drawing ----------
  const build = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("the water did not start. " + (gl.getProgramInfoLog(p) || "")); const at = {}; return { p, u: n => at[n] ??= gl.getUniformLocation(p, n) }; };
  const paint = build(PAINT_VERTEX, PAINT), bead = build(WATER_VERTEX, WATER), spray = build(SPRAY_VERTEX, SPRAY);
  const square = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, square); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const layout = (prog, buffer, parts) => {
    const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
    const set = (n, size, stride, offset, each) => { const i = gl.getAttribLocation(prog.p, n); if (i < 0) return; gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, stride, offset); gl.vertexAttribDivisor(i, each); };
    gl.bindBuffer(gl.ARRAY_BUFFER, square); set("corner", 2, 0, 0, 0);
    if (buffer) { gl.bindBuffer(gl.ARRAY_BUFFER, buffer); const stride = parts.reduce((a, [, s]) => a + s * 4, 0); let o = 0; for (const [n, s] of parts) { set(n, s, stride, o, 1); o += s * 4; } }
    return vao;
  };
  const MAX = 3000, beadData = new Float32Array(MAX * 12), beadBuffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, beadBuffer); gl.bufferData(gl.ARRAY_BUFFER, beadData.byteLength, gl.DYNAMIC_DRAW);
  const LINES = 420, sprayData = new Float32Array(LINES * 6), sprayBuffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sprayBuffer); gl.bufferData(gl.ARRAY_BUFFER, sprayData.byteLength, gl.DYNAMIC_DRAW);
  const paintVao = layout(paint), beadVao = layout(bead, beadBuffer, [["from", 4], ["to", 4], ["pull", 3], ["id", 1]]), sprayVao = layout(spray, sprayBuffer, [["seg", 4], ["look", 2]]);
  const texture = (unit, filter, mips) => { gl.activeTexture(gl.TEXTURE0 + unit); const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  images.forEach((image, i) => { texture(i, gl.LINEAR, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D); });
  for (const p of [paint, bead, spray]) { gl.useProgram(p.p); gl.uniform4f(p.u("view"), ...view); ["dry", "wet", "owner"].forEach((n, i) => { const at = p.u(n); if (at) gl.uniform1i(at, i); }); }
  const fill = list => { let n = 0; for (const d of list) { if (n == MAX) break; beadData.set([d.b[0], d.b[1], d.b[2], d.b[3], d.x, d.y, d.k, d.on, d.px, d.py, d.pull, d.b.id], n++ * 12); } gl.bindBuffer(gl.ARRAY_BUFFER, beadBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, beadData, 0, n * 12); return n; };

  // ---------- the water ----------
  let seed = 7; const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const beads = []; for (let i = 0; i < BEADS.length; i += 5) { const b = BEADS.slice(i, i + 5); if (b[0] < view[0] - b[2] || b[0] > view[0] + view[2] + b[2]) continue; b.id = beads.length + 1; b.r = Math.sqrt(b[2] * b[3]); b.whole = b[4] && b[0] - b[2] * 1.4 > view[0] && b[0] + b[2] * 1.4 < view[0] + view[2] && b[1] > b[3] * 1.4 && b[1] + b[3] * 1.4 < H; beads.push(b); }
  const models = beads.filter(b => b.whole).sort((a, b) => b.r - a.r), big = models.slice(0, 10), tiny = models.filter(b => b.r > 5 && b.r < 9);
  const model = r => { if (r >= big[big.length - 1].r) return big[rnd() * big.length | 0]; let a = 0, z = models.length - 1; while (a < z) { const m = a + z >> 1; models[m].r > r ? a = m + 1 : z = m; } return models[clamp(a - (rnd() * 5 | 0), 0, models.length - 1)]; };
  const homes = beads.slice();
  const patches = PATCHES.filter(p => p[0] + p[2] > view[0] && p[0] - p[2] < view[0] + view[2]).map((p, i) => { const b = p.slice(0, 4); b.id = -(beads.length + 1 + i); return { b, circles: p.slice(4), size: Math.sqrt(p[2] * p[3]), x: b[0], y: b[1], k: 1, on: 1, px: DOWN[0], py: DOWN[1], pull: 0, want: 1, slide: 0, to: 0, grip: rnd(), hit: 0 }; });
  let drops = [];
  const drop = (b, x, y, r, k) => ({ b, x, y, r, k, on: 1, home: null, vx: 0, vy: 0, px: DOWN[0], py: DOWN[1], pull: 0, awake: false, pin: 47 + rnd() * 16, tx: 0, ty: 0, gone: false, left: 0 });
  const back = b => { const d = drop(b, b[0], b[1], b.r, 1); d.home = b; b.on = d; return d; };
  const start = () => { drops = homes.map(back); };
  const CELL = 90, GW = Math.ceil(W / CELL) + 2, cells = new Map(), cellOf = (x, y) => (x / CELL + 1 | 0) + (y / CELL + 1 | 0) * GW;
  const free = d => { d.gone = true; if (d.home) { d.home.on = null; d.home = null; } };
  const refit = d => { if (d.r > d.b.r * 1.3 && d.b.r < big[big.length - 1].r) { const now = d.k * d.b.r; d.b = model(d.r); d.k = now / d.b.r; if (d.home) { d.home.on = null; d.home = null; } } };   // a grown bead takes the look of a real one its new size
  const join = (a, b) => {                                                       // the bigger one takes the other in
    if (b.r > a.r) [a, b] = [b, a];
    const s = b.r ** 3 / (a.r ** 3 + b.r ** 3), hold = Math.hypot(a.vx, a.vy) > 80 ? .3 : 1; a.tx += (b.x - a.x) * s * hold; a.ty += (b.y - a.y) * s * hold; a.vx += (b.vx - a.vx) * s; a.vy += (b.vy - a.vy) * s;
    a.r = Math.cbrt(a.r ** 3 + b.r ** 3); a.awake = true; free(b); if (a.home) { a.home.on = null; a.home = null; }
    refit(a);
  };
  const wind = { on: 0, x: 0, y: 0, r: 0, t: 0, wide: false }, hose = { on: 0, x: 0, y: 0, r: 0, t: 0, wide: false };
  const reach = (tool, x, y) => tool.wide ? Math.exp(-(((along(x, y) - tool.t) / 130) ** 2)) : Math.exp(-(((x - tool.x) ** 2 + (y - tool.y) ** 2) / (tool.r * tool.r)));
  let lines = [], awake = 0;
  const step = dt => {
    if (hose.on > 0) {
      for (const b of homes) if (!b.on) { const p = reach(hose, b[0], b[1]); if (p > .05 && rnd() < p * dt * (b.r < 9 ? 7 : 4.5) * hose.on) { if (drops.some(d => (d.x - b[0]) ** 2 + (d.y - b[1]) ** 2 < (d.r + b.r) ** 2)) continue;   // that spot already has water
        const d = back(b); d.k = .35; drops.push(d); } }
      if (!hose.wide) for (const d of drops) if (!d.gone) { const p = reach(hose, d.x, d.y); if (p > .15) { d.r = Math.cbrt(d.r ** 3 + p * dt * hose.on * (2600 + d.r * d.r * 44)); d.awake = true; d.fed = .1; refit(d); } }
    }
    const gust = wind.on > 0; awake = 0;
    for (const d of drops) {
      if (d.gone) continue;
      if (gust) {
        const p = reach(wind, d.x, d.y) * wind.on, stays = d.r < 8 && d.pin < 55;     // some of the smallest beads stay behind, as they do on a real car
        if (p > .1 && !stays) {
          let ux = DOWN[0], uy = DOWN[1]; if (!wind.wide) { const ax = d.x - wind.x, ay = d.y - wind.y, l = Math.hypot(ax, ay) + 40; ux = ux * .7 + ax / l; uy = uy * .7 + ay / l; }
          if (!d.b.whole) { d.b = model(d.r); d.k = d.r / d.b.r; }                      // the frame of the photo cuts this one, so it cannot be moved
          const s = (900 + 900 * d.r / (d.r + 12)) * p, a = Math.min(1, dt * (5 + 60 / d.r)); d.vx += (ux * s - d.vx) * a; d.vy += (uy * s - d.vy) * a; d.awake = true; d.blown = .12;
        }
      }
      d.blown = Math.max(0, (d.blown || 0) - dt); d.fed = Math.max(0, (d.fed || 0) - dt);
      const want = d.r / d.b.r; if (Math.abs(want - d.k) > .002) { d.k += (want - d.k) * Math.min(1, dt * 16); awake++; } else d.k = want;
      if (!d.awake) continue;
      const mx = d.tx * Math.min(1, dt * 20), my = d.ty * Math.min(1, dt * 20); d.x += mx; d.y += my; d.tx -= mx; d.ty -= my;
      const over = d.r - d.pin, v = Math.hypot(d.vx, d.vy);
      if (over > 0) { const g = 2300 * over / d.r + 160, sway = Math.sin(along(d.x, d.y) * .013 + d.pin) * .16; d.vx += (DOWN[0] - DOWN[1] * sway) * g * dt; d.vy += (DOWN[1] + DOWN[0] * sway) * g * dt; }
      const drag = Math.exp(-dt * (d.blown > 0 ? .5 : over > 0 ? 1.5 : 7)); d.vx *= drag; d.vy *= drag; d.x += d.vx * dt; d.y += d.vy * dt;
      if (v > 25) { d.px += (d.vx / v - d.px) * .2; d.py += (d.vy / v - d.py) * .2; }
      d.pull += (Math.min(.4, v / 2200) - d.pull) * Math.min(1, dt * 10);
      if (v > 160 && d.r > 26) { d.left += v * dt; if (d.left > 70 + d.pin) { d.left = 0; const b = tiny[rnd() * tiny.length | 0], r = 4 + rnd() * 5, w = (rnd() - .5) * d.r, n = drop(b, d.x - d.px * d.r * 1.5 - d.py * w, d.y - d.py * d.r * 1.5 + d.px * w, r, r / b.r); drops.push(n); d.r = Math.cbrt(Math.max(1, d.r ** 3 - r ** 3)); } }
      const c = across(d.x, d.y), was = across(d.x - d.vx * dt, d.y - d.vy * dt); if ((was < -14 && c >= -14) || (c > -14 && c < 20)) { free(d); continue; }
      if (d.x > W + 90 || d.y > H + 90 || d.x < -90 || d.y < -90) { free(d); continue; }
      const s = coated(d.x, d.y) - d.r * .9 - 4; if (s < 0) { d.x -= DOWN[1] * s * .3; d.y += DOWN[0] * s * .3; }
      if (v < 4 && over <= 0 && !d.fed && Math.abs(d.tx) + Math.abs(d.ty) < .4) { d.vx = d.vy = 0; if (d.pull < .01) { d.pull = 0; d.awake = false; } }
      awake++;
    }
    // touching beads become one. Only beads that move or grow are looked at, the rest stay as photographed
    cells.clear(); for (const d of drops) if (!d.gone) { const c = cellOf(d.x, d.y); (cells.get(c) || cells.set(c, []).get(c)).push(d); }
    for (const d of drops) if (d.awake && !d.gone) { const c = cellOf(d.x, d.y), n = d.r > 60 ? 2 : 1; for (let j = -n; j <= n && !d.gone; j++) for (let i = -n; i <= n && !d.gone; i++) for (const e of cells.get(c + i + j * GW) || []) { if (e === d || e.gone || d.gone) continue; const l = d.r * d.k * d.b.r / d.r + e.r; if ((d.x - e.x) ** 2 + (d.y - e.y) ** 2 < (l * .95) ** 2) join(d, e); } }
    drops = drops.filter(d => !d.gone);
    // the bare half: water grips the paint. The blower shakes it, thins it and drags it a little, but most of it stays
    for (const p of patches) {
      if (hose.on > 0) { const h = reach(hose, p.x, p.y) * hose.on; if (h > .08 && rnd() < h * dt * 9) { if (p.on < .3) p.to = p.slide = 0; p.want = 1; } }
      if (gust) { const h = reach(wind, p.x, p.y) * wind.on; p.hit += h * dt; if (h > .1) { p.shake = h; p.to = Math.min(34, p.to + h * dt * 340 / (6 + p.size * .4)); } if (p.hit > .13) { p.hit = -.12; const lose = p.size < 16 ? .42 : p.size < 30 ? .2 : .04; p.want = p.grip < lose ? 0 : Math.max(.5, p.want * .84); p.grip = rnd(); } }
      p.shake = (p.shake || 0) * Math.exp(-dt * 9); if (p.shake < .02) p.shake = 0;
      const go = Math.abs(p.want - p.on) > .004 || Math.abs(p.to - p.slide) > .05 || p.shake > 0; if (!go) { p.on = p.want; continue; }
      p.on += (p.want - p.on) * Math.min(1, dt * (p.want > p.on ? 11 : 5)); p.slide += (p.to - p.slide) * Math.min(1, dt * 7); p.t = (p.t || p.grip * 9) + dt * 46;
      const m = p.slide + Math.sin(p.t) * p.shake * 2.6; p.x = p.b[0] + DOWN[0] * m; p.y = p.b[1] + DOWN[1] * m; p.k = .9 + .1 * Math.min(1, p.on * 1.6); p.pull = Math.sin(p.t * .7 + 1) * p.shake * .035; awake++;
    }
    // the water in the air
    const pour = (x, y) => { const s = .5 + rnd(), l = 120 + rnd() * 190, dx = .42 + (rnd() - .5) * .16; lines.push({ x, y, dx, dy: Math.sqrt(1 - dx * dx), l, w: .8 + rnd() * 1.3 * s, a: .16 + rnd() * .34, t: 0, life: .07 + rnd() * .07 }); };
    if (hose.on > 0) { const n = (hose.wide ? 620 : 330) * dt * hose.on; for (let i = 0; i < n || rnd() < n - i; i++) { if (lines.length > LINES - 8) break; if (hose.wide) { const s = (rnd() - .5) * 2900, t = hose.t + (rnd() + rnd() - 1) * 170; pour(1150 + DOWN[1] * s + DOWN[0] * (t - 1398), 862 - DOWN[0] * s + DOWN[1] * (t - 1398)); } else { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * hose.r; pour(hose.x + Math.cos(a) * r, hose.y + Math.sin(a) * r); } } }
    for (const p of lines) p.t += dt; lines = lines.filter(p => p.t < p.life);
  };

  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.useProgram(paint.p); gl.bindVertexArray(paintVao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.DEPTH_TEST); const n = fill([...patches.filter(p => p.on > .01), ...drops]); gl.useProgram(bead.p); gl.uniform1f(bead.u("labels"), 0); gl.bindVertexArray(beadVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    if (lines.length) { lines.forEach((p, i) => { const f = 1 - p.t / p.life, e = f * p.l, o = i * 6; sprayData[o] = p.x - p.dx * (e + p.l * .5); sprayData[o + 1] = p.y - p.dy * (e + p.l * .5); sprayData[o + 2] = p.x - p.dx * e; sprayData[o + 3] = p.y - p.dy * e; sprayData[o + 4] = p.w * (view[2] / canvas.width) * 1.3; sprayData[o + 5] = p.a; }); gl.bindBuffer(gl.ARRAY_BUFFER, sprayBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, sprayData, 0, lines.length * 6); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(spray.p); gl.bindVertexArray(sprayVao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, lines.length); gl.disable(gl.BLEND); }
  };
  { // once: which bead owns each spot of the photo, so a moved bead never brings its neighbors along
    const w = small ? 1000 : 1840, h = Math.round(w * view[3] / view[2]), t = texture(2, gl.NEAREST), f = gl.createFramebuffer(), z = gl.createRenderbuffer();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindRenderbuffer(gl.RENDERBUFFER, z); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.bindTexture(gl.TEXTURE_2D, null); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z);
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.useProgram(bead.p); gl.uniform1f(bead.u("labels"), 1); gl.bindVertexArray(beadVao);
    const all = beads.map(b => ({ ...drop(b, b[0], b[1], b.r, 1) })); for (const p of patches) for (let i = 0; i < p.circles.length; i += 3) { const [x, y, r] = p.circles.slice(i, i + 3), b = [x, y, r, r]; b.id = p.b.id; all.push(drop(b, x, y, r, 1)); }
    for (let i = 0; i < all.length; i += MAX) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, fill(all.slice(i, i + MAX)));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteRenderbuffer(z); gl.bindTexture(gl.TEXTURE_2D, t);
  }

  // ---------- time ----------
  let pass = null, frame = 0, last = 0, bank = 0, held = 0;
  const FROM = -150, TO = 2950;
  const tick = dt => {                                                           // one sixtieth of a second
    if (pass) { pass.t += dt / pass.time; const k = clamp(pass.t); pass.tool.t = FROM + (TO - FROM) * k; pass.tool.on = pass.power * clamp(Math.min(k, 1 - k) * 12); if (pass.t >= 1) { pass.tool.on = 0; const done = pass.done; pass = null; done && done(); } }
    else if (held > 0) { held -= dt; if (held <= 0) { hose.on = wind.on = 0; } }
    step(dt);
  };
  const busy = () => pass || held > 0 || awake > 0 || lines.length;
  const loop = t => { const dt = Math.min(.05, last ? (t - last) / 1000 : 1 / 60); last = t; bank += dt; while (bank >= 1 / 60) { tick(1 / 60); bank -= 1 / 60; } draw(); frame = busy() ? requestAnimationFrame(loop) : (last = 0); };
  const wake = () => { if (!frame) frame = requestAnimationFrame(loop); };
  const fit = () => { const w = Math.max(2, Math.min(images[0].naturalWidth, Math.round((canvas.clientWidth || 920) * (window.devicePixelRatio || 1)))), h = Math.round(w * view[3] / view[2]); if (canvas.width != w || canvas.height != h) { canvas.width = w; canvas.height = h; } draw(); };
  start(); fit(); new ResizeObserver(fit).observe(canvas);
  const quiet = () => { hose.on = wind.on = 0; held = 0; };
  return {
    canvas, get drops() { return drops; },
    pass(name, done) { quiet(); const tool = name == "hose" ? hose : wind; tool.wide = true; pass = { tool, t: 0, time: name == "hose" ? 2.1 : 2.3, power: 1, done }; wake(); },
    point(name, clientX, clientY, long) {                                        // the visitor's own hose or blower
      if (pass) { pass = null; quiet(); }
      const b = canvas.getBoundingClientRect(), tool = name == "hose" ? hose : wind, other = name == "hose" ? wind : hose; other.on = 0;
      tool.wide = false; tool.x = view[0] + (clientX - b.left) / b.width * view[2]; tool.y = (clientY - b.top) / b.height * view[3]; tool.r = name == "hose" ? 120 : 210; tool.on = 1; held = long ? 1e9 : .16; wake();
    },
    rest() { if (!pass) { held = Math.min(held, .08); wake(); } },
    peek(seconds) { cancelAnimationFrame(frame); frame = 0; for (let i = 0; i < seconds * 60; i++) tick(1 / 60); draw(); return { drops: drops.length, awake, lines: lines.length }; },   // for checking any moment
  };
}
