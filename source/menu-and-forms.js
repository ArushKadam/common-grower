// Where booking requests are sent
const CONTACT_EMAIL = "team.strideup@gmail.com";

// The times visitors can pick on the booking card. The pick goes into their email; nothing is reserved.
// These are examples until the owner gives real hours
const BOOKING = {
  times: ["9:00am", "10:00am", "11:30am", "1:00pm", "2:30pm", "4:00pm"],  // Pacific time, on every open day
  days: [1, 2, 3, 4, 5],                    // open days: 0 is Sunday, 1 Monday ... 6 Saturday
  closed: ["2026-12-25", "2027-01-01"],     // days off, as year-month-day
  weeksAhead: 8,                            // how far ahead visitors can book
};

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
    for (const box of [checkForm.elements.trade, checkForm.elements.town]) box.setAttribute("aria-invalid", String(!box.value.trim()));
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
  checkForm.addEventListener("input", (e) => {
    if (e.target.value.trim()) e.target.removeAttribute("aria-invalid");
    if (!checkForm.querySelector('[aria-invalid="true"]')) document.getElementById("e-check").hidden = true;
  });
  // the booking page picks these words up
  document.getElementById("check-book").addEventListener("click", () => {
    try { sessionStorage.setItem("asked", asked); } catch {}
  });
}

// Example screens on the Services page fill in as you reach them
const shots = document.querySelectorAll(".shot");
if (shots.length) {
  const seen = new IntersectionObserver((list) => {
    for (const s of list) if (s.isIntersecting) { s.target.classList.add("in"); seen.unobserve(s.target); }
  }, { threshold: 0.3 });
  shots.forEach((s) => {
    s.querySelectorAll(".r").forEach((line, i) => line.style.setProperty("--n", i));
    seen.observe(s);
  });
}

// Booking form: checks the details, then opens the visitor's email app
const form = document.getElementById("call-form");
if (form) {
  // words from the free check on Home. The page may be made ready before it is opened, so wait for that
  const fill = () => {
    try {
      const asked = sessionStorage.getItem("asked"), msg = form.elements.message;
      if (asked && !msg.value.trim()) msg.value = asked;
      sessionStorage.removeItem("asked");
    } catch {}
  };
  if (document.querySelector(".booking")) {
    if (document.prerendering) document.addEventListener("prerenderingchange", fill, { once: true });
    else fill();
  }
  const done = document.getElementById("call-done");

  // Step 1: a month of open days and the times for the chosen day
  const card = form.closest(".contact__form"), pick = document.getElementById("call-pick");
  const cal = pick.querySelector(".cal"), list = pick.querySelector(".pick__list"), dayLine = document.getElementById("call-day");
  const next = document.getElementById("call-next"), chosen = document.getElementById("call-chosen"), steps = card.querySelectorAll(".steps span");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const last = new Date(today); last.setDate(last.getDate() + BOOKING.weeksAhead * 7);
  const ymd = (d) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
  const isOpen = (d) => d > today && d <= last && BOOKING.days.includes(d.getDay()) && !BOOKING.closed.includes(ymd(d));
  const say = (d, how) => d.toLocaleDateString("en-US", how);
  const LONG = { weekday: "long", month: "long", day: "numeric" };
  const arrow = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  let day = new Date(today), time = null;
  do day.setDate(day.getDate() + 1); while (!isOpen(day) && day <= last);
  let view = new Date(day.getFullYear(), day.getMonth(), 1);

  function drawMonth(focus) {
    const y = view.getFullYear(), m = view.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7, count = new Date(y, m + 1, 0).getDate();
    let h = `<div class="cal__head"><p>${say(view, { month: "long" })} <span>${y}</span></p><div>
      <button class="cal__go" type="button" data-go="-1" aria-label="Previous month"${y === today.getFullYear() && m === today.getMonth() ? " disabled" : ""}>${arrow("M15 6l-6 6 6 6")}</button>
      <button class="cal__go" type="button" data-go="1" aria-label="Next month"${new Date(y, m + 1, 1) > last ? " disabled" : ""}>${arrow("M9 6l6 6-6 6")}</button></div></div>
      <div class="cal__grid">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => `<span class="cal__wd" aria-hidden="true">${w}</span>`).join("")}${"<span></span>".repeat(lead)}`;
    for (let n = 1; n <= count; n++) {
      const d = new Date(y, m, n), on = +d === +day;
      h += isOpen(d)
        ? `<button class="cal__day${on ? " on" : ""}" type="button" data-n="${n}" aria-pressed="${on}" aria-label="${say(d, LONG)}" tabindex="-1">${n}</button>`
        : `<span class="cal__day${+d === +today ? " today" : ""}" aria-hidden="true">${n}</span>`;
    }
    cal.innerHTML = h + "</div>";
    // one stop for the Tab key; the arrow keys move between days
    const stop = cal.querySelector("button.cal__day.on") || cal.querySelector("button.cal__day");
    if (stop) stop.tabIndex = 0;
    if (focus) (cal.querySelector(focus + ":not(:disabled)") || cal.querySelector(".cal__go:not(:disabled)"))?.focus();
  }
  function drawTimes() {
    dayLine.textContent = say(day, { weekday: "long", month: "short", day: "numeric" });
    list.innerHTML = BOOKING.times.map((t) => `<button class="pick__time${t === time ? " on" : ""}" type="button" aria-pressed="${t === time}">${t}</button>`).join("");
    next.disabled = !time;
  }
  cal.addEventListener("click", (e) => {
    const go = e.target.closest(".cal__go");
    if (go) { view.setMonth(view.getMonth() + +go.dataset.go); drawMonth(`[data-go="${go.dataset.go}"]`); return; }
    const b = e.target.closest("button.cal__day");
    if (!b) return;
    day = new Date(view.getFullYear(), view.getMonth(), +b.dataset.n);
    time = null;
    drawMonth("button.cal__day.on");
    drawTimes();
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
    list.querySelectorAll(".pick__time").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    next.disabled = false;
  });
  // which step shows: 1 the calendar, 2 the form, 3 "press send"
  function show(n) {
    if (n === 1) card.removeAttribute("data-step"); else card.dataset.step = n;
    steps.forEach((s, i) => s.classList.toggle("on", i === Math.min(n, 2) - 1));
    const pane = n === 1 ? pick : n === 2 ? form : null;
    if (pane) { pane.classList.remove("slide"); void pane.offsetWidth; pane.classList.add("slide"); }
    if (card.getBoundingClientRect().top < 70) card.scrollIntoView({ block: "start" });
  }
  next.addEventListener("click", () => {
    document.getElementById("call-when").textContent = `${say(day, { weekday: "short", month: "short", day: "numeric" })} at ${time}`;
    chosen.hidden = false;
    show(2);
    form.elements.name.focus({ preventScroll: true });
  });
  document.getElementById("call-change").addEventListener("click", () => {
    show(1);
    (list.querySelector(".pick__time.on") || list.querySelector(".pick__time")).focus({ preventScroll: true });
  });
  drawMonth();
  drawTimes();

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
    const lines = ["Hello, I would like to book a free consultation.", ""];
    if (time) lines.push("Time I picked: " + say(day, LONG) + " at " + time + ", Pacific time", "");
    lines.push("Name: " + v.name.trim());
    lines.push("Reach me at: " + v.reach.trim());
    if (v.message.trim()) lines.push("", "What my business does:", v.message.trim());
    const body = lines.join("\n");
    document.getElementById("call-copy").textContent = body;
    form.hidden = true;
    done.hidden = false;
    show(3);
    done.focus();
    location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Free consultation request")}&body=${encodeURIComponent(body)}`;
  });
  document.getElementById("call-back").addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
    show(2);
    form.elements.name.focus();
  });
}

// The change of page fades on the way to and from the booking page, and to Services, Free check and About on Home
addEventListener("pageswap", (e) => {
  if (!e.viewTransition) return;
  e.viewTransition.ready.catch(() => {}); // a fade that is skipped is not an error
  const to = new URL(e.activation?.entry?.url || location.href);
  const booking = [location.pathname, to.pathname].some((path) => path.endsWith("/book.html"));
  if (!booking && !["#services", "#free-check", "#about"].includes(to.hash)) e.viewTransition.skipTransition();
});

document.getElementById("year").textContent = new Date().getFullYear();
