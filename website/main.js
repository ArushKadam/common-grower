// PLACEHOLDER: where booking requests are sent. Replace before publishing.
const CONTACT_EMAIL = "hello@commongrower.example";

// Phone menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.firstElementChild.textContent = open ? "Close" : "Menu";
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
});

// Free visibility check: builds real searches for the visitor to open. Nothing is sent to us
const checkForm = document.getElementById("check-form");
if (checkForm) {
  const out = document.getElementById("check-out");
  let asked = "";
  checkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const trade = checkForm.elements.trade.value.trim();
    const town = checkForm.elements.town.value.trim();
    const ok = Boolean(trade && town);
    document.getElementById("e-check").hidden = ok;
    out.hidden = !ok;
    if (!ok) { (trade ? checkForm.elements.town : checkForm.elements.trade).focus(); return; }
    const searches = {
      google: [`${trade} in ${town}`, "https://www.google.com/search?" + new URLSearchParams({ q: `${trade} in ${town}` })],
      yelp: [`${trade} near ${town}`, "https://www.yelp.com/search?" + new URLSearchParams({ find_desc: trade, find_loc: town })],
      chatgpt: [`Who should I call for ${trade} in ${town}?`, "https://chatgpt.com/?" + new URLSearchParams({ q: `Who should I call for ${trade} in ${town}?` })],
    };
    for (const [name, [words, link]] of Object.entries(searches)) {
      const a = out.querySelector(`[data-go="${name}"]`);
      a.href = link;
      a.lastElementChild.textContent = words;
    }
    asked = `We do ${trade} in ${town}. Can you look at how we show up online?`;
    out.focus({ preventScroll: true });
    out.scrollIntoView({ block: "nearest" });
  });
  document.getElementById("check-book").addEventListener("click", () => {
    const msg = document.getElementById("f-msg");
    if (!msg.value.trim()) msg.value = asked;
  });
}

// Waiting-for-content sections show only in the preview on your own computer
if (["localhost", "127.0.0.1"].includes(location.hostname)) {
  document.querySelectorAll("[data-preview-only]").forEach((el) => { el.hidden = false; });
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
  parts.forEach((el) => el.classList.add("st"));
  parts.filter((el) => el.offsetParent).forEach((el, i) => el.style.setProperty("--n", i));
  if (!serp.closest(".stage")) requestAnimationFrame(() => requestAnimationFrame(() => serp.classList.add("play")));
}

// Floating menu: turns to glass when you scroll, and dark over dark sections
const bar = document.querySelector(".bar");
const darkParts = [...document.querySelectorAll("[data-dark]")];
let stageDark = false;
function paintBar() {
  const under = (el) => { const b = el.getBoundingClientRect(); return b.top < 45 && b.bottom > 45; };
  bar.classList.toggle("stuck", scrollY > 24);
  bar.classList.toggle("on-dark", stageDark || darkParts.some(under));
}

// Home page: the opening page shrinks and lands inside a search result
const stage = document.querySelector(".stage");
const calm = matchMedia("(prefers-reduced-motion: reduce)");
let shrink = 0;
if (stage) {
  const page = stage.querySelector(".page"), slot = stage.querySelector(".slot"), seen = stage.querySelector(".seen");
  const pin = stage.querySelector(".stage__pin"), mock = stage.querySelector(".page__yours");
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (v) => v * v * (3 - 2 * v);
  let W = 1, H = 1, box = { x: 0, y: 0, w: 1 }, on = false;
  const draw = () => {
    if (on) {
      const p = clamp((scrollY - stage.offsetTop) / (stage.offsetHeight - H));
      const k = ease(clamp(p / 0.62)), scale = 1 + (box.w / W - 1) * k;
      shrink = k;
      page.style.transform = k ? `translate3d(${box.x * k}px,${box.y * k}px,0) scale(${scale})` : "none";
      page.style.borderRadius = k ? `${((14 + 20 * (1 - k)) * Math.min(1, k * 8)) / scale}px` : "0";
      page.style.pointerEvents = k > 0.4 ? "none" : "";
      mock.style.clipPath = `inset(${100 * (1 - ease(clamp((k - 0.45) / 0.45)))}% 0 0)`;
      page.classList.toggle("landed", k > 0.92);
      seen.style.opacity = clamp((k - 0.42) / 0.4);
      if (k > 0.5) serp.classList.add("play");
      else if (k < 0.3) serp.classList.remove("play");
      stage.classList.toggle("found-you", p > 0.6);
      stageDark = box.y * k > 38 && stage.getBoundingClientRect().bottom > 45;
    } else {
      shrink = 0;
      serp.classList.add("play");
      const b = seen.getBoundingClientRect();
      stageDark = b.top < 45 && b.bottom > 45;
    }
    paintBar();
  };
  const measure = () => {
    // Short or zoomed-in screens, and people who ask for less motion, get the simple version
    on = !calm.matches && innerHeight >= 600;
    document.documentElement.classList.toggle("js-stage", on);
    stage.classList.add("measuring");
    W = pin.clientWidth;
    H = on ? pin.clientHeight : innerHeight;
    slot.style.setProperty("--screen", W / H);
    for (const el of [page, mock, seen]) el.removeAttribute("style");
    slot.style.width = "";
    // keep the landing spot inside the browser window on short screens
    const r = slot.getBoundingClientRect(), room = slot.closest(".serp").getBoundingClientRect().bottom - 14 - r.top;
    if (on && r.height > room) slot.style.width = `${(r.width * room) / r.height}px`;
    const p = pin.getBoundingClientRect(), s = slot.getBoundingClientRect();
    box = { x: s.left - p.left, y: s.top - p.top, w: s.width };
    stage.classList.remove("measuring");
    draw();
  };
  addEventListener("scroll", draw, { passive: true });
  addEventListener("resize", measure);
  calm.addEventListener("change", measure);
  if (document.fonts) document.fonts.ready.then(measure);
  // Someone using the keyboard should see what they are on
  page.addEventListener("focusin", () => { if (shrink > 0.05) scrollTo({ top: stage.offsetTop }); });
  measure();
} else {
  addEventListener("scroll", paintBar, { passive: true });
  paintBar();
}

// The leads board at the top works on its own: new, talking, booked.
// Steps run last to first, so a lead always arrives before one moves on
const app = document.querySelector(".app");
if (app && !calm.matches) {
  const col = (name) => app.querySelector(`[data-col="${name}"]`);
  const waiting = [
    ["Metal roof", "Sam W.", "Google", "Wed 3:00 PM"], ["Flat roof", "Tina B.", "Yelp", "Thu 8:30 AM"], ["Broken tiles", "Omar H.", "ChatGPT", "Thu 1:00 PM"],
    ["Roof cleaning", "Beth C.", "Google", "Fri 9:00 AM"], ["Chimney leak", "Luis G.", "Yelp", "Fri 11:30 AM"], ["New shingles", "Kim D.", "ChatGPT", "Fri 2:00 PM"]];
  let turn = 0, next = 0, paused = false;
  const move = (change) => {
    const was = new Map([...app.querySelectorAll(".job")].map((c) => [c, c.getBoundingClientRect()]));
    change();
    app.querySelectorAll(".col").forEach((c) => (c.querySelector(".count").textContent = c.querySelectorAll(".job").length));
    app.querySelectorAll(".job").forEach((c) => {
      const a = was.get(c), b = c.getBoundingClientRect();
      if (!a) {
        c.animate([{ opacity: 0, transform: "translateY(-16px) scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.2,.8,.2,1)" });
        return;
      }
      const dx = a.left - b.left, dy = a.top - b.top, top = { zIndex: dx ? 3 : 1, position: "relative" };
      if (dx || dy) c.animate([{ transform: `translate(${dx}px,${dy}px)`, ...top }, { transform: "none", ...top }], { duration: 800, easing: "cubic-bezier(.5,0,.1,1)" });
    });
  };
  const steps = [
    () => {
      const c = col("talking").lastElementChild;
      c.classList.add("job--booked");
      col("booked").prepend(c);
      if (col("booked").children.length > 4) col("booked").lastElementChild.remove();
    },
    () => col("talking").prepend(col("new").lastElementChild),
    () => {
      const [name, who, from, when] = waiting[next++ % waiting.length];
      const c = app.querySelector(".job").cloneNode(true), tag = c.querySelector(".from");
      c.className = "job";
      c.querySelector("b").textContent = name;
      c.querySelector(".job__who").firstChild.textContent = who;
      c.querySelector(".job__ago").textContent = "Just now";
      tag.className = "from from--" + from.toLowerCase();
      tag.textContent = from;
      c.querySelector(".job__when").textContent = when;
      col("new").prepend(c);
    },
  ];
  setInterval(() => {
    if (!paused && !document.hidden && shrink < 0.02 && scrollY < innerHeight) move(steps[2 - (turn++ % 3)]);
  }, 1900);
  const btn = document.getElementById("pause-motion");
  btn.hidden = false;
  btn.addEventListener("click", () => {
    paused = !paused;
    document.documentElement.classList.toggle("paused", paused);
    btn.textContent = paused ? "Play motion" : "Pause motion";
  });
}


// "Ask about Growth" on the Pricing page opens the form with the plan filled in
const PLAN = { audit: "I would like the free Visibility Audit.", starter: "I am interested in the Starter plan.", growth: "I am interested in the Growth plan.", dominate: "I am interested in the Dominate plan." }[new URLSearchParams(location.search).get("plan")];
const planBox = document.getElementById("f-msg");
if (PLAN && planBox && !planBox.value) planBox.value = PLAN + " ";


// "Services" clicked on another page: open Home at the top, then glide down to the section
const toServices = document.getElementById("services");
if (toServices && location.hash === "#services" && !calm.matches && performance.getEntriesByType("navigation")[0]?.type === "navigate") {
  history.replaceState(null, "", location.pathname + location.search);
  scrollTo({ top: 0, behavior: "instant" });
  addEventListener("load", () => setTimeout(() => {
    history.replaceState(null, "", "#services");
    if (scrollY < 60) toServices.scrollIntoView({ behavior: "smooth" });
  }, 250));
}
// Booking form: checks the details, then opens the visitor's email app
const form = document.getElementById("call-form");
if (form) {
  const done = document.getElementById("call-done");
  function check(input) {
    const ok = input.value.trim() !== "" && (input.name !== "reach" || /\S+@\S+\.\S+/.test(input.value) || input.value.replace(/\D/g, "").length >= 7);
    input.setAttribute("aria-invalid", String(!ok));
    document.getElementById(input.getAttribute("aria-describedby")).hidden = ok;
    return ok;
  }
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid") === "true") check(e.target); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = [...form.querySelectorAll("[required]")].filter((i) => !check(i));
    if (bad.length) { bad[0].focus(); return; }
    const v = Object.fromEntries(new FormData(form));
    const lines = ["Hello, I would like to book a free consultation.", "", "Name: " + v.name.trim()];
    lines.push("Reach me at: " + v.reach.trim());
    if (v.message.trim()) lines.push("", "What my business does:", v.message.trim());
    const body = lines.join("\n");
    document.getElementById("call-copy").textContent = body;
    form.hidden = true;
    done.hidden = false;
    done.focus();
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Free consultation request")}&body=${encodeURIComponent(body)}`;
  });
  document.getElementById("call-back").addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
