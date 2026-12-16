// The trip down: a dandelion stalk drawn from above the clouds to the soil.
// Words and buttons are normal page content. This file only draws what is behind them.
(() => {
  const trip = document.getElementById("trip");
  const cv = document.getElementById("stalk");
  const g = cv.getContext("2d");
  const sky = { far: document.querySelector(".sky--far"), near: document.querySelector(".sky--near") };
  const services = trip.dataset.trip === "services";
  const answers = trip.dataset.trip === "answers";   // the stalk leaves the screen while you read
  const puffSpot = trip.querySelector(".puff-spot");
  const flowerSpot = trip.querySelector(".flower-spot");
  const soil = trip.querySelector(".soil");
  const bends = [...trip.querySelectorAll("[data-bend]")];
  const leafEls = [...trip.querySelectorAll("[data-leaf]")];
  const words = trip.querySelector(".say-big");
  const calmQuery = matchMedia("(prefers-reduced-motion: reduce)");
  const TILE = 815;                       // height of one seamless repeat in stalk.webp
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
  const lerp = (a, b, t) => a + (b - a) * t;

  let calm = calmQuery.matches, paused = false, small = false;
  let W = 0, vh = 0, dpr = 1, boxH = 0, topY = 0, endY = 0, groundY = 0, thick = 0, endThick = 0, lean = 0;
  let bendPts = [], path = [], leaves = [], puff, flower;
  const img = {};

  // ---------- measuring ----------
  const rectIn = (el) => {
    const b = el.getBoundingClientRect(), t = trip.getBoundingClientRect();
    return { x: b.left - t.left, y: b.top - t.top, w: b.width, h: b.height };
  };
  const bendX = (y) => {
    const p = bendPts;
    if (y <= p[0].y) return p[0].x;
    for (let i = 1; i < p.length; i++) {
      if (y <= p[i].y) {
        const t = (y - p[i - 1].y) / (p[i].y - p[i - 1].y);
        return lerp(p[i - 1].x, p[i].x, t * t * (3 - 2 * t));
      }
    }
    return p[p.length - 1].x;
  };
  // The turns are averaged out so the stalk never kinks
  const STEP = 6;
  let line = [];
  function smoothLine() {
    const n = Math.ceil((endY - topY) / STEP) + 2, r = small ? 22 : 46;
    line = Array.from({ length: n }, (_, i) => roughX(topY + i * STEP));
    for (let pass = 0; pass < 3; pass++) {
      const sum = [0];
      for (let i = 0; i < n; i++) sum.push(sum[i] + line[i]);
      line = line.map((_, i) => { const k = Math.min(r, i, n - 1 - i); return (sum[i + k + 1] - sum[i - k]) / (2 * k + 1); });
    }
  }
  const restX = (y) => {
    const f = clamp((y - topY) / STEP, 0, line.length - 1.001), i = Math.floor(f);
    return lerp(line[i], line[i + 1], f - i);
  };
  const roughX = (y) => {
    const hold = Math.min(clamp((y - topY) / 500), clamp((endY - y) / 500));
    return bendX(y) + hold * (small ? 5 : 20) * Math.sin(y / (small ? 210 : 330));
  };
  const thickAt = (y) => lerp(thick * 0.34, lerp(thick, endThick, clamp((y - topY) / (endY - topY))), ease((y - topY) / (vh * 1.1)));

  function measure() {
    small = innerWidth <= 900;
    W = trip.clientWidth;
    vh = cv.parentElement.querySelector(".ruler").offsetHeight || innerHeight;
    dpr = Math.min(devicePixelRatio || 1, small ? 2 : 1.75);
    puff = rectIn(puffSpot);
    flower = flowerSpot ? rectIn(flowerSpot) : { w: 0 };
    const s = rectIn(soil);
    groundY = s.y + s.h * 0.345;
    topY = puff.y + puff.h * 0.79;
    endY = s.y + s.h * 0.425;
    thick = small ? 74 : 132;
    endThick = (s.w * 0.036) / 0.77;
    bendPts = [0, small ? (services || answers ? 30 : 190) : answers ? 60 : 260].map((d) => ({ x: puff.x + puff.w * 0.4955, y: topY + d }));
    for (const el of bends) {
      const b = rectIn(el);
      if (!b.h) continue;
      const x = Number(small ? el.dataset.bendS : el.dataset.bend) / 100;
      // data-hold keeps the stalk steady beside a section for that share of its height
      const hold = Number(el.dataset.hold || 0) / 2;
      for (const f of hold ? [0.5 - hold, 0.5 + hold] : [0.5]) {
        const prev = bendPts[bendPts.length - 1].y;
        const y = answers ? Math.max(b.y + b.h * f, prev + puff.h * 0.28) : b.y + b.h * f;
        if (y > prev + (answers ? 50 : 120) && y < endY - 300) bendPts.push({ x: x * W, y });
      }
    }
    bendPts.push({ x: s.x + s.w * 0.4975, y: endY });

    smoothLine();
    path = [];
    let u = 0, px = restX(topY), py = topY;
    for (let y = topY; y <= endY; y += 6) {
      const x = restX(y), w = thickAt(y);
      u += (Math.hypot(x - px, y - py) * 300) / w;
      path.push({ y, x, w, u });
      px = x; py = y;
    }
    // on the Answers page the dandelion leans in line with its stalk
    lean = answers ? clamp(Math.atan2(restX(topY + puff.h * 0.2) - restX(topY), puff.h * 0.2), 0, 0.65) : 0;
    leaves = leafEls.map((el, i) => {
      const b = rectIn(el);
      if (services) {                       // the leaf holds up the screen
        const s = rectIn(el.querySelector(".perch__shot")), side = small || el.dataset.leaf === "left" ? -1 : 1;
        return { y: s.y + s.h + (small ? 50 : 98), side, w: small ? Math.min(W * 0.84, 560) : Math.min(W * 0.43, 700), tilt: -0.1, i };
      }
      return small
        ? { y: b.y + 128, side: -1, w: Math.min(W * 0.66, 380), tilt: -0.2, i }
        : { y: b.y + b.h * 0.66, side: el.dataset.leaf === "left" ? -1 : 1, w: Math.min(W * 0.41, 640), tilt: -0.3, i };
    });

    const full = trip.offsetHeight;
    boxH = Math.min(full, Math.ceil(vh * 1.5));
    cv.style.height = boxH + "px";
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(boxH * dpr);
    placeWords();
  }

  // ---------- clouds ----------
  // at: where on the way down (0 top, 1 ground). speed: below 1 is far away, above 1 is close
  const CLOUDS = answers ? [
    { at: 0.0, dy: 0.2, x: -14, w: 38, speed: 0.25, o: 0.75 },
    { at: 0.0, dy: 0.62, x: 34, w: 30, speed: 0.34, o: 0.7, flip: 1 },
    { at: 0.28, dy: 0, x: 76, w: 40, speed: 0.36, o: 0.6 },
    { at: 0.44, dy: 0, x: -20, w: 40, speed: 0.34, o: 0.55, flip: 1 },
    { at: 0.62, dy: 0, x: 78, w: 38, speed: 0.36, o: 0.5, flip: 1 },
    { at: 0.84, dy: 0, x: -10, w: 42, speed: 0.38, o: 0.5 },
    { at: 0.0, dy: 1.02, x: -24, w: 64, speed: 1.2, o: 1, near: 1 },
    { at: 0.0, dy: 1.06, x: 58, w: 66, speed: 1.3, o: 1, near: 1, flip: 1 },
  ] : services ? [
    { at: 0.0, dy: 0.2, x: -8, w: 36, speed: 0.25, o: 0.8 },
    { at: 0.0, dy: 0.3, x: 76, w: 34, speed: 0.3, o: 0.8, flip: 1 },
    { at: 0.17, dy: 0, x: 64, w: 46, speed: 0.4, o: 0.75 },
    { at: 0.3, dy: 0, x: -8, w: 44, speed: 0.36, o: 0.7, flip: 1 },
    { at: 0.46, dy: 0, x: 68, w: 42, speed: 0.4, o: 0.65, flip: 1 },
    { at: 0.62, dy: 0, x: -4, w: 40, speed: 0.4, o: 0.6 },
    { at: 0.78, dy: 0, x: 66, w: 40, speed: 0.38, o: 0.5 },
    { at: 0.0, dy: 0.98, x: -26, w: 62, speed: 1.2, o: 1, near: 1 },
    { at: 0.0, dy: 1.02, x: 64, w: 62, speed: 1.3, o: 1, near: 1, flip: 1 },
    { at: 0.13, dy: 0, x: 30, w: 86, speed: 1.7, o: 0.95, near: 1 },
  ] : [
    { at: 0.0, dy: 0.3, x: 6, w: 46, speed: 0.22, o: 0.75 },
    { at: 0.0, dy: 0.02, x: 62, w: 40, speed: 0.3, o: 0.8, flip: 1 },
    { at: 0.16, dy: 0, x: 78, w: 44, speed: 0.4, o: 0.75 },
    { at: 0.24, dy: 0, x: 2, w: 38, speed: 0.34, o: 0.7, flip: 1 },
    { at: 0.4, dy: 0, x: 70, w: 50, speed: 0.42, o: 0.65, flip: 1 },
    { at: 0.56, dy: 0, x: -6, w: 46, speed: 0.4, o: 0.6 },
    { at: 0.7, dy: 0, x: 66, w: 42, speed: 0.38, o: 0.5 },
    { at: 0.0, dy: 0.98, x: -20, w: 70, speed: 1.22, o: 1, near: 1 },
    { at: 0.0, dy: 1.08, x: 40, w: 84, speed: 1.38, o: 1, near: 1, flip: 1 },
    { at: 0.235, dy: 0, x: -34, w: 92, speed: 1.6, o: 0.95, near: 1, flip: 1 },
    { at: 0.262, dy: 0, x: 48, w: 88, speed: 1.75, o: 0.95, near: 1 },
    { at: 0.43, dy: 0, x: 64, w: 70, speed: 1.6, o: 0.8, near: 1 },
    { at: 0.6, dy: 0, x: -30, w: 84, speed: 1.6, o: 0.85, near: 1, flip: 1 },
  ];
  const clouds = CLOUDS.map((c) => {
    const el = new Image();
    el.src = "assets/trip/cloud.webp";
    el.alt = "";
    el.className = "cloud";
    el.style.opacity = c.o;
    sky[c.near ? "near" : "far"].append(el);
    return { ...c, el };
  });
  function moveClouds(y, t) {
    const way = groundY - vh;
    for (const c of clouds) {
      const w = Math.max((W * c.w) / 100, small ? (c.near ? 520 : 280) : 0), h = w * 0.565;
      const speed = calm ? 1 : c.speed;
      const top = (c.at ? vh * 0.5 + (c.at * way - y) * speed : vh * c.dy - y * speed) - h / 2;
      const off = top > vh + 60 || top < -h - 60;
      if (off !== c.off) { c.el.style.visibility = off ? "hidden" : "visible"; c.off = off; }
      if (off) continue;
      const x = (W * c.x) / 100 + Math.sin(t * 0.05 + c.x) * W * 0.018;
      c.el.style.width = w + "px";
      c.el.style.transform = `translate3d(${x.toFixed(1)}px,${top.toFixed(1)}px,0)${c.flip ? " scaleX(-1)" : ""}`;
    }
  }

  // ---------- seeds ----------
  const rand = (a, b) => a + Math.random() * (b - a);
  function seedPicture(blur) {
    const c = document.createElement("canvas");
    c.width = 240; c.height = 320;
    const s = c.getContext("2d");
    if (blur) s.filter = `blur(${blur}px)`;
    s.translate(120, 118);
    s.lineCap = "round";
    s.strokeStyle = "rgba(196,178,142,.95)"; s.lineWidth = 2.2;
    s.beginPath(); s.moveTo(0, 0); s.quadraticCurveTo(5, 70, 0, 136); s.stroke();
    for (let i = 0; i < 96; i++) {
      const a = -Math.PI / 2 + ((i / 95) - 0.5) * 3.0 + rand(-0.04, 0.04), l = rand(82, 108);
      const ex = Math.cos(a) * l, ey = Math.sin(a) * l * 0.72 - 8;
      s.strokeStyle = `rgba(255,255,255,${rand(0.5, 0.95)})`; s.lineWidth = rand(0.9, 1.7);
      s.beginPath(); s.moveTo(0, 0); s.quadraticCurveTo(ex * 0.55, ey * 0.75, ex, ey); s.stroke();
    }
    s.fillStyle = "#9A7A4C";
    s.beginPath(); s.moveTo(0, 132); s.quadraticCurveTo(8, 152, 1, 182); s.quadraticCurveTo(-7, 152, 0, 132); s.fill();
    return c;
  }
  const seedSharp = seedPicture(0), seedSoft = seedPicture(5);
  let drifters = [], blown = [];
  function makeSeeds() {
    drifters = Array.from({ length: (small ? 9 : 22) - (answers ? (small ? 3 : 8) : 0) }, (_, i) => {
      const d = i % 6 === 0 ? rand(1.5, 1.9) : rand(0.45, 1.15);
      return { d, x: Math.random(), y: Math.random(), p: rand(0, 6.3), size: d * (small ? 46 : 62), vx: 0, dx: 0 };
    });
    blown = Array.from({ length: small ? 12 : 30 }, (_, i) => ({ a: rand(-2.9, 0.5), t0: (i / (small ? 12 : 30)) * 11, p: rand(0, 6.3), k: rand(0.6, 1.15), wait: i }));
  }
  function drawSeed(pic, x, y, size, rot, alpha) {
    if (alpha <= 0.01) return;
    const c = Math.cos(rot) * dpr, s = Math.sin(rot) * dpr;
    g.setTransform(c, s, -s, c, x * dpr, (y - boxTop) * dpr);
    g.globalAlpha = alpha;
    g.drawImage(pic, -size / 2, -size * 0.5, size, size * 1.333);
  }
  // Moving the pointer makes a breeze
  const breeze = { x: -999, y: -999, vx: 0 };
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    breeze.vx = clamp(breeze.vx + (e.clientX - (breeze.x < 0 ? e.clientX : breeze.x)) * 0.05, -9, 9);
    breeze.x = e.clientX; breeze.y = e.clientY;
  }, { passive: true });

  // ---------- drawing ----------
  let boxTop = 0;
  const swayAt = (y, t) => (calm ? 0 : Math.sin(t * 0.55 + y * 0.0021) * (small ? 4 : 9) * clamp((endY - y) / 900));
  const put = (x, y, rot, sx, sy) => {
    const c = Math.cos(rot) * dpr, s = Math.sin(rot) * dpr;
    g.setTransform(c * sx, s * sx, -s * sy, c * sy, x * dpr, (y - boxTop) * dpr);
  };
  function draw(y, t) {
    boxTop = clamp(y - (boxH - vh) / 2, 0, trip.offsetHeight - boxH);
    cv.style.transform = `translate3d(0,${boxTop}px,0)`;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, cv.width, cv.height);
    const lo = boxTop - 60, hi = boxTop + boxH + 60;

    // leaves, behind the stalk
    for (const l of leaves) {
      if (l.y < lo - 500 || l.y > hi + 400) continue;
      const open = calm ? 1 : ease((y + vh * (services ? 1.36 : 1.02) - l.y) / (vh * 0.5));
      if (open <= 0) continue;
      const w = l.w * lerp(0.3, 1, open), h = w * (500 / 1300);
      const wob = calm ? 0 : Math.sin(t * 0.8 + l.i * 1.7) * 0.018;
      const rot = lerp(-1.25, l.tilt, open) + wob;
      put(restX(l.y) + swayAt(l.y, t), l.y, rot * -l.side * -1, l.side, lerp(0.55, 1, open));
      g.globalAlpha = clamp(open * 4);
      g.drawImage(img.leaf, 0, -h * 0.565, w, h);
    }

    g.globalAlpha = 1;

    // the stalk: short slices laid along the curve. It turns slowly as you travel
    const turn = calm ? 0 : y * 0.35;
    const from = clamp(Math.floor((lo - topY) / 6), 0, path.length - 1), to = clamp(Math.ceil((hi - topY) / 6), 0, path.length - 1);
    let lastUx = 0;
    for (let i = from; i < to; i++) {
      const a = path[i], b = path[i + 1];
      const ax = a.x + swayAt(a.y, t), bx = b.x + swayAt(b.y, t);
      const dx = bx - ax, dy = b.y - a.y, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      g.setTransform(uy * dpr, -ux * dpr, ux * dpr, uy * dpr, ax * dpr, (a.y - boxTop) * dpr);
      g.drawImage(img.stalk, 0, (a.u + turn) % TILE, 300, b.u - a.u + 2, -a.w / 2, 0, a.w, len + 1.2 + a.w * 0.5 * Math.abs(ux - lastUx));
      lastUx = ux;
    }
    if (endY < hi + 60) {               // melt the end into the root in the picture
      g.setTransform(dpr, 0, 0, dpr, 0, -boxTop * dpr);
      const melt = g.createLinearGradient(0, endY - 70, 0, endY - 8);
      melt.addColorStop(0, "rgba(0,0,0,0)"); melt.addColorStop(1, "#000");
      g.globalCompositeOperation = "destination-out";
      g.fillStyle = melt;
      g.fillRect(0, endY - 70, W, 120);
      g.globalCompositeOperation = "source-over";
    }

    // flower, its stem fading into the stalk
    if (flower.w && flower.y < hi && flower.y + flower.h > lo) {
      const fy = flower.y + flower.h * 0.88, open = calm ? 1 : ease((y + vh * 1.05 - fy) / (vh * 0.55));
      const k = lerp(0.45, 1, open);
      put(restX(fy) + swayAt(fy, t), fy, (1 - open) * 0.5 + (calm ? 0 : Math.sin(t * 0.7) * 0.015), k, k);
      g.globalAlpha = clamp(open * 4);
      g.drawImage(img.flower, -flower.w * 0.655, -flower.h * 0.88, flower.w, flower.h);
    }
    g.globalAlpha = 1;

    // the dandelion
    if (puff.y + puff.h > lo) {
      const bx = puff.x + puff.w * 0.4955 + swayAt(topY, t);
      put(bx, topY, (calm ? 0 : Math.sin(t * 0.55 + 0.5) * 0.022) - lean, 1, 1);
      g.drawImage(img.puff, -puff.w * 0.4955, -puff.h * 0.79, puff.w, puff.h);
    }

    if (!calm) seeds(y, t);
  }
  function seeds(y, t) {
    const gone = clamp(y / (vh * 0.8));
    // blown off the dandelion
    if (puff.y + puff.h * 3 > boxTop) {
      const cx = puff.x + puff.w * 0.495 - Math.sin(lean) * puff.h * 0.36, cy = topY - Math.cos(lean) * puff.h * 0.36, r = puff.w * 0.36;
      for (const s of blown) {
        const share = clamp((lerp(small ? 5 : 10, blown.length + 1, gone) - s.wait) * 0.8);
        const n = (((t + s.t0) % 11) + 11) % 11, k = n / 11;
        const x = cx + Math.cos(s.a) * r - k * k * puff.w * 1.25 * s.k - n * 9 + Math.sin(n * 1.3 + s.p) * 16;
        const yy = cy + Math.sin(s.a) * r * 0.95 - Math.sin(k * Math.PI) * puff.h * 0.1 * s.k + k * k * puff.h * 0.62 * s.k;
        const size = puff.w * 0.085 * s.k * lerp(0.8, 1.15, k);
        drawSeed(seedSharp, x, yy, size, s.a * 0.3 * (1 - k) + Math.sin(n * 1.1 + s.p) * 0.28, share * clamp(n * 1.2) * clamp((1 - k) * 5));
      }
    }
    // falling alongside you
    const start = clamp((y - vh * 0.25) / (vh * 0.6)), thin = 1 - 0.55 * clamp((y - vh * 3) / (vh * 2));
    const H = vh + 260;
    breeze.vx *= 0.94;
    drifters.forEach((s, i) => {
      const vy = ((((s.y * H + t * 13 * s.d - y * s.d * 0.5) % H) + H) % H) - 130;
      const near = Math.hypot(s.x * W + s.dx - breeze.x, vy - breeze.y) < 240;
      if (near) s.vx += breeze.vx * 0.06;
      s.vx *= 0.97; s.dx = (s.dx + s.vx) * 0.995;
      const x = s.x * W + s.dx + Math.sin(t * 0.4 * s.d + s.p) * 34, py = y + vy;
      const a = start * clamp((thin * drifters.length - i) * 0.7) * clamp((groundY - 30 - py) / 120) * (s.d > 1.4 ? 0.75 : 0.95);
      drawSeed(s.d > 1.4 ? seedSoft : seedSharp, x, py, s.size, Math.sin(t * 0.7 + s.p) * 0.3 + s.vx * 0.05, a);
    });
    g.globalAlpha = 1;
  }

  // ---------- the big words ----------
  const wordEls = words ? [...words.querySelectorAll("span, p")] : [];
  function placeWords() {
    if (!words) return;
    const b = rectIn(words), y = scrollY;
    const p = calm ? 1 : (y - b.y + vh * 0.35) / Math.max(1, b.h - vh * 0.75);
    wordEls.forEach((el, i) => {
      const k = calm ? 1 : ease((p - i * 0.1) / 0.28);
      if (k === el._k) return;
      el._k = k;
      el.style.opacity = k.toFixed(3);
      el.style.filter = k < 1 ? `blur(${((1 - k) * 16).toFixed(1)}px)` : "none";
      el.style.transform = k < 1 ? `translate3d(${((1 - k) * (i % 2 ? 60 : -60)).toFixed(1)}px,${((1 - k) * 70).toFixed(1)}px,0)` : "none";
    });
  }

  // ---------- running ----------
  let lenis = null, clock = 0, last = 0, ready = false, lastY = -1;
  function frame(now) {
    requestAnimationFrame(frame);
    if (lenis) lenis.raf(now);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!ready) return;
    const y = clamp(scrollY, 0, trip.offsetHeight);
    const moving = !calm && !paused;
    if (moving) clock += dt;
    if (!moving && y === lastY) return;
    lastY = y;
    if (y < endY + vh) draw(y, clock);
    moveClouds(y, clock);
    placeWords();
  }
  const refresh = () => { measure(); lastY = -1; };

  // Links on the page travel down the stalk instead of jumping
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || !lenis || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const target = a.hash === "#top" || a.hash === "" ? 0 : document.querySelector(a.hash);
    if (target === null) return;
    e.preventDefault();
    const far = Math.abs((target ? target.getBoundingClientRect().top : -scrollY)) / innerHeight;
    lenis.scrollTo(target, { offset: target ? -70 - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) : 0, duration: clamp(0.7 + far * 0.2, 0.8, 2.6), easing: (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2) });
    if (target) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
    history.pushState(null, "", a.hash || "#top");
  });

  const pauseBtn = document.getElementById("pause-motion");
  if (pauseBtn && !calm) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      document.body.classList.toggle("paused", paused);
      pauseBtn.textContent = paused ? "Play motion" : "Pause motion";
    });
  }

  if (window.Lenis && !calm) {
    document.documentElement.classList.add("smooth");
    lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
  }
  const load = (name) => new Promise((ok, bad) => {
    const i = new Image();
    i.onload = () => { img[name] = i; ok(); };
    i.onerror = bad;
    i.src = `assets/trip/${name}.webp`;
  });
  makeSeeds();
  measure();
  requestAnimationFrame(frame);
  Promise.all(["puff", "stalk", "leaf", "flower"].map(load)).then(() => {
    measure();
    ready = true;
    trip.classList.add("ready");
  }).catch(() => { /* the words, sky and soil still work without the plant */ });
  let lastW = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth !== lastW) { lastW = innerWidth; makeSeeds(); }
    refresh();
  });
  new ResizeObserver(refresh).observe(trip);
  if (document.fonts) document.fonts.ready.then(refresh);
  calmQuery.addEventListener("change", () => location.reload());
})();
