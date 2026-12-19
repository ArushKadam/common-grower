// Headings and example screens arrive as you reach them
const arrive = new IntersectionObserver((list) => {
  for (const s of list) if (s.isIntersecting) { s.target.classList.add("in"); arrive.unobserve(s.target); }
}, { threshold: 0.2 });
document.querySelectorAll(".rise, .shot").forEach((el) => {
  // a phone's top and bottom bars are there from the start; only the messages take turns
  [...el.querySelectorAll(".r")].filter((line) => !line.closest(".i-top, .i-bar")).forEach((line, i) => line.style.setProperty("--n", i));
  arrive.observe(el);
});

// Thin lines draw across as you reach them
const drawLine = new IntersectionObserver((list) => {
  list.filter((s) => s.isIntersecting).forEach((s, i) => {
    s.target.style.setProperty("--n", i);
    s.target.classList.add("drawn");
    drawLine.unobserve(s.target);
  });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".ruled, .asks details").forEach((el) => drawLine.observe(el));

// The Google page fills in piece by piece: first result, questions, business card, second result
const serp = document.querySelector(".serp");
if (serp) {
  const parts = [...serp.querySelectorAll(".hit:not(.hit--two), .paa > *"), serp.querySelector(".side"), serp.querySelector(".hit--two")];
  const home = serp.closest(".stage"); // on Home the business card is there from the start
  parts.filter((el) => !home || !el.matches(".side")).forEach((el) => el.classList.add("st"));
  parts.filter((el) => el.offsetParent).forEach((el, i) => el.style.setProperty("--n", i));
  // Home: the first result, then the rest 80ms later
  if (home) parts.forEach((el) => el.style.setProperty("--d", el.matches(".hit:not(.hit--two)") ? 0 : 80));
  else requestAnimationFrame(() => requestAnimationFrame(() => serp.classList.add("play")));
}

// Menu bar: gets slimmer after 60px
const bar = document.querySelector(".bar");
const paintBar = () => bar.classList.toggle("stuck", scrollY > 60);

// Home page: the first screen and the Google search under it are ordinary sections. The search types itself
// each time its section comes into view
const stage = document.querySelector(".stage");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
if (stage) {
  const seen = stage.querySelector(".seen"), slot = stage.querySelector(".slot");

  // The search: types the words, presses the magnifying glass, loads, then shows the results
  const WORDS = "roofer near me", TYPE_FROM = -20, PER_LETTER = 50, PRESS = 800, RESULTS = 1000, END = 1450; // in milliseconds; END leaves time for the results to settle
  const query = serp.querySelector(".goog__q span"), address = serp.querySelector(".addr__url span"), title = serp.querySelector(".tab span");
  let state = "empty", frame = 0, inView = 0; // state: empty, running or done. inView: how much of the section is on screen
  const say = (text) => {
    query.textContent = text;
    address.textContent = text ? "google.com/search?q=" + text.replaceAll(" ", "+") : "google.com";
    title.textContent = text === WORDS ? WORDS + " - Google Search" : "Google";
    serp.classList.toggle("empty", !text);
  };
  const reset = () => {
    cancelAnimationFrame(frame);
    state = "empty";
    serp.classList.remove("play", "press", "load", "warm");
    serp.classList.add("typing");
    seen.classList.add("waiting"); // "You show up." lights up with the results
    say("");
  };
  const finish = () => {
    cancelAnimationFrame(frame);
    state = "done";
    say(WORDS);
    serp.classList.remove("typing", "press", "load", "warm");
    serp.classList.add("play");
    seen.classList.remove("waiting");
    watch();
  };
  const search = () => {
    if (still()) return finish();
    reset();
    state = "running";
    const from = performance.now();
    let typed = 0;
    const step = (now) => {
      const t = now - from;
      const letters = Math.min(WORDS.length, Math.max(0, Math.floor((t - TYPE_FROM) / PER_LETTER)));
      if (letters !== typed) say(WORDS.slice(0, (typed = letters)));
      if (t >= PRESS && !serp.classList.contains("press")) {
        serp.classList.remove("typing");
        serp.classList.add("press", "load");
      }
      if (t >= RESULTS && !serp.classList.contains("play")) {
        serp.classList.add("play", "warm");
        seen.classList.remove("waiting");
      }
      if (t < END) frame = requestAnimationFrame(step);
      else finish();
    };
    frame = requestAnimationFrame(step);
  };
  // Plays each time the section comes into view. Goes back to empty only once it is fully
  // out of sight, and never in the middle of a search
  const still = () => calm.matches;
  const watch = () => {
    if (state === "running") return;
    if (still()) { if (state !== "done") finish(); return; }
    if (state === "empty" && inView >= 0.35) search();
    else if (state === "done" && !inView) reset();
  };
  if (calm.matches) finish();
  else reset();
  new IntersectionObserver((list) => {
    const s = list[list.length - 1], part = s.intersectionRect.height / innerHeight;
    // a section taller than the screen counts once it fills half of the screen
    inView = s.isIntersecting ? Math.max(s.intersectionRatio, part >= 0.5 ? 0.35 : 0.01) : 0;
    watch();
  }, { threshold: [0, 0.1, 0.2, 0.35, 0.5] }).observe(seen);
  // Leaving for another page and coming back with the Back button starts clean
  addEventListener("pagehide", () => { if (!still()) reset(); });
  addEventListener("pageshow", (e) => { if (e.persisted) watch(); });
  calm.addEventListener("change", watch);
  // the roofer's website in the business card has the shape of the visitor's screen (on phones)
  const shape = () => slot.style.setProperty("--screen", innerWidth / innerHeight);
  addEventListener("resize", shape);
  shape();
}
addEventListener("scroll", paintBar, { passive: true });
paintBar();

// Screens that play each time they come into view. They go back to the start only once they
// are fully out of sight, never in the middle and never on a loop. The steps are in the CSS
const replays = (el, length) => {
  let seen = 0, busy = 0;
  const reset = () => {
    clearTimeout(busy);
    busy = 0;
    el.classList.remove("run");
  };
  const check = () => {
    if (busy) return;
    if (!seen) reset();
    else if (seen >= 0.35 && !el.classList.contains("run")) {
      el.classList.add("run");
      busy = setTimeout(() => { busy = 0; check(); }, length);
    }
  };
  el.classList.add("live");
  new IntersectionObserver((list) => {
    const s = list[list.length - 1];
    seen = s.isIntersecting ? Math.max(s.intersectionRatio, 0.01) : 0;
    check();
  }, { threshold: [0, 0.35] }).observe(el);
  // Coming back with the Back button starts it again
  addEventListener("pagehide", reset);
  addEventListener("pageshow", (e) => e.persisted && check());
};
// The map: pin, verified badge, stars, then the two profiles check off
document.querySelectorAll(".shot--map").forEach((map) => replays(map, 1350));
// The late-night texts: question, typing dots, reply, yes, booked
document.querySelectorAll(".shot--night").forEach((phone) => replays(phone, 2450));
// The ChatGPT answer streams in word by word, so each word gets a number
document.querySelectorAll(".shot--chat").forEach((chat) => {
  let n = 0;
  const split = (node) => {
    for (const kid of [...node.childNodes]) {
      if (kid.nodeType === 1) {
        if (kid.matches("li")) kid.style.setProperty("--w", n);
        split(kid);
      } else if (kid.nodeType === 3) {
        kid.replaceWith(...kid.data.split(/(\s+)/).filter(Boolean).map((part) => {
          if (!part.trim()) return part;
          const word = document.createElement("span");
          word.className = "w";
          word.textContent = part;
          word.style.setProperty("--w", n++);
          return word;
        }));
      }
    }
  };
  chat.querySelectorAll(".ai p, .ai ul").forEach(split);
  replays(chat, 1900);
});

// The search on Home's first screen (the menu's "Free check") plays an example until someone clicks in: tangerine marks
// what to do next, a pointer clicks each box, "roofing" and "your area" type themselves, it presses the button, the
// example searches open under the box (on top of the map, so nothing moves) and it passes over each one without
// clicking, then clears so the boxes are ready to type in. It plays once per visit: never again while the visitor stays
// on the page, only on a fresh load or when they come back to Home. A click, tap or key in the box stops it at once
const pill = document.getElementById("hs-form");
if (pill) {
  const hs = pill.closest(".hs"), go = pill.querySelector(".hs__go"), hand = pill.querySelector(".hs__hand");
  const sample = hs.querySelector(".hs__sample"), rows = [...sample.querySelectorAll("li p")], real = document.getElementById("hs-pop");
  const boxes = [pill.elements.service, pill.elements.town];
  const around = (box) => box.closest(".hs__in");
  const typed = (box) => around(box).querySelector(".hs__ink span");
  let showing = false, sent = false, rested = false, rest = 0, run = 0, again = 0, inView = false, touched = false, played = false;
  const mark = (next) => [...boxes.map(around), go].forEach((el) => el.classList.toggle("next-up", el === next));
  const guide = () => {
    if (showing) return;
    const empty = boxes.find((box) => !box.value.trim());
    const here = boxes.find((box) => box === document.activeElement);
    // stay with the box being typed in until there is a short rest
    if (empty) mark(around(here && !rested ? here : empty));
    else mark(sent ? null : go);
  };
  const stop = () => {
    showing = false;
    run++; // ends a round that is still typing
    hs.classList.remove("showing");
    hand.classList.remove("on", "press");
    rows.forEach((row) => row.classList.remove("over"));
    sample.hidden = true;
    boxes.forEach((box) => { typed(box).textContent = ""; });
    guide();
  };
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const reach = (el, inset = 48, down = 0.45) => {
    const to = el.getClientRects()[0], from = pill.getBoundingClientRect();
    hand.style.transform = `translate(${to.right - from.left - inset}px, ${to.top - from.top + to.height * down}px)`;
  };
  const landed = async () => {
    await Promise.allSettled(hand.getAnimations().map((glide) => glide.finished));
    await wait(120);
  };
  const show = async () => {
    const mine = ++run, over = () => mine !== run;
    showing = played = true;
    hs.classList.add("showing");
    if (!hand.style.transform) {
      // the first time, it starts at the button instead of flying in from the corner
      hand.style.transition = "none";
      reach(go, 30, 0.62);
      hand.getBoundingClientRect();
      hand.style.transition = "";
    }
    for (const el of [...boxes, go]) {
      // glide there, then click. Only the click moves the tangerine on
      hand.classList.add("on");
      el === go ? reach(go, 30, 0.62) : reach(around(el));
      await landed();
      if (over()) return;
      hand.classList.add("press");
      mark(el === go ? go : around(el));
      await wait(160);
      if (over()) return;
      if (el === go) break;
      await wait(260);
      if (over()) return;
      hand.classList.remove("press");
      for (const letter of el.dataset.ex) {
        typed(el).textContent += letter;
        await wait(90);
        if (over()) return;
      }
      await wait(350);
      if (over()) return;
    }
    sample.hidden = false;
    await wait(500);
    if (over()) return;
    hand.classList.remove("press");
    mark(null);
    await wait(400);
    if (over()) return;
    for (const row of rows) {
      const words = document.createRange(); // the first line of it, when it wraps on phones
      words.selectNodeContents(row.querySelector(".hs__q"));
      reach(words, 22, 0.6);
      await landed();
      if (over()) return;
      row.classList.add("over");
      await wait(900);
      row.classList.remove("over");
      if (over()) return;
    }
    await wait(500);
    if (over()) return;
    stop();
  };
  const begin = () => {
    clearTimeout(again);
    if (inView && !played && !showing && !touched && !calm.matches && real.hidden && boxes.every((box) => !box.value)) show();
  };
  const hands = () => { touched = true; clearTimeout(again); };
  pill.addEventListener("focusin", () => { hands(); rested = false; showing ? stop() : guide(); });
  // a press anywhere in the box, the button included, ends it before focus moves
  pill.addEventListener("pointerdown", () => { hands(); if (showing) stop(); });
  pill.addEventListener("focusout", () => setTimeout(guide));
  pill.addEventListener("input", () => {
    sent = rested = false;
    showing ? stop() : guide();
    clearTimeout(rest);
    rest = setTimeout(() => { rested = true; guide(); }, 900);
  });
  pill.addEventListener("submit", () => { sent = boxes.every((box) => box.value.trim()); showing ? stop() : guide(); });
  // the browser may put earlier words back. Coming back to Home with Back or Forward is a new visit, so it plays again
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      if (showing) stop();
      played = touched = sent = false;
      clearTimeout(again);
      if (inView) again = setTimeout(begin, 900);
      return;
    }
    showing && boxes.some((box) => box.value) ? stop() : guide();
  });
  sample.addEventListener("click", () => boxes[0].focus());
  // it starts once the box is in view (after a short beat on the first screen), and stops for good if it goes out of sight
  new IntersectionObserver((list) => {
    if (!list[list.length - 1].isIntersecting) return;
    inView = true;
    clearTimeout(again);
    again = setTimeout(begin, 900);
  }, { threshold: 0.6 }).observe(pill);
  new IntersectionObserver((list) => {
    if (list[list.length - 1].isIntersecting) return;
    inView = false;
    if (showing) stop();
  }).observe(hs);
  guide();
}

// Pricing on Home: phones and small tablets show one plan at a time, picked with the pills on top.
// "See full feature list" opens the long lists in all three plans at once
const tiers = document.getElementById("tiers");
if (tiers) {
  const tabList = document.querySelector(".tabs-plans"), tabs = [...tabList.querySelectorAll("[role=tab]")];
  const cards = [...tiers.querySelectorAll(".tier")], narrow = matchMedia("(max-width: 860px)");
  const pick = (tab, focus) => {
    tabs.forEach((t, i) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      cards[i].classList.toggle("on", on);
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t) => t.addEventListener("click", () => pick(t)));
  tabList.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement), n = tabs.length;
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key];
    if (i < 0 || to === undefined) return;
    e.preventDefault();
    pick(tabs[to % n], true);
  });
  // the cards are tab panels only while the pills show
  const fit = () => {
    tabList.hidden = !narrow.matches;
    tiers.classList.toggle("tabbed", narrow.matches);
    cards.forEach((c, i) => {
      if (narrow.matches) { c.setAttribute("role", "tabpanel"); c.setAttribute("aria-labelledby", tabs[i].id); }
      else { c.removeAttribute("role"); c.setAttribute("aria-labelledby", c.querySelector("h3").id); }
    });
  };
  narrow.addEventListener("change", fit);
  fit();
  const more = document.querySelector(".tiers__toggle");
  more.hidden = false;
  tiers.classList.add("short");
  more.addEventListener("click", () => {
    const open = more.getAttribute("aria-expanded") !== "true";
    more.setAttribute("aria-expanded", String(open));
    tiers.classList.toggle("short", !open);
    more.querySelector("span").textContent = open ? "Hide full feature list" : "See full feature list";
  });
}

// Christmas sale: snow falling behind the plans (SALE in build.js). Small crisp flakes, a few six-armed
// ones and soft bokeh dots. It runs only while Pricing is on screen; less motion gets one still frame
const snowCanvas = document.querySelector(".snowfall");
const snowCtx = snowCanvas && snowCanvas.getContext("2d");
if (snowCtx) {
  const box = snowCanvas.parentElement, TAU = Math.PI * 2;
  // each kind is drawn once on a little canvas, then stamped. A faint grey rim keeps white readable on grey
  const sprite = (size, draw) => {
    const c = document.createElement("canvas"), s = Math.ceil(size * 2 + 4);
    c.width = c.height = s * 2;
    const g = c.getContext("2d");
    g.scale(2, 2); g.translate(s / 2, s / 2); draw(g);
    return { c, s };
  };
  const dot = (r) => sprite(r, (g) => {
    g.fillStyle = "rgba(81,87,94,.3)"; g.beginPath(); g.arc(0, .4, r + .8, 0, TAU); g.fill();
    g.fillStyle = "#FFFFFF"; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
  });
  const star = (r) => sprite(r, (g) => {
    const arms = (w, col) => {
      g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = i * TAU / 6, x = Math.cos(a), y = Math.sin(a);
        g.moveTo(0, 0); g.lineTo(x * r, y * r);
        const bx = x * r * .55, by = y * r * .55, s = r * .3;
        g.moveTo(bx, by); g.lineTo(bx + Math.cos(a + .7) * s, by + Math.sin(a + .7) * s);
        g.moveTo(bx, by); g.lineTo(bx + Math.cos(a - .7) * s, by + Math.sin(a - .7) * s);
      }
      g.stroke();
    };
    arms(2.6, "rgba(81,87,94,.28)"); arms(1.3, "#FFFFFF");
  });
  const bokeh = (r) => sprite(r, (g) => {
    g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
    g.strokeStyle = "rgba(130,139,147,.22)"; g.lineWidth = 1; g.stroke();
  });
  const KINDS = {
    dot: [1.2, 1.7, 2.2, 2.8].map(dot),
    star: [4.5, 6].map(star),
    bokeh: [9, 14, 20].map(bokeh),
  };
  let w = 0, h = 0, flakes = [], seen = false, raf = 0, last = 0;
  const make = (top) => {
    const roll = Math.random(), kind = roll < .08 ? "bokeh" : roll < .22 ? "star" : "dot";
    const list = KINDS[kind], sp = list[Math.floor(Math.random() * list.length)];
    const fall = kind == "bokeh" ? 8 + Math.random() * 10 : 18 + sp.s * 2.2 + Math.random() * 14;
    return { sp, kind, x: Math.random() * w, y: top ? -sp.s : Math.random() * h, vy: fall,
      sway: 6 + Math.random() * 14, f: .4 + Math.random() * .7, ph: Math.random() * TAU,
      rot: Math.random() * TAU, vr: (Math.random() - .5) * .6, a: kind == "bokeh" ? .55 + Math.random() * .3 : 1 };
  };
  const fit = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = box.clientWidth; h = box.clientHeight;
    snowCanvas.width = Math.round(w * dpr); snowCanvas.height = Math.round(h * dpr);
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(150, Math.round(w * h / 8500));
    flakes = Array.from({ length: n }, () => make(false));
    paint(0);
  };
  const paint = (t) => {
    snowCtx.clearRect(0, 0, w, h);
    for (const p of flakes) {
      const x = p.x + Math.sin(t * p.f + p.ph) * p.sway, half = p.sp.s / 2;
      snowCtx.globalAlpha = p.a;
      if (p.kind == "star") {
        snowCtx.save(); snowCtx.translate(x, p.y); snowCtx.rotate(p.rot + t * p.vr);
        snowCtx.drawImage(p.sp.c, -half, -half, p.sp.s, p.sp.s); snowCtx.restore();
      } else snowCtx.drawImage(p.sp.c, x - half, p.y - half, p.sp.s, p.sp.s);
    }
    snowCtx.globalAlpha = 1;
  };
  const tick = (now) => {
    const dt = Math.min((now - (last || now)) / 1000, .05);
    last = now;
    for (const p of flakes) {
      p.y += p.vy * dt;
      if (p.y - p.sp.s > h) Object.assign(p, make(true));
    }
    paint(now / 1000);
    raf = requestAnimationFrame(tick);
  };
  const run = () => {
    const go = seen && !document.hidden && !calm.matches;
    if (go && !raf) { last = 0; raf = requestAnimationFrame(tick); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(box);
  new ResizeObserver(fit).observe(box);
  document.addEventListener("visibilitychange", run);
  calm.addEventListener("change", run);
}

// "Ask about Growth" under Pricing opens the booking form with the plan filled in
const PLAN = { audit: "I would like the free Visibility Audit.", starter: "I am interested in the Starter plan.", growth: "I am interested in the Growth plan.", dominate: "I am interested in the Dominate plan." }[new URLSearchParams(location.search).get("plan")];
const planBox = document.getElementById("f-msg");
if (PLAN && planBox && !planBox.value) planBox.value = PLAN + " ";


// "Services", "Pricing", "Free check" and "About" open with the same quick fade as the booking page, with no long scroll.
// The fade itself is in the CSS, next to the booking page's
// The logo and the footer's "Home" (#top) fade back to the top the same way, and leave a clean address
const FADES = ["#services", "#pricing", "#free-check", "#about"];
const openAt = (hash) => {
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  if (hash === "#top") {
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
    scrollTo({ top: 0, behavior: "instant" });
  } else {
    if (location.hash !== hash) location.hash = hash;
    document.querySelector(hash).scrollIntoView();
  }
  root.style.scrollBehavior = "";
  // the headings and line on screen are already in place, so nothing arrives a second time after the fade
  for (const el of document.querySelectorAll(".rise, .ruled")) {
    const { top, bottom } = el.getBoundingClientRect();
    if (bottom > 0 && top < innerHeight) el.classList.add("now", el.matches(".rise") ? "in" : "drawn");
  }
  paintBar();
};
if (stage) {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a"), hash = link && link.getAttribute("href");
    if (!(FADES.includes(hash) || hash === "#top") || calm.matches || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (hash === "#top" && !scrollY && !location.hash) return; // already there
    if (document.startViewTransition) document.startViewTransition(() => openAt(hash)).ready.catch(() => {});
    else openAt(hash);
  });
  // coming from another page: be at the section before the first picture of Home is shown
  const { hash } = location;
  if (FADES.includes(hash) && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
    openAt(hash);
    // the fonts can change heights above it, so line it up again unless the visitor has moved on
    const moved = new AbortController();
    for (const act of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(act, () => moved.abort(), { once: true, passive: true, signal: moved.signal });
    const line = () => { if (!moved.signal.aborted) openAt(hash); };
    if (document.fonts) document.fonts.ready.then(line);
    addEventListener("load", () => { line(); setTimeout(() => moved.abort(), 300); });
  }
}
