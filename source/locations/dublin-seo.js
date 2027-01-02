// Dublin SEO location page (dublin-seo.html)
// Main searches: "dublin ca seo", "dublin local seo", "seo company dublin california".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRACKS = {
  east: {
    title: "East Dublin Newer Tracts & Townhomes",
    searches: "EV charger install, garage epoxy, whole-home water filtration, HOA patio covers",
    advice: "Focus on builder-upgrade keywords, HOA architectural packet support, and clean photo galleries of modern 2-story garages and yards."
  },
  west: {
    title: "West Dublin & Boulevard Commercial Strip",
    searches: "Auto repair, dental clinic, urgent plumbing, restaurant and retail Maps",
    advice: "Prioritize parking directions near Dublin Boulevard, accurate weekend hours, and fast review requests after every finished visit."
  },
  commute: {
    title: "I-580 / I-680 & BART Commuter Households",
    searches: "After-hours HVAC text, Saturday dental appointments, online estimate scheduling",
    advice: "Enable mobile booking and SMS replies so commuters riding BART between Oakland and Dublin can book without a phone tag loop."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".db-btn")];
  const h = document.getElementById("db-h"), s = document.getElementById("db-s"), a = document.getElementById("db-a");
  if (!btns.length || !h) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    h.textContent = b.dataset.title;
    s.textContent = "High-intent queries: " + b.dataset.searches;
    a.textContent = b.dataset.advice;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/dublin-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Dublin CA SEO Services", serviceType: "Local SEO and lead follow-up in Dublin, California", url, areaServed: { "@type": "City", name: "Dublin" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const t0 = TRACKS.east;
  return head(
    "Dublin CA SEO & Local Search Strategy | MarcoSEO",
    "Dublin CA SEO built around rapid East Dublin residential growth, the I-580 and I-680 crossroads, BART commuters, and honest service-area boundaries.",
    "Dublin CA SEO for fast-growing Amador Valley neighborhoods",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("dublin-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>Dublin CA SEO built for the I-580 and I-680 crossroads.</h1>
        <p>${out("https://www.dublin.ca.gov/1558/Downtown-Dublin", "Downtown Dublin sits on Dublin Boulevard near I-580 and I-680")}. A shop should give the customer a driveway or parking entrance. A mobile installer should give the customer a booking window by side of town.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="seo-dashboard.html">See live lead tracking</a>
        </div>
      </div>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 190" role="img" aria-label="Crossroads diagram showing I-580 east-west and I-680 north-south converging in Dublin">
          <rect x="0" y="0" width="760" height="190" fill="#F0F2F3"/>
          <line x1="20" y1="95" x2="740" y2="95" stroke="#1B1E22" stroke-width="6"/>
          <line x1="380" y1="15" x2="380" y2="175" stroke="#1B1E22" stroke-width="6"/>
          <circle cx="380" cy="95" r="24" fill="#FF9254" stroke="#1B1E22" stroke-width="3"/>
          <text x="342" y="100" font-size="12" font-weight="700" fill="#1B1E22">580 / 680</text>
          <rect x="42" y="24" width="240" height="52" rx="10" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="58" y="47" font-size="13" font-weight="600" fill="#1B1E22">West Dublin &amp; San Ramon Edge</text>
          <text x="58" y="65" font-size="12" fill="#51575E">Retail, clinics, auto &amp; repair bays</text>
          <rect x="478" y="24" width="240" height="52" rx="10" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="494" y="47" font-size="13" font-weight="600" fill="#1B1E22">East Dublin New Subdivisions</text>
          <text x="494" y="65" font-size="12" fill="#51575E">EV panels, solar, water &amp; remodel upgrades</text>
          <rect x="478" y="118" width="240" height="52" rx="10" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="494" y="141" font-size="13" font-weight="600" fill="#1B1E22">Dublin/Pleasanton BART</text>
          <text x="494" y="159" font-size="12" fill="#51575E">Commuter text-back &amp; weekend slots</text>
        </svg>
        <figcaption>I-580 and I-680 split Dublin into distinct buyer zones: established west-side storefronts and rapidly built east-side homes.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="db-sel-h">
    <div class="wrap">
      <h2 id="db-sel-h" class="rise"><span>Pick your Dublin neighborhood focus</span></h2>
      <div class="lc-panel">
        <div class="lc-pills" role="group" aria-label="Select Dublin neighborhood crowd">
          <button type="button" class="lc-pill db-btn" aria-pressed="true" data-title="${TRACKS.east.title}" data-searches="${TRACKS.east.searches}" data-advice="${TRACKS.east.advice}">East Dublin Tracts</button>
          <button type="button" class="lc-pill db-btn" aria-pressed="false" data-title="${TRACKS.west.title}" data-searches="${TRACKS.west.searches}" data-advice="${TRACKS.west.advice}">West Dublin Strip</button>
          <button type="button" class="lc-pill db-btn" aria-pressed="false" data-title="${TRACKS.commute.title}" data-searches="${TRACKS.commute.searches}" data-advice="${TRACKS.commute.advice}">BART Commuters</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="db-h">${t0.title}</h4>
          <p id="db-s">High-intent queries: ${t0.searches}</p>
          <p id="db-a">${t0.advice}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="db-ops-h">
    <div class="wrap">
      <h2 id="db-ops-h" class="rise"><span>City forms, transit commuters, and honest service bounds</span></h2>
      <div class="lc-details">
        <details open>
          <summary>How do local permits and business steps work in Dublin?</summary>
          <p>For an electrical or remodeling job, tell the customer whether your quote includes the permit application and who schedules inspection.</p>
        </details>
        <details>
          <summary>Why does transit access change phone conversion in Dublin?</summary>
          <p>Link your office directions to ${out("https://www.bart.gov/stations", "BART’s station directory")}. Provide a short form so a customer on the train can book without a call.</p>
        </details>
        <details>
          <summary>Which neighboring pages pair cleanly without overlapping?</summary>
          <p>Keep <a href="pleasanton-seo.html">Pleasanton SEO</a> and <a href="san-ramon-seo.html">San Ramon SEO</a> focused on their own city permits and commercial zones instead of duplicating Dublin wording.</p>
        </details>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="db-prc-h">
    <div class="wrap">
      <h2 id="db-prc-h" class="rise"><span>Dublin SEO fits and investment</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>MarcoSEO Plan</th><th>Monthly Rate</th><th>Best Fit in Dublin</th></tr></thead>
          <tbody>
            <tr><td>Starter</td><td>$${low} / mo (plus ${fee})</td><td>Shops and clinics needing clean Google Maps, five core pages, and instant missed-call text-back.</td></tr>
            <tr><td>Growth</td><td>Included up to $${high} / mo</td><td>Growing crews wanting ChatGPT/AEO visibility, 24/7 AI reception, and distinct city pages.</td></tr>
            <tr><td>Dominate</td><td>$${high} / mo + setup &amp; ads</td><td>Teams seeking city exclusivity and a top-3 Maps guarantee within 90 days.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</main>
` + end() + foot("dublin-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
