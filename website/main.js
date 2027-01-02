// Where booking requests are sent
const CONTACT_EMAIL = "arush@marcoseo.com";

// The times visitors can pick on the booking card. These are examples until the owner gives real hours.
// When BOOK_URL is set in build.js, times already busy in the MarcoSEO Google Calendar are hidden. Keep these the same as the top of google-calendar-booking.gs
const BOOKING = {
  times: ["9:00am", "10:00am", "11:30am", "1:00pm", "2:30pm", "4:00pm"],  // Pacific time, on every open day
  days: [1, 2, 3, 4, 5],                    // open days: 0 is Sunday, 1 Monday ... 6 Saturday
  closed: ["2026-12-25", "2027-01-01"],     // days off, as year-month-day
  weeksAhead: 8,                            // how far ahead visitors can book
  length: 30,                               // minutes per call
};

// Phone menu + desktop header dropdowns
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
const drops = [...document.querySelectorAll(".nav-drop")];
const dropTimers = new WeakMap();
function setDrop(drop, open) {
  const btn = drop.querySelector(".nav-drop__tgl");
  const panel = drop.querySelector(".mega");
  drop.classList.toggle("is-open", open);
  if (btn) btn.setAttribute("aria-expanded", String(open));
  if (panel) panel.hidden = !open;
}
function closeDrops(except) {
  drops.forEach((d) => { if (d !== except) setDrop(d, false); });
}
drops.forEach((drop) => {
  const btn = drop.querySelector(".nav-drop__tgl");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = !drop.classList.contains("is-open");
    closeDrops(drop);
    setDrop(drop, open);
  });
  drop.addEventListener("mouseenter", () => {
    if (window.innerWidth <= 900) return;
    clearTimeout(dropTimers.get(drop));
    closeDrops(drop);
    setDrop(drop, true);
  });
  drop.addEventListener("mouseleave", () => {
    if (window.innerWidth <= 900) return;
    dropTimers.set(drop, setTimeout(() => setDrop(drop, false), 140));
  });
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".nav-drop")) closeDrops(null);
});
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.firstElementChild.textContent = open ? "Close" : "Menu";
  if (!open) closeDrops(null);
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) { setMenu(false); closeDrops(null); }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const openDrop = drops.find((d) => d.classList.contains("is-open"));
  if (openDrop) {
    setDrop(openDrop, false);
    const btn = openDrop.querySelector(".nav-drop__tgl");
    if (btn && window.innerWidth > 900) btn.focus();
  }
  if (menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});

// The free search on Home's first screen. Enter runs it and the three searches open in a panel right under the box.
// A screen reader hears that they are ready; the down and up arrows go through them, Escape closes the panel.
// Nothing is sent to us
const heroForm = document.getElementById("hs-form");
if (heroForm) {
  const wrap = heroForm.closest(".hs"), pop = document.getElementById("hs-pop"), live = document.getElementById("hs-live"), err = document.getElementById("hs-err");
  const service = heroForm.elements.service, town = heroForm.elements.town;
  let lastBox = service, asked = "";
  const links = () => [...pop.querySelectorAll("a")];
  const go = heroForm.querySelector(".hs__go");
  go.setAttribute("aria-controls", "hs-pop"); go.setAttribute("aria-expanded", "false");
  const show = (on) => { pop.hidden = !on; wrap.classList.toggle("is-open", on); go.setAttribute("aria-expanded", String(on)); };
  // emptied first, so the same words are read out again on a second search
  const say = (words) => { live.textContent = ""; setTimeout(() => { live.textContent = words; }, 80); };
  heroForm.addEventListener("focusin", (e) => { if (e.target.tagName === "INPUT") lastBox = e.target; });
  heroForm.addEventListener("input", (e) => {
    if (e.target.value.trim()) e.target.removeAttribute("aria-invalid");
    if (!heroForm.querySelector('[aria-invalid="true"]')) err.hidden = true;
    if (!pop.hidden) show(false);                       // the open searches no longer match what is typed
  });
  heroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const s = service.value.trim(), t = town.value.trim();
    for (const [box, v] of [[service, s], [town, t]]) v ? box.removeAttribute("aria-invalid") : box.setAttribute("aria-invalid", "true");
    if (!s || !t) { show(false); err.hidden = false; (s ? town : service).focus(); say(err.textContent); return; }
    err.hidden = true;
    const ask = `Who should I call for ${s} in ${t}?`;
    const searches = {
      google: [`${s} in ${t}`, "https://www.google.com/search?" + new URLSearchParams({ q: `${s} in ${t}` })],
      yelp: [`${s} near ${t}`, "https://www.yelp.com/search?" + new URLSearchParams({ find_desc: s, find_loc: t })],
      chatgpt: [ask, "https://chatgpt.com/?" + new URLSearchParams({ q: ask })],
    };
    for (const [name, [words, link]] of Object.entries(searches)) {
      const a = pop.querySelector(`[data-go="${name}"]`);
      a.href = link;
      a.querySelector(".hs__q").textContent = words;
    }
    asked = `We do ${s} in ${t}. Can you look at how we show up online?`;
    show(true);
    say(`3 searches ready for ${s} in ${t}: Google, Yelp and ChatGPT. Open each one and look for your name. Press Tab or the down arrow to reach them, or Escape to close.`);
  });
  // the booking page picks these words up
  pop.querySelector(".hs__book").addEventListener("click", () => { try { sessionStorage.setItem("asked", asked); } catch {} });
  wrap.addEventListener("keydown", (e) => {
    if (pop.hidden || !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const all = links(), i = all.indexOf(document.activeElement);
    if (e.key === "ArrowDown") all[i < 0 ? 0 : Math.min(i + 1, all.length - 1)].focus();
    else if (i < 0) return;
    else if (e.key === "ArrowUp") (i === 0 ? lastBox : all[i - 1]).focus();
    else all[e.key === "Home" ? 0 : all.length - 1].focus();
    e.preventDefault();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || pop.hidden) return;
    const inside = wrap.contains(document.activeElement);
    show(false); say("Searches closed.");
    if (inside) lastBox.focus();
  });
  document.addEventListener("pointerdown", (e) => { if (!pop.hidden && !wrap.contains(e.target)) show(false); });
}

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
  if (hash === "#top") {
    if (location.hash) history.pushState(null, "", location.pathname + location.search);
    scrollTo({ top: 0, behavior: "instant" });
  } else {
    if (location.hash !== hash) location.hash = hash;
    document.querySelector(hash).scrollIntoView();
  }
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
// Booking form: five questions, one at a time, then "You're booked". Everything is sent from the page to the MarcoSEO inbox.
// With BOOK_URL (build.js) the call goes into the MarcoSEO Google Calendar and the visitor gets an email; otherwise, or if
// that fails, it goes through Web3Forms (FORM_KEY). Without either, Gmail opens in a new tab.
// The Reschedule and Cancel links in that email open book.html?booking=CODE, which turns the card into "change your call"
const form = document.getElementById("call-form");
if (form) {
  const section = form.closest(".contact"), card = document.getElementById("call-card");
  const KEY = section.dataset.key, MEET = section.dataset.meet, BOOK = section.dataset.book;
  let taken = new Set();                    // "2026-12-18 10:00am" for times already busy
  const query = new URLSearchParams(location.search), CODE = BOOK ? query.get("booking") : null;
  let changing = null;                      // the booked call being moved or cancelled: { day, time, first, business, meet }
  const get = (id) => document.getElementById(id);
  const pick = get("call-pick"), cal = pick.querySelector(".cal"), list = pick.querySelector(".pick__list"), days = pick.querySelector(".days");
  const dayLine = get("call-day"), more = get("call-more"), gone = get("call-gone");
  const done = get("call-done"), fail = get("call-fail"), send = get("call-next"), backBtn = get("call-back"), hint = get("call-hint"), extra = get("call-extra");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const last = new Date(today); last.setDate(last.getDate() + BOOKING.weeksAhead * 7);
  const ymd = (d) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  const free = (d) => BOOKING.times.filter((t) => !taken.has(ymd(d) + " " + t));
  const isOpen = (d) => d > today && d <= last && BOOKING.days.includes(d.getDay()) && !BOOKING.closed.includes(ymd(d)) && free(d).length > 0;
  const say = (d, how) => d.toLocaleDateString("en-US", how);
  const LONG = { weekday: "long", month: "long", day: "numeric", year: "numeric" }, SHORT = { weekday: "short", month: "short", day: "numeric" };
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const svg = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const CAM = svg('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>', 2);
  const CAL = svg('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', 2);
  // "9:00am" on a day: its start as a Date, and the end time in words
  const at = (d, t, extra = 0) => { let [, h, m, ap] = t.match(/(\d+):(\d+)(am|pm)/); h = (+h % 12) + (ap === "pm" ? 12 : 0); const x = new Date(d); x.setHours(h, +m + extra, 0, 0); return x; };
  const clock = (x) => x.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).replace(" ", "").toLowerCase();
  let day = new Date(today), time = null;
  do day.setDate(day.getDate() + 1); while (!isOpen(day) && day <= last);
  let view = new Date(day.getFullYear(), day.getMonth(), 1);

  // the next open days as buttons. "See more dates" swaps them for the month
  function drawDays(focus) {
    const next = [];
    for (const d = new Date(today); d <= last && next.length < 6; d.setDate(d.getDate() + 1)) if (isOpen(d)) next.push(new Date(d));
    days.innerHTML = next.map((d) => `<button class="day" type="button" data-day="${ymd(d)}" aria-pressed="${+d === +day}" aria-label="${say(d, { weekday: "long", month: "long", day: "numeric" })}"><small>${say(d, { weekday: "short" })}</small><b>${say(d, { month: "short", day: "numeric" })}</b></button>`).join("");
    if (focus) days.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  }
  days.addEventListener("click", (e) => {
    const b = e.target.closest(".day");
    if (b) pickDay(new Date(b.dataset.day + "T00:00"), () => drawDays(true));
  });
  const pickDay = (d, draw) => { if (+d !== +day) time = null; day = d; draw(); drawTimes(); };
  const wide = (on) => {
    cal.hidden = !on; days.hidden = on;
    more.textContent = on ? "Back to the next few days" : "See more dates";
    // open on the month that holds the last of the days already shown: near the end of a month the rest of it is mostly gone
    if (on) { view = new Date((days.lastElementChild?.dataset.day || ymd(day)) + "T00:00"); view.setDate(1); drawMonth(); } else drawDays();
  };
  more.addEventListener("click", () => { wide(cal.hidden); inView(); });

  // the month of open days
  function drawMonth(focus) {
    const y = view.getFullYear(), m = view.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7, count = new Date(y, m + 1, 0).getDate();
    let h = `<div class="cal__head"><p>${say(view, { month: "long" })} <span>${y}</span></p><div>
      <button class="cal__go" type="button" data-go="-1" aria-label="Previous month"${y === today.getFullYear() && m === today.getMonth() ? " disabled" : ""}>${svg('<path d="M15 6l-6 6 6 6"/>')}</button>
      <button class="cal__go" type="button" data-go="1" aria-label="Next month"${new Date(y, m + 1, 1) > last ? " disabled" : ""}>${svg('<path d="M9 6l6 6-6 6"/>')}</button></div></div>
      <div class="cal__grid">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => `<span class="cal__wd" aria-hidden="true">${w}</span>`).join("")}${"<span></span>".repeat(lead)}`;
    for (let n = 1; n <= count; n++) {
      const d = new Date(y, m, n), on = +d === +day;
      h += isOpen(d)
        ? `<button class="cal__day${on ? " on" : ""}" type="button" data-n="${n}" aria-pressed="${on}" aria-label="${say(d, { weekday: "long", month: "long", day: "numeric" })}" tabindex="-1">${n}</button>`
        : `<span class="cal__day${+d === +today ? " today" : ""}" aria-hidden="true">${n}</span>`;
    }
    cal.innerHTML = h + "</div>";
    // one stop for the Tab key; the arrow keys move between days
    const stop = cal.querySelector("button.cal__day.on") || cal.querySelector("button.cal__day");
    if (stop) stop.tabIndex = 0;
    if (focus) (cal.querySelector(focus + ":not(:disabled)") || cal.querySelector(".cal__go:not(:disabled)"))?.focus({ preventScroll: true });
  }
  function drawTimes() {
    dayLine.textContent = say(day, { weekday: "long", month: "long", day: "numeric" });
    list.innerHTML = free(day).map((t) => `<button class="pick__time" type="button" aria-pressed="${t === time}">${t}</button>`).join("");
    showCall();
  }
  cal.addEventListener("click", (e) => {
    const go = e.target.closest(".cal__go");
    if (go) { view.setMonth(view.getMonth() + +go.dataset.go); drawMonth(`[data-go="${go.dataset.go}"]`); return; }
    const b = e.target.closest("button.cal__day");
    if (b) pickDay(new Date(view.getFullYear(), view.getMonth(), +b.dataset.n), () => drawMonth("button.cal__day.on"));
  });
  cal.addEventListener("keydown", (e) => {
    const b = e.target.closest("button.cal__day");
    if (!b) return;
    const all = [...cal.querySelectorAll("button.cal__day")], i = all.indexOf(b), n = +b.dataset.n;
    const to = { ArrowRight: all[i + 1], ArrowLeft: all[i - 1], Home: all[0], End: all.at(-1),
      ArrowDown: all.find((x) => +x.dataset.n >= n + 7), ArrowUp: all.findLast((x) => +x.dataset.n <= n - 7) };
    if (!(e.key in to)) return;
    e.preventDefault();
    if (to[e.key]) { b.tabIndex = -1; to[e.key].tabIndex = 0; to[e.key].focus(); }
  });
  list.addEventListener("click", (e) => {
    const b = e.target.closest(".pick__time");
    if (!b) return;
    time = b.textContent;
    list.querySelectorAll(".pick__time").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    gone.hidden = true;
    problem("time", false);
    save(); showCall();
    if (changing) askMove(); else advance(e);
  });

  // ---- the questions ----
  const steps = [...form.querySelectorAll(".bq__step")], ids = steps.map((s) => s.dataset.q), dashes = [...form.querySelectorAll(".bq__dashes i")];
  const PART = { help: [0, .5], goal: [0, 1], time: [1, 1], you: [2, .5], email: [2, 1] };   // which of the three dashes a question fills, and how far
  const el = form.elements, picked = (name) => [...form.querySelectorAll(`[name="${name}"]:checked`)].map((i) => i.value);
  const callText = (d, t) => `${say(d, SHORT)} at ${t}`;
  const mailOk = (s) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(s.trim());                    // the same test as the Google script
  // each answer in words; empty while it is not answered
  const answer = {
    help: () => picked("services").join(", "),
    goal: () => picked("main_goal")[0] || "",
    time: () => time ? callText(day, time) : "",
    you: () => el.name.value.trim() && el.business.value.trim() ? `${el.name.value.trim()}, ${el.business.value.trim()}` : "",
    email: () => mailOk(el.email.value) ? el.email.value.trim() : "",
  };
  let now = 0, depth = 0, returnTo = null, finished = false, nudge = 0, sending = false, drawn = 0;

  // the last question repeats the time they picked, with a way to change it
  function showCall() {
    if (!steps.length) return;
    const line = get("call-when");
    line.hidden = !time;
    line.querySelector("b").textContent = time ? `${callText(day, time)}, Pacific time` : "";
  }
  get("call-change").addEventListener("click", () => change("time"));
  // change an earlier answer, then come straight back to the question they left
  function change(id) { const to = ids.indexOf(id); if (to === now) return; if (to < now) returnTo = returnTo ?? now; go(to); }

  // keep the question on screen: below the menu, and with its buttons showing when they fit. A card too tall for the
  // screen lines up on the question instead. It moves no more than it has to
  function inView() {
    const foot = form.querySelector(".bq__foot").getBoundingClientRect().bottom;
    const box = (foot - card.getBoundingClientRect().top < innerHeight - 90 ? card : steps[now]).getBoundingClientRect();
    const top = box.top - document.querySelector(".bar").offsetHeight - 10, low = foot + 14 - innerHeight;
    const by = top < 0 ? top : low > 0 ? Math.min(low, top) : 0;
    if (Math.abs(by) > 4) scrollBy({ top: by, behavior: calm.matches ? "auto" : "smooth" });
  }
  function draw(to, focus = true) {
    const dir = to < now ? "back" : "next";
    now = to;
    clearTimeout(nudge);
    steps.forEach((s, i) => { s.hidden = i !== now; });
    const step = steps[now], id = ids[now], [d, part] = PART[id];
    if (focus) { step.classList.remove("in"); step.dataset.dir = dir; void step.offsetWidth; step.classList.add("in"); }
    dashes.forEach((x, i) => x.style.setProperty("--full", i < d ? 1 : i === d ? part : 0));
    form.dataset.at = id;
    backBtn.hidden = now === 0;
    send.textContent = now === steps.length - 1 ? "Book my call" : "Next";
    fail.hidden = true;
    showCall();
    if (!focus) return;
    drawn = performance.now();
    // typing questions open ready to type; the others start at the question, so it is read out
    const box = [...step.querySelectorAll(".field input[required]")].find((i) => !i.value.trim());
    (box || step.querySelector(".bq__h")).focus({ preventScroll: true });
    requestAnimationFrame(inView);
  }
  // every question gets its own step in the browser's history, so the phone's back button goes back one question
  function go(to) {
    depth++;
    history.pushState({ q: to, d: depth }, "");
    draw(to);
  }
  function next() {
    if (!valid(ids[now], true)) return;
    const to = returnTo !== null && returnTo > now ? returnTo : now + 1;
    if (to === returnTo) returnTo = null;
    go(to);
  }
  // a tap on a single answer moves on by itself, after a beat to see it selected. From the keyboard, Next or Enter does
  function advance(e) {
    clearTimeout(nudge);
    if (e.detail) nudge = setTimeout(next, calm.matches ? 0 : 220);
    else inView();
  }
  backBtn.addEventListener("click", () => {
    clearTimeout(nudge);
    if (depth) history.back(); else { returnTo = null; history.replaceState({ q: now - 1, d: 0 }, ""); draw(now - 1); }
  });
  addEventListener("popstate", (e) => {
    if (typeof e.state?.q !== "number" || changing || CODE) return;            // another link on the page, not a question
    depth = e.state.d;
    if (finished) { requestAnimationFrame(() => card.scrollIntoView({ block: card.offsetHeight < innerHeight - 100 ? "center" : "start", behavior: "instant" })); return; }
    if (returnTo !== null && e.state.q >= returnTo) returnTo = null;
    if (e.state.q !== now) draw(Math.min(e.state.q, reach()));
  });
  // the furthest question they can be on: the first one without an answer
  const reach = () => { const i = ids.findIndex((id) => !answer[id]()); return i < 0 ? ids.length - 1 : i; };

  // one line under the question when an answer is missing
  function problem(id, on) {
    const line = get("e-" + id);
    if (!line || !steps[ids.indexOf(id)].contains(line)) return;
    line.hidden = !on;
    steps[ids.indexOf(id)].classList.toggle("is-bad", on);
  }
  function check(input) {
    const ok = input.type === "email" ? mailOk(input.value) : input.value.trim() !== "";
    input.setAttribute("aria-invalid", String(!ok));
    get(input.getAttribute("aria-describedby")).hidden = ok;
    return ok;
  }
  function valid(id, focus) {
    const step = steps[ids.indexOf(id)], boxes = [...step.querySelectorAll("input[required]")];
    if (boxes.length) {
      const bad = boxes.filter((i) => !check(i));
      if (bad.length && focus) bad[0].focus();
      return !bad.length;
    }
    const ok = !!answer[id]();
    problem(id, !ok);
    if (!ok && focus) step.querySelector("input, button:not([hidden])")?.focus({ preventScroll: true });
    return ok;
  }
  form.addEventListener("change", (e) => {
    const i = e.target;
    if (i.name === "services" && i.checked) {
      // "Not sure yet" stands alone
      const unsure = form.querySelector('[name="services"][value="Not sure yet"]');
      if (i === unsure) form.querySelectorAll('[name="services"]').forEach((x) => { if (x !== unsure) x.checked = false; });
      else unsure.checked = false;
    }
    if (i.name === "services") problem("help", false);
    if (i.name === "main_goal") problem("goal", false);
    save(); showCall();
  });
  // a tap on a goal, even the one already chosen, moves on
  form.querySelector('[data-q="goal"]').addEventListener("click", (e) => { if (e.target.closest(".pill") && e.target.tagName !== "INPUT" && e.detail) advance(e); });
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") check(e.target);
    if (e.target === el.email) hint.textContent = "";
    if (e.target.matches(".field input, .field textarea")) { save(); showCall(); }
  });
  // a slip in a common address: the confirmation would never arrive
  const TYPO = [[/@(gmial|gmal|gamil|gmai|gnail|gmaill|gmil)\.com$/i, "@gmail.com"], [/@gmail\.(con|co|cm|om)$/i, "@gmail.com"], [/@(yaho|yahooo|yhoo)\.com$/i, "@yahoo.com"],
    [/@yahoo\.(con|cm|om)$/i, "@yahoo.com"], [/@(hotmial|hotmal|hotnail)\.com$/i, "@hotmail.com"], [/@(outlok|outloook)\.com$/i, "@outlook.com"], [/@(iclod|icloud)\.(con|cm|co)$/i, "@icloud.com"], [/@iclod\.com$/i, "@icloud.com"]];
  el.email.addEventListener("change", () => {
    const typed = el.email.value.trim(), hit = TYPO.find(([wrong]) => wrong.test(typed));
    if (!hit) { hint.textContent = ""; return; }
    const fixed = typed.replace(hit[0], hit[1]);
    hint.innerHTML = `Did you mean <button class="textbtn" type="button">${esc(fixed)}</button>?`;
    hint.querySelector("button").addEventListener("click", () => { el.email.value = fixed; hint.textContent = ""; check(el.email); save(); showCall(); el.email.focus(); });
  });

  // answers stay in this browser tab until the call is booked, so a reload or a trip to another app loses nothing
  const BOXES = ["name", "business", "email", "message", "website", "guests"];
  function save() {
    if (finished || CODE) return;
    try { sessionStorage.setItem("booking", JSON.stringify({ services: picked("services"), goal: picked("main_goal"), day: ymd(day), time, text: BOXES.map((n) => el[n].value) })); } catch {}
  }
  function restore() {
    try {
      const o = JSON.parse(sessionStorage.getItem("booking"));
      if (o) {
        form.querySelectorAll('[name="services"], [name="main_goal"]').forEach((i) => { i.checked = (i.name === "services" ? o.services : o.goal).includes(i.value); });
        BOXES.forEach((n, i) => { if (!el[n].value) el[n].value = o.text[i] || ""; });
        const d = new Date(o.day + "T00:00");
        if (o.time && isOpen(d) && free(d).includes(o.time)) { day = d; time = o.time; }
      }
    } catch {}
    // words from the free check on Home
    try {
      const asked = sessionStorage.getItem("asked");
      if (asked && document.querySelector(".booking")) {
        if (!el.message.value.trim()) el.message.value = asked;
        sessionStorage.removeItem("asked");
      }
    } catch {}
    drawDays(); drawTimes();
    // a note that came with them (the free check, or "Ask about Growth" under Pricing) is shown open, never sent unseen
    setTimeout(() => { if (el.message.value.trim()) extra.open = true; });
    if (CODE) return;
    const was = history.state?.q;
    depth = typeof was === "number" ? history.state.d : 0;
    const start = typeof was === "number" ? Math.min(was, reach()) : 0;
    history.replaceState({ ...history.state, q: start, d: depth }, "");
    draw(start, false);
  }
  // the page may be made ready before it is opened: read the answers when it is
  if (document.prerendering) { draw(0, false); document.addEventListener("prerenderingchange", restore, { once: true }); }
  else restore();

  // which part of the card shows: 1 the questions, 2 "move or cancel", 3 "You're booked"
  function show(n) {
    if (n === 1) card.removeAttribute("data-step"); else card.dataset.step = n;
    done.hidden = n !== 3;
    const pane = [form, get("call-move"), done][n - 1];
    pane.classList.remove("slide"); void pane.offsetWidth; pane.classList.add("slide");
    if (card.getBoundingClientRect().top < 70) card.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
  }
  // back to the calendar
  const back = () => { show(1); (list.querySelector('[aria-pressed="true"]') || pick.querySelector('.days:not([hidden]) [aria-pressed="true"], .cal:not([hidden]) .on'))?.focus({ preventScroll: true }); };
  // hide the times already busy in the calendar
  const firstFree = () => { if (!isOpen(day)) { day = new Date(today); do day.setDate(day.getDate() + 1); while (!isOpen(day) && day <= last); view = new Date(day.getFullYear(), day.getMonth(), 1); } };
  const redraw = () => { firstFree(); if (cal.hidden) drawDays(); else drawMonth(); drawTimes(); };
  const loadTaken = () => BOOK ? fetch(BOOK + "?taken=1&t=" + Date.now()).then((r) => r.json()).then((o) => {
    taken = new Set(o.taken || []);
    if (time && !finished && taken.has(ymd(day) + " " + time)) time = null;
    if (pick.contains(document.activeElement)) { const had = document.activeElement; redraw(); if (!had.isConnected) pick.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true }); }
    else redraw();
  }).catch(() => {}) : Promise.resolve();
  loadTaken();

  // "Change your call": opened from the Reschedule or Cancel link in the booking email
  const move = document.getElementById("call-move");
  // The Reschedule and Cancel links open the page fresh, and the booking takes a moment to come back from the Google script.
  // Until it does, the card waits on "Finding your booking", so the questions never flash by first
  const title = get("q-time"), sub = title.nextElementSibling;
  if (CODE) { steps.forEach((s) => { s.hidden = s.dataset.q !== "time"; }); now = ids.indexOf("time"); }
  const waiting = !!CODE;
  if (waiting) {
    card.classList.add("bk--change");
    card.dataset.step = 2;
    move.innerHTML = '<p class="bk__wait" role="status"><span class="bk__spin" aria-hidden="true"></span>Finding your booking…</p>';
  }
  // no booking after all: a new one from the first question, with a note above it
  const lost = document.createElement("p");
  lost.className = "bk__note"; lost.setAttribute("role", "alert"); lost.hidden = true;
  form.querySelector(".bq__top").after(lost);
  const noBooking = (text) => {
    card.classList.remove("bk--change");
    move.innerHTML = "";
    history.replaceState(null, "", location.pathname);
    show(1);
    draw(0, false);
    lost.textContent = text;
    lost.hidden = false;
  };
  if (CODE) fetch(BOOK + "?booking=" + encodeURIComponent(CODE)).then((r) => r.json()).then((o) => {
    if (!o.found) {
      noBooking("We could not find that booking. It may have been cancelled or already happened. You can book a new call below.");
      return;
    }
    const [y, m, n] = o.slot.split(" ")[0].split("-").map(Number);
    changing = { day: new Date(y, m - 1, n), time: o.slot.split(" ")[1], first: o.first, business: o.business, meet: o.meet };
    card.classList.add("bk--change");
    title.textContent = "Pick a new time";
    sub.textContent = `Hi ${o.first}. Choose a new time for your free consultation, or cancel it. Times are Pacific.`;
    const booked = document.createElement("div");
    booked.className = "bk__now";
    booked.innerHTML = `<p>Booked now: <b>${callText(changing.day, changing.time)}</b></p><button type="button">Cancel my call</button>`;
    booked.querySelector("button").addEventListener("click", askCancel);
    gone.after(booked);
    if (query.get("cancel")) askCancel(); else show(1);
  }).catch(() => noBooking("We could not load your booking just now. Try the link in your email again, or book a new call below."));
  function askMove() {
    move.innerHTML = `<h3>Move your call?</h3><p>We will move it on our calendar and email you the new time.</p>
      <dl><dt>From</dt><dd>${callText(changing.day, changing.time)}</dd><dt>To</dt><dd>${callText(day, time)}, Pacific time</dd></dl>
      <p class="err" role="alert" hidden></p>
      <div class="bk__acts"><button class="btn btn--plain" type="button" data-act="back">Back</button><button class="btn btn--primary" type="button" data-act="move">Move my call</button></div>`;
    show(2);
    move.querySelector('[data-act="move"]').focus({ preventScroll: true });
  }
  function askCancel() {
    move.innerHTML = `<h3>Cancel your call?</h3><p>We will take it off the calendar and email you.</p>
      <dl><dt>When</dt><dd>${say(changing.day, LONG)}<br>${changing.time}, Pacific time</dd></dl>
      <p class="err" role="alert" hidden></p>
      <div class="bk__acts"><button class="btn btn--plain" type="button" data-act="back">Keep it</button><button class="btn btn--primary" type="button" data-act="cancel">Cancel my call</button></div>`;
    show(2);
    move.querySelector('[data-act="back"]').focus({ preventScroll: true });
  }
  move.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]");
    if (!b || b.disabled) return;
    if (b.dataset.act === "back") { back(); return; }
    const act = b.dataset.act, err = move.querySelector(".err"), label = b.textContent;
    err.hidden = true;
    b.disabled = true;
    b.innerHTML = '<span class="bk__spin" aria-hidden="true"></span>' + (act === "move" ? "Moving…" : "Cancelling…");
    try {
      const res = await fetch(BOOK, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: act, code: CODE, slot: act === "move" ? ymd(day) + " " + time : "" }) });
      const out = await res.json();
      if (out.success) { act === "move" ? moved(out.meet || changing.meet) : cancelled(); return; }
      err.textContent = out.taken ? "Sorry, that time was just taken. Go back and pick another."
        : out.missing ? "We could not find that booking anymore. It may have been cancelled already." : "That did not go through. Please try again, or reply to your booking email.";
      if (out.taken) { taken.add(ymd(day) + " " + time); loadTaken(); }
    } catch {
      err.textContent = "That did not go through. Please try again, or reply to your booking email.";
    }
    err.hidden = false;
    b.disabled = false;
    b.textContent = label;
  });
  // "Your call has moved": Join the call, then Reschedule and Cancel, which reopen this change page for the same booking
  // (book.html?booking=CODE, and &cancel=1), the same links as in the emails
  function moved(meet) {
    const end = at(day, time, BOOKING.length);
    changing.day = new Date(day); changing.time = time;
    card.querySelector(".bk__now b").textContent = callText(day, time);
    loadTaken();                   // the old time frees up, the new one is taken
    done.innerHTML = `<div class="bk__tick">${svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.6)}</div>
      <h3>Your call has moved, ${esc(changing.first)}</h3>
      <p>We sent you an email with the new time. If you saved the old time to your calendar, delete it.</p>
      <dl><dt>When</dt><dd>${say(day, LONG)}<br>${time} – ${clock(end)}, Pacific time</dd>
        <dt>Where</dt><dd>${meet ? `Google Meet: <a href="${esc(meet)}" target="_blank" rel="noopener">${esc(meet.replace(/^https?:\/\//, ""))}</a>` : "Google Meet. The link is in your email."}</dd></dl>
      ${meet ? `<a class="bk__join" href="${esc(meet)}" target="_blank" rel="noopener">${CAM}Join the call</a>` : ""}
      <div class="bk__more bk__more--two">
        <a class="bk__alt" href="book.html?booking=${encodeURIComponent(CODE)}">Reschedule</a>
        <a class="bk__alt" href="book.html?booking=${encodeURIComponent(CODE)}&amp;cancel=1">Cancel</a>
      </div>`;
    show(3);
    done.focus({ preventScroll: true });
  }
  function cancelled() {
    card.querySelector(".bk__now")?.remove();
    done.innerHTML = `<div class="bk__tick">${svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.6)}</div>
      <h3>Your call is cancelled</h3>
      <p>We took it off the calendar and sent you an email. Thanks for letting us know, ${esc(changing.first)}.</p>
      <a class="bk__join" href="book.html">Book a new time</a>`;
    changing = null;
    loadTaken();                   // the cancelled time shows as free again
    show(3);
    done.focus({ preventScroll: true });
  }

  const busy = (on) => {
    sending = on;
    form.classList.toggle("bk__busy", on);
    send.innerHTML = on ? '<span class="bk__spin" aria-hidden="true"></span>Booking…' : "Book my call";
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    // a double tap books once, and does not answer the next question by accident
    if (sending || finished || performance.now() - drawn < 350) return;
    fail.hidden = true;
    clearTimeout(nudge);
    if (now < steps.length - 1) { next(); return; }
    if (!valid(ids[now], true)) return;
    const missing = ids.findIndex((id) => !answer[id]());
    if (missing >= 0) { returnTo = now; go(missing); valid(ids[missing], true); return; }
    const v = new FormData(form), start = at(day, time), end = at(day, time, BOOKING.length);
    const when = `${say(day, LONG)}, ${time} – ${clock(end)} Pacific time`;
    const answers = { "Time": when, "Name": v.get("name").trim(), "Email": v.get("email").trim(), "Business": v.get("business").trim(),
      "Services": v.getAll("services").join(", "), "Main goal": v.get("main_goal"), "Website": v.get("website").trim(), "Notes": v.get("message").trim(), "Guests": (v.get("guests") || "").trim() };
    if (!KEY) {
      // no Web3Forms key: Gmail opens in a new tab with the email written, for the visitor to send
      const subject = `Free consultation request: ${answers.Name}, ${say(day, { weekday: "short", month: "short", day: "numeric" })} at ${time}`;
      const body = ["Hello, I would like to book a free consultation.", ""].concat(Object.entries(answers).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`)).join("\n");
      const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmail, "_blank", "noopener,noreferrer");
      booked(answers, start, end, false, gmail);
      return;
    }
    busy(true);
    if (BOOK) {
      // into the Google Calendar; it sends the visitor the email and the invite
      const slot = ymd(day) + " " + time;
      try {
        const res = await fetch(BOOK, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ slot, name: answers.Name, email: answers.Email, business: answers.Business, website: answers.Website,
            services: answers.Services, main_goal: answers["Main goal"], message: answers.Notes, guests: answers.Guests, botcheck: form.elements.botcheck.checked ? "on" : "" }) });
        const out = await res.json();
        if (out.success) { busy(false); booked(answers, start, end, "invite", null, out.meet, out); return; }
        if (out.taken) {
          busy(false);
          taken.add(slot); time = null;
          await loadTaken();
          taken.add(slot); redraw(); save();
          returnTo = now;                            // the new time brings them straight back here
          go(ids.indexOf("time"));
          gone.textContent = "Sorry, that time was just booked. Please pick another.";
          gone.hidden = false;
          return;
        }
        // the booking limit (against spam) said no: say so, instead of quietly sending it to the backup form,
        // where it would land without a calendar entry or an email to the visitor
        if (out.limited || out.message === "Too many bookings") {
          busy(false);
          fail.textContent = out.limited === "day"
            ? `We can't take more bookings online today. Email us at ${CONTACT_EMAIL} and we'll find you a time.`
            : `You already have ${out.held || 3} calls booked with us, so we couldn't add another. To change one, use the Reschedule link in your confirmation email, or email us at ${CONTACT_EMAIL}.`;
          fail.hidden = false;
          return;
        }
      } catch {}
      // the calendar could not be reached: the booking still comes to MarcoSEO below
    }
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        // the backup: says so in the subject, because this booking is not in the Google Calendar and the visitor got no invite or email
        body: JSON.stringify({ access_key: KEY, subject: `Backup booking, not in calendar: ${answers.Name}, ${say(day, { weekday: "short", month: "short", day: "numeric" })} at ${time}`,
          from_name: "MarcoSEO website", replyto: answers.Email, botcheck: form.elements.botcheck.checked ? "on" : "",
          "Not in calendar": "This came through the backup form. It is not in Google Calendar, and the visitor got no invite or email. Add it to the calendar and email them the call link.",
          ...answers }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.success) throw new Error(out.message || res.status);
      booked(answers, start, end, true);
    } catch {
      fail.textContent = "That did not go through. Please try again, or call us at 925-413-1735.";
      fail.hidden = false;
    } finally {
      busy(false);
    }
  });

  // "You're booked": the time, Join the call, then Open in Calendar, Reschedule and Cancel.
  // Reschedule and Cancel open the change page on marcoseo.com (book.html?booking=CODE, and &cancel=1): the rescheduleUrl and
  // cancelUrl the Google script sends back, or links made from its booking code. With neither (the backup form) they email MarcoSEO
  function booked(a, start, end, sent, gmail, link, ids = {}) {
    const MEET_ = link || MEET, invite = sent === "invite";
    finished = true;
    try { sessionStorage.removeItem("booking"); } catch {}
    if (depth) history.go(-depth);                  // the back button now leaves the page, not back through the questions
    const p = (n) => String(n).padStart(2, "0");
    const stamp = (x) => `${x.getFullYear()}${p(x.getMonth() + 1)}${p(x.getDate())}T${p(x.getHours())}${p(x.getMinutes())}00`;
    const title = "Free consultation with MarcoSEO", note = MEET_ ? "Call link: " + MEET_ : "MarcoSEO will email you the call link.";
    const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${stamp(start)}/${stamp(end)}&ctz=America/Los_Angeles&details=${encodeURIComponent(note)}`;
    const ics = URL.createObjectURL(new Blob([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//MarcoSEO//Booking//EN", "BEGIN:VEVENT", `UID:${stamp(start)}-${Date.now()}@marcoseo`,
      `DTSTAMP:${stamp(new Date())}`, `DTSTART;TZID=America/Los_Angeles:${stamp(start)}`, `DTEND;TZID=America/Los_Angeles:${stamp(end)}`, `SUMMARY:${title}`, `DESCRIPTION:${note}`,
      MEET_ ? `LOCATION:${MEET_}` : "", "END:VEVENT", "END:VCALENDAR"].filter(Boolean).join("\r\n")], { type: "text/calendar" }));
    // Open in Calendar: the calendar file on Apple devices (it opens in Calendar), Google Calendar everywhere else
    const apple = /Mac|iPhone|iPad/.test(navigator.userAgent);
    const when = `${say(start, { weekday: "short", month: "short", day: "numeric" })} at ${time}`;
    const ask = (what) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${what} my call: ${when}`)}&body=${encodeURIComponent(`Hi MarcoSEO,\n\nPlease ${what === "Cancel" ? "cancel" : "move"} my free consultation on ${when}, Pacific time.\n\n${a.Name}, ${a.Business}`)}`;
    const ours = (u) => typeof u === "string" && /^https:\/\/marcoseo\.com\/book\.html\?booking=[a-f0-9]{32}(&cancel=1)?$/.test(u);
    const code = /^[a-f0-9]{32}$/.test(ids.code || "") ? ids.code : "";
    const page = code ? `https://marcoseo.com/book.html?booking=${code}` : "";
    const change = ours(ids.rescheduleUrl) ? ids.rescheduleUrl : page || ask("Reschedule");
    const stop = ours(ids.cancelUrl) ? ids.cancelUrl : page ? page + "&cancel=1" : ask("Cancel");
    done.innerHTML = `<div class="bk__tick">${svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 2.6)}</div>
      <h3>You're booked, ${esc(a.Name.split(" ")[0])}</h3>
      <p>${invite ? `We have your answers, and a confirmation email is on its way to ${esc(a.Email)}.` : sent ? "We have your details. Here is your call."
        : `One last step: send the pre-filled email in the Gmail tab that opened so we get your details.</p><p class="bk__small">No Gmail tab? <a href="${esc(gmail)}" target="_blank" rel="noopener noreferrer">Open Gmail</a>`}</p>
      <dl><dt>When</dt><dd>${say(start, LONG)}<br>${time} – ${clock(end)}, Pacific time</dd>
        <dt>Where</dt><dd>${MEET_ ? `Google Meet: <a href="${esc(MEET_)}" target="_blank" rel="noopener">${esc(MEET_.replace(/^https?:\/\//, ""))}</a>` : "Google Meet. We will email you the link."}</dd>
        <dt>Business</dt><dd>${esc(a.Business)}</dd></dl>
      ${MEET_ ? `<a class="bk__join" href="${esc(MEET_)}" target="_blank" rel="noopener">${CAM}Join the call</a>` : ""}
      <div class="bk__more">
        <a class="bk__alt" href="${apple ? ics : google}" ${apple ? 'download="marcoseo-call.ics"' : 'target="_blank" rel="noopener"'}>${CAL}Open in Calendar</a>
        <a class="bk__alt" href="${esc(change)}">Reschedule</a>
        <a class="bk__alt" href="${esc(stop)}">Cancel</a>
      </div>`;
    show(3);
    done.focus({ preventScroll: true });
  }
}

// The change of page fades on the way to and from the booking page, back to Home (the logo), and to Services,
// Free check, About and Pricing on Home. Between the Guides page and a guide, the cover photo grows into its place
addEventListener("pageswap", (e) => {
  if (!e.viewTransition) return;
  e.viewTransition.ready.catch(() => {}); // a fade that is skipped is not an error
  const to = new URL(e.activation?.entry?.url || location.href);
  const booking = [location.pathname, to.pathname].some((path) => path.endsWith("/book.html"));
  const home = /\/(index(\.html)?)?$/.test(to.pathname) && !to.hash;
  const guide = [...document.querySelectorAll(".gd-list a, .gd-next a, .gd-up a")].some((a) => a.href === to.href);
  const next = document.querySelector(".gd-next");
  if (next?.querySelector("a").href === to.href) next.querySelector(".cv").style.viewTransitionName = "cv-" + to.pathname.split("/").pop().replace(".html", "");
  if (!booking && !home && !guide && !["#services", "#free-check", "#about", "#pricing"].includes(to.hash)) e.viewTransition.skipTransition();
});
// on the page that opens: a fade the browser drops because the page is already showing is not an error either
addEventListener("pagereveal", (e) => {
  const fade = e.viewTransition;
  if (fade) for (const step of [fade.ready, fade.finished, fade.updateCallbackDone]) step.catch(() => {});
});

document.getElementById("year").textContent = new Date().getFullYear();
