// Sacramento Area SEO location page (sacramento-area-seo.html)
// Main searches: "sacramento seo", "sacramento local seo", "sacramento area digital marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("sac-chk"), outBox = document.getElementById("sac-out");
  if (!f || !outBox) return;
  const run = () => {
    const bot = f.bot.checked, smud = f.smud.checked, zone = f.zone.checked;
    const score = [bot, smud, zone].filter(Boolean).length;
    const list = [];
    if (!bot) list.push("Replace generic 'business license' copy with City of Sacramento Business Operations Tax accuracy.");
    if (!smud) list.push("Separate SMUD electric/heat-pump incentive pages from neighboring PG&E suburbs.");
    if (!zone) list.push("Organize metro landing pages by Sacramento, Placer, and Yolo corridors rather than cloning 20 suburbs.");
    outBox.innerHTML = `<h4>Sacramento Readiness: ${score} / 3 checks passing</h4>` + (list.length ? `<ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul>` : "<p>Your Greater Sacramento setup aligns tax terminology, SMUD territory messaging, and regional link structure.</p>");
  };
  f.addEventListener("change", run);
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/sacramento-area-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Sacramento Area SEO Services", serviceType: "Local SEO and AEO for Greater Sacramento businesses", url, areaServed: { "@type": "AdministrativeArea", name: "Sacramento Metropolitan Area" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Sacramento Area SEO & Greater Metro Marketing | MarcoSEO",
    "Sacramento area SEO built for the Sacramento metro: Business Operations Tax accuracy, SMUD heat-pump and EV search intent, and highway corridor hubs.",
    "Sacramento area SEO across seven counties and SMUD territory",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("sacramento-area-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Sacramento area SEO built for the routes and utilities you actually serve.</h1>
        <p>${out("https://www.cityofsacramento.gov/edd/business/small-business-guide", "Sacramento’s small-business guide calls its city filing a Business Operations Tax certificate")}. Use that name in commercial onboarding. On a residential quote form, collect the ZIP code and utility before you mention an upgrade rebate.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="central-valley-seo.html">Compare Central Valley SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="sac-chk-h">
        <div class="lc-panel__head">
          <h2 id="sac-chk-h">Greater Sacramento Checklist</h2>
          <p>Verify three local details that separate real regional pages from templates.</p>
        </div>
        <form class="lc-form" id="sac-chk">
          <label><input type="checkbox" name="bot" checked> Cites Business Operations Tax (not a generic license)</label>
          <label><input type="checkbox" name="smud"> Separates SMUD electric programs from PG&amp;E suburbs</label>
          <label><input type="checkbox" name="zone"> Targets highway corridors instead of cloned suburbs</label>
        </form>
        <div class="lc-out lc-out--next" id="sac-out" aria-live="polite"></div>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sac-stp-h">
    <div class="wrap">
      <h2 id="sac-stp-h" class="rise"><span>Local tax, utility, and corridor facts in Sacramento</span></h2>
      <ol class="lc-steps">
        <li><h3>Name Sacramento's Business Operations Tax accurately</h3><p>City revenue rules note that Sacramento ${out("https://www.cityofsacramento.gov/finance/revenue/business-operations-tax", "does not issue a general business license")} and instead requires a Business Operations Tax certificate under Chapter 3.08. Commercial B2B and contractor pages look immediately sharper when they get that right.</p></li>
        <li><h3>Build dedicated SMUD efficiency &amp; electrification pages</h3><p>Ask the customer for their utility and equipment model first. Link directly to ${out("https://www.smud.org/", "SMUD")} if that is their provider so they can confirm current offers.</p></li>
        <li><h3>Align commercial outreach with regional infrastructure</h3><p>Keep separate dispatch instructions for I-80 and US-50 routes. Use the job address to assign the crew rather than assuming one team can cover the whole metro.</p></li>
      </ol>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sac-svg-h">
    <div class="wrap">
      <h2 id="sac-svg-h" class="rise"><span>Corridor map for Greater Sacramento trades</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 185" role="img" aria-label="Diagram of Greater Sacramento corridors: Yolo I-80 west, Sacramento SMUD core center, Placer/El Dorado I-80 and US-50 east">
          <rect x="0" y="0" width="760" height="185" fill="#F0F2F3"/>
          <line x1="60" y1="95" x2="700" y2="95" stroke="#1B1E22" stroke-width="5"/>
          <rect x="40" y="28" width="200" height="128" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="56" y="60" font-size="14" font-weight="600" fill="#1B1E22">Yolo &amp; West I-80</text>
          <text x="56" y="84" font-size="12" fill="#51575E">Davis, Woodland, West Sac</text>
          <text x="56" y="106" font-size="12" fill="#51575E">University &amp; ag logistics</text>
          <rect x="280" y="28" width="200" height="128" rx="12" fill="#FF9254"/>
          <text x="296" y="60" font-size="14" font-weight="600" fill="#1B1E22">Sacramento Core (SMUD)</text>
          <text x="296" y="84" font-size="12" fill="#1B1E22">BOT certificate &amp; Midtown</text>
          <text x="296" y="106" font-size="12" fill="#1B1E22">Heat pumps, roofs, clinics</text>
          <rect x="520" y="28" width="200" height="128" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="536" y="60" font-size="14" font-weight="600" fill="#1B1E22">Placer &amp; US-50 East</text>
          <text x="536" y="84" font-size="12" fill="#51575E">Roseville, Folsom, Elk Grove</text>
          <text x="536" y="106" font-size="12" fill="#51575E">Suburban roofs, pools, HVAC</text>
        </svg>
        <figcaption>Three distinct Greater Sacramento corridors keep service pages focused and profitable.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sac-dl-h">
    <div class="wrap">
      <h2 id="sac-dl-h" class="rise"><span>Sacramento SEO pricing and answers</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>How much do Sacramento SEO plans cost?</dt>
          <dd>Starter is $${low} a month (plus ${fee}), Growth adds AEO for ChatGPT and 24/7 AI reception, and Dominate is $${high} a month with ad management and metro/city exclusivity.</dd>
        </div>
        <div>
          <dt>How do we handle nearby suburbs without duplicate pages?</dt>
          <dd>Check our <a href="locations.html">locations hub</a> and <a href="local-seo.html">Local SEO</a> methodology: build separate pages only where utilities, rules, or job mixes genuinely differ.</dd>
        </div>
      </dl>
    </div>
  </section>
</main>
` + end() + foot("sacramento-area-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
