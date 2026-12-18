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

// Free check: tangerine marks what to do next, the first empty box and then the button. While it is
// in view, a pointer clicks each box, the sample words type themselves, it presses the button, the searches open
// underneath and it passes over each one without clicking. The example then rests and plays again until the visitor clicks
const find = document.querySelector(".find");
if (find) {
  const form = find.closest("form"), button = find.querySelector(".btn"), hand = find.querySelector(".find__hand");
  const card = find.closest(".check__card"), sample = card.querySelector(".sample"), rows = [...sample.querySelectorAll("li p")];
  const boxes = [form.elements.trade, form.elements.town];
  const around = (box) => box.closest(".find__box");
  const typed = (box) => around(box).querySelector(".find__ink span");
  let showing = false, sent = false, rested = false, rest = 0, run = 0, again = 0, inView = false, touched = false;
  const mark = (next) => [...boxes.map(around), button].forEach((el) => el.classList.toggle("next-up", el === next));
  const guide = () => {
    if (showing) return;
    const empty = boxes.find((box) => !box.value.trim());
    const here = boxes.find((box) => box === document.activeElement);
    // stay with the box being typed in until there is a short rest
    if (empty) mark(around(here && !rested ? here : empty));
    else mark(sent ? null : button);
  };
  const stop = () => {
    showing = false;
    run++; // ends a round that is still typing
    find.classList.remove("showing");
    hand.classList.remove("on", "press");
    rows.forEach((row) => row.classList.remove("over"));
    boxes.forEach((box) => { typed(box).textContent = ""; around(box).classList.remove("shown"); });
    guide();
  };
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const reach = (el, inset = 62, down = 0.45) => {
    const to = el.getClientRects()[0], from = find.getBoundingClientRect();
    hand.style.transform = `translate(${to.right - from.left - inset}px, ${to.top - from.top + to.height * down}px)`;
  };
  const landed = async () => {
    await Promise.allSettled(hand.getAnimations().map((glide) => glide.finished));
    await wait(120);
  };
  const fold = () => sample.classList.remove("open", "lit");
  const show = async () => {
    const mine = ++run, over = () => mine !== run;
    showing = true;
    find.classList.add("showing");
    sample.classList.remove("lit");
    if (!hand.style.transform) {
      // the first time, it starts at the button instead of flying in from the corner
      hand.style.transition = "none";
      reach(button, 34, 0.62);
      hand.getBoundingClientRect();
      hand.style.transition = "";
    }
    for (const el of [...boxes, button]) {
      // glide there, then click. Only the click moves the tangerine on
      hand.classList.add("on");
      el === button ? reach(button, 34, 0.62) : reach(around(el));
      await landed();
      if (over()) return;
      hand.classList.add("press");
      mark(el === button ? button : around(el));
      const before = boxes[[...boxes, button].indexOf(el) - 1];
      if (before) { typed(before).textContent = ""; around(before).classList.add("shown"); }
      await wait(160);
      if (over()) return;
      if (el === button) break;
      await wait(260);
      if (over()) return;
      hand.classList.remove("press");
      for (const letter of el.placeholder) {
        typed(el).textContent += letter;
        await wait(90);
        if (over()) return;
      }
      await wait(350);
      if (over()) return;
    }
    // opening moves everything below it, so not while someone has scrolled on to the services. It tries again later
    if (!sample.classList.contains("open") && find.getBoundingClientRect().bottom < innerHeight * 0.35) {
      stop();
      again = setTimeout(begin, 1500);
      return;
    }
    sample.classList.add("open", "lit");
    await wait(500);
    if (over()) return;
    hand.classList.remove("press");
    mark(null);
    await wait(400);
    if (over()) return;
    for (const row of rows) {
      const words = document.createRange(); // the first line of it, when it wraps on phones
      words.selectNodeContents(row.lastElementChild);
      reach(words, 26, 0.6);
      await landed();
      if (over()) return;
      row.classList.add("over");
      await wait(900);
      row.classList.remove("over");
      if (over()) return;
    }
    stop();
    again = setTimeout(begin, 3500);
  };
  const begin = () => {
    clearTimeout(again);
    const still = calm.matches;
    if (inView && !showing && !touched && !still && boxes.every((box) => !box.value)) show();
  };
  form.addEventListener("focusin", () => { touched = true; rested = false; fold(); showing ? stop() : guide(); });
  form.addEventListener("focusout", () => setTimeout(guide));
  form.addEventListener("input", () => {
    sent = rested = false;
    showing ? stop() : guide();
    clearTimeout(rest);
    rest = setTimeout(() => { rested = true; guide(); }, 900);
  });
  form.addEventListener("submit", () => { sent = boxes.every((box) => box.value.trim()); fold(); showing ? stop() : guide(); });
  // the browser may put earlier words back
  addEventListener("pageshow", () => { showing && boxes.some((box) => box.value) ? stop() : guide(); });
  sample.addEventListener("click", () => boxes[0].focus());
  // it starts once the search bar is in view, and stops when the whole window is out of sight
  new IntersectionObserver((list) => {
    if (!list[list.length - 1].isIntersecting) return;
    inView = true;
    begin();
  }, { threshold: 0.6 }).observe(find);
  new IntersectionObserver((list) => {
    if (list[list.length - 1].isIntersecting) return;
    inView = false;
    if (showing) stop();
  }).observe(card);
  guide();
}

// The search on Home's first screen plays the same example as the Free check until someone clicks in: tangerine marks
// what to do next, a pointer clicks each box, "roofing" and "Austin, TX" type themselves, it presses the button, the
// example searches open under the box (on top of the map, so nothing moves) and it passes over each one without
// clicking. It rests and plays again; a click, tap or key in the box stops it for good
const pill = document.getElementById("hs-form");
if (pill) {
  const hs = pill.closest(".hs"), go = pill.querySelector(".hs__go"), hand = pill.querySelector(".hs__hand");
  const sample = hs.querySelector(".hs__sample"), rows = [...sample.querySelectorAll("li p")], real = document.getElementById("hs-pop");
  const boxes = [pill.elements.service, pill.elements.town];
  const around = (box) => box.closest(".hs__in");
  const typed = (box) => around(box).querySelector(".hs__ink span");
  let showing = false, sent = false, rested = false, rest = 0, run = 0, again = 0, inView = false, touched = false;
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
    showing = true;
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
    again = setTimeout(begin, 3500);
  };
  const begin = () => {
    clearTimeout(again);
    if (inView && !showing && !touched && !calm.matches && real.hidden && boxes.every((box) => !box.value)) show();
  };
  pill.addEventListener("focusin", () => { touched = true; rested = false; showing ? stop() : guide(); });
  pill.addEventListener("focusout", () => setTimeout(guide));
  pill.addEventListener("input", () => {
    sent = rested = false;
    showing ? stop() : guide();
    clearTimeout(rest);
    rest = setTimeout(() => { rested = true; guide(); }, 900);
  });
  pill.addEventListener("submit", () => { sent = boxes.every((box) => box.value.trim()); showing ? stop() : guide(); });
  // the browser may put earlier words back
  addEventListener("pageshow", () => { showing && boxes.some((box) => box.value) ? stop() : guide(); });
  sample.addEventListener("click", () => boxes[0].focus());
  // it starts once the box is in view (after a short beat on the first screen), and stops when it is out of sight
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

// "Ask about Growth" on the Pricing page opens the form with the plan filled in
const PLAN = { audit: "I would like the free Visibility Audit.", starter: "I am interested in the Starter plan.", growth: "I am interested in the Growth plan.", dominate: "I am interested in the Dominate plan." }[new URLSearchParams(location.search).get("plan")];
const planBox = document.getElementById("f-msg");
if (PLAN && planBox && !planBox.value) planBox.value = PLAN + " ";


// "Services", "Free check" and "About" open with the same quick fade as the booking page, with no long scroll.
// The fade itself is in the CSS, next to the booking page's
const FADES = ["#services", "#free-check", "#about"];
const openAt = (hash) => {
  const section = document.querySelector(hash), root = document.documentElement;
  root.style.scrollBehavior = "auto";
  if (location.hash !== hash) location.hash = hash;
  section.scrollIntoView();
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
    if (!FADES.includes(hash) || calm.matches || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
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
