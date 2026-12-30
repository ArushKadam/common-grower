// Runs on every guide page. Without it the page still says everything.
(() => {
  // the cover shows the problem, then solves it once
  const cover = document.querySelector(".gd-plate .cv");
  setTimeout(() => cover.classList.add("on"), 900);
  const next = document.querySelector(".gd-next .cv");
  new IntersectionObserver((list, watch) => { if (list.some((s) => s.isIntersecting)) { next.classList.add("on"); watch.disconnect(); } }, { threshold: 0.6 }).observe(next);

  // the side list marks the section you are reading
  const links = [...document.querySelectorAll(".gd-toc a")], parts = links.map((a) => document.getElementById(a.hash.slice(1)));
  let now = -1, asked = false;
  const mark = () => {
    asked = false;
    const line = innerHeight * 0.35, end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let i = end ? parts.length - 1 : 0;
    if (!end) parts.forEach((part, n) => { if (part.getBoundingClientRect().top <= line) i = n; });
    if (i === now) return;
    links[now]?.removeAttribute("aria-current");
    links[now = i].setAttribute("aria-current", "true");
  };
  addEventListener("scroll", () => { if (!asked) { asked = true; requestAnimationFrame(mark); } }, { passive: true });
  addEventListener("resize", mark);
  mark();

  const money = (n) => "$" + (+n).toLocaleString("en-US");
  const fill = (el) => el.style.setProperty("--at", (el.value - el.min) / (el.max - el.min) * 100 + "%");
  const run = (box, work) => { if (box) { const go = () => { box.querySelectorAll("[type=range]").forEach(fill); work((q) => box.querySelector(q)); }; box.addEventListener("input", go); go(); } };
  // one new review and the star score: the plain average, rounded to one decimal place
  run(document.querySelector(".gd-avg"), ($) => {
    const n = +$("#avg-n").value;
    $("[data-n]").textContent = n;
    $("[data-out]").textContent = ((4.8 * n + +$("[name=avg-s]:checked").value) / (n + 1)).toFixed(1);
  });
  // monthly price divided by what one job leaves you, rounded up
  run(document.querySelector(".gd-even"), ($) => {
    const p = +$("#ev-p").value, k = +$("#ev-k").value, jobs = Math.ceil(p / k);
    $("[data-p]").textContent = money(p);
    $("[data-k]").textContent = money(k);
    $("[data-out]").textContent = jobs;
    $("[data-unit]").textContent = `extra ${jobs === 1 ? "job" : "jobs"} a month to break even`;
  });
})();
