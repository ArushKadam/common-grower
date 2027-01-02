// Runs on every guide page. Without it the page still says everything.
(() => {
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

  // copy buttons on guide code builders
  document.querySelectorAll(".gd-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = document.getElementById(btn.dataset.copy);
      if (!code) return;
      const old = btn.textContent;
      try {
        await navigator.clipboard.writeText(code.textContent);
        btn.textContent = "Copied";
      } catch {
        const r = document.createRange();
        r.selectNodeContents(code);
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
        btn.textContent = "Selected text";
      }
      setTimeout(() => { btn.textContent = old; }, 1600);
    });
  });

  // llms.txt v2.1 builder
  const llms = document.querySelector(".gd-llms");
  if (llms) {
    const updateLlms = () => {
      const mode = llms.querySelector("[name=llms-mode]:checked")?.value || "local";
      const name = llms.querySelector("#llms-name").value.trim() || "Your Business";
      const city = llms.querySelector("#llms-city").value.trim() || "Your City";
      const note = llms.querySelector("#llms-note").value.trim() || "Plain summary of what your business sells.";
      const raw = llms.querySelector("#llms-url").value.trim().replace(/\/+$/, "") || "https://example.com";
      const list = mode === "saas"
        ? `## Product & Docs\n- [Features](${raw}/features.html): core workflows, integrations and limits.\n- [Pricing](${raw}/pricing.html): current monthly and annual plans.\n- [Documentation](${raw}/docs/): setup guides and API reference.`
        : `## Services\n- [Main services](${raw}/services.html): repairs, installs and standard service areas.\n- [Book a visit](${raw}/book.html): call or request an appointment online.`;
      llms.querySelector("#llms-code").textContent = `# ${name}\n\n> ${note.replace(/\.$/, "")} serving ${city}.\n\n${list}`;
    };
    llms.addEventListener("input", (e) => {
      if (e.target.name === "llms-mode") {
        const isSaas = e.target.value === "saas";
        llms.querySelector("#llms-name").value = isSaas ? "Pinecrest Software" : "Rivera Plumbing";
        llms.querySelector("#llms-city").value = isSaas ? "United States" : "Fremont and Hayward, CA";
        llms.querySelector("#llms-note").value = isSaas ? "Scheduling and job-tracking app for field crews." : "Licensed residential plumbing, water heaters and drain clearing.";
      }
      updateLlms();
    });
    updateLlms();
  }

  // LocalBusiness JSON-LD builder
  const schemaBox = document.querySelector(".gd-schema");
  if (schemaBox) {
    const updateSchema = () => {
      const kind = schemaBox.querySelector("[name=sc-kind]:checked")?.value || "shop";
      const name = schemaBox.querySelector("#sc-name").value.trim() || "Your Business";
      const phone = schemaBox.querySelector("#sc-phone").value.trim() || "+1-555-010-0000";
      const cityRaw = schemaBox.querySelector("#sc-city").value.trim() || "Fremont, CA";
      const url = schemaBox.querySelector("#sc-url").value.trim() || "https://example.com";
      const [loc, reg] = cityRaw.split(",").map((x) => x.trim());
      const obj = { "@context": "https://schema.org", "@type": "LocalBusiness", name, url, telephone: phone };
      if (kind === "shop") {
        obj.address = { "@type": "PostalAddress", addressLocality: loc || "Fremont", addressRegion: reg || "CA", addressCountry: "US" };
      } else {
        obj.address = { "@type": "PostalAddress", addressLocality: loc || "Fremont", addressRegion: reg || "CA", addressCountry: "US" };
        obj.areaServed = cityRaw;
      }
      // the whole tag, so it is safe to paste. "<" is escaped so typed text cannot close the tag early
      schemaBox.querySelector("#sc-code").textContent = `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2).replace(/</g, "\\u003c")}\n<\/script>`;
    };
    schemaBox.addEventListener("input", updateSchema);
    updateSchema();
  }

  // robots.txt policy builder
  const robotsBox = document.querySelector(".gd-robots");
  if (robotsBox) {
    const updateRobots = () => {
      const mode = robotsBox.querySelector("[name=rb-mode]:checked")?.value || "hybrid";
      const hide = robotsBox.querySelector("#rb-hide").value.trim();
      const map = robotsBox.querySelector("#rb-map").value.trim() || "https://example.com/sitemap.xml";
      // A bot with its own group ignores the * group, so every allowed bot shares one group with the hidden folder
      const search = ["*", "Googlebot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"];
      const training = ["GPTBot", "ClaudeBot", "Google-Extended"];
      const allowed = mode === "open" ? [...search, ...training] : mode === "strict" ? ["*", "Googlebot"] : search;
      const blocked = mode === "open" ? [] : mode === "strict" ? [...search.slice(2), ...training] : training;
      const agents = (list) => list.map((bot) => `User-agent: ${bot}`);
      const lines = agents(allowed);
      if (hide) lines.push(`Disallow: ${hide.startsWith("/") ? hide : "/" + hide}`);
      lines.push("Allow: /");
      if (blocked.length) lines.push("", ...agents(blocked), "Disallow: /");
      lines.push("", `Sitemap: ${map}`);
      robotsBox.querySelector("#rb-code").textContent = lines.join("\n");
    };
    robotsBox.addEventListener("input", updateRobots);
    updateRobots();
  }

  // DIY sample website audit scorecard
  const auditBox = document.querySelector(".gd-audit-score");
  if (auditBox) {
    const boxes = [...auditBox.querySelectorAll("input[type=checkbox]")];
    const bar = auditBox.querySelector("[data-audit-bar]");
    const done = auditBox.querySelector("[data-audit-done]");
    const msg = auditBox.querySelector("[data-audit-msg]");
    const updateAudit = () => {
      const count = boxes.filter((b) => b.checked).length;
      const total = boxes.length;
      bar.style.width = `${(count / total) * 100}%`;
      done.textContent = `${count} / ${total}`;
      msg.textContent = count === 0
        ? "Check each item as you verify it on your site."
        : count < 5
          ? "Fix any missed crawl, speed or form checks first."
          : count < total
            ? "Solid core. Finish the remaining checks below."
            : "Every sample check passed. Focus on photos and reviews.";
    };
    auditBox.addEventListener("change", updateAudit);
    auditBox.querySelector(".gd-audit-reset")?.addEventListener("click", () => {
      boxes.forEach((b) => { b.checked = false; });
      updateAudit();
    });
    updateAudit();
  }
})();
