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

// The change of page fades on the way to and from the booking page, and to Services, Free check and About on Home
addEventListener("pageswap", (e) => {
  if (!e.viewTransition) return;
  e.viewTransition.ready.catch(() => {}); // a fade that is skipped is not an error
  const to = new URL(e.activation?.entry?.url || location.href);
  const booking = [location.pathname, to.pathname].some((path) => path.endsWith("/book.html"));
  if (!booking && !["#services", "#free-check", "#about"].includes(to.hash)) e.viewTransition.skipTransition();
});

document.getElementById("year").textContent = new Date().getFullYear();
