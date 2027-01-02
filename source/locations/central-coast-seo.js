// Central Coast SEO location page (central-coast-seo.html)
// Main searches: "central coast seo", "monterey san luis obispo local seo", "central coast marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("cco-form"), outBox = document.getElementById("cco-out");
  if (!f || !outBox) return;
  const run = () => {
    const miles = Math.max(10, Math.min(200, Number(f.miles.value) || 45));
    const zone = f.zone.value;
    outBox.innerHTML = zone === "coast"
      ? `<h4>Coast and Highway 1 (${miles}-mile limit)</h4><p>Keep coast jobs around Monterey Bay, Santa Cruz and Morro Bay separate from inland towns, with their own travel minimum.</p>`
      : `<h4>Inland US-101 towns (${miles}-mile limit)</h4><p>Give Paso Robles, Salinas and Santa Maria set service days, and only list the towns inside your mile limit.</p>`;
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/central-coast-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Central Coast SEO Services", serviceType: "Local SEO and AEO across California's Central Coast counties", url, areaServed: { "@type": "Place", name: "Central Coast, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Central Coast SEO | MarcoSEO",
    "Central Coast SEO across Santa Cruz, Monterey, San Benito, San Luis Obispo, and Santa Barbara counties: coast and US-101 service days, travel limits and plan prices.",
    "Central Coast SEO for coast and US-101 businesses",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("central-coast-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="cco-rad-h">
        <div class="lc-panel__head">
          <h2 id="cco-rad-h">Travel limit planner</h2>
          <p>Enter your mile limit and see what to put on the page.</p>
        </div>
        <form class="lc-form" id="cco-form">
          <div class="lc-form__row">
            <div><label for="cco-m">Max one-way miles</label><input id="cco-m" name="miles" type="number" min="10" max="200" value="45"></div>
            <div><label for="cco-z">Terrain focus</label><select id="cco-z" name="zone"><option value="coast">Coast &amp; Highway 1</option><option value="inland">Inland US-101 Valleys</option></select></div>
          </div>
          <div class="lc-out lc-out--next" id="cco-out" aria-live="polite"></div>
        </form>
      </aside>
      <div class="lc-hero__copy">
        <h1>Central Coast SEO from Monterey Bay to Santa Barbara.</h1>
        <p>${out("https://dot.ca.gov/caltrans-near-me/district-5/district-5-popular-links/d5-about", "Caltrans groups five Central Coast counties in District 5")}. List the county and service day on a booking page. Show the route you use for coastal properties and the counties where your crew makes a separate inland run.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="locations.html">All 25 areas</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cco-tbl-h">
    <div class="wrap">
      <h2 id="cco-tbl-h" class="rise"><span>Coast jobs and inland jobs</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Area or route</th><th>What to check</th><th>What your page should say</th></tr></thead>
          <tbody>
            <tr><td>San Luis Obispo County</td><td>Ask whether the job is on the coast or inland near US-101.</td><td>Quote the service day for that route before confirming a visit.</td>
            <tr><td>Monterey County</td><td>Ask whether guests or crews will be on site during the visit.</td><td>Offer a separate arrival window for hospitality work that must finish before check-in.</td>
            <tr><td>Highway 1 and US-101 work</td><td>Road work listed by Caltrans ${out("https://dot.ca.gov/caltrans-near-me/district-5", "District 5")}</td><td>Say that service days on the coast can change when a road closes.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cco-svg-h">
    <div class="wrap">
      <h2 id="cco-svg-h" class="rise"><span>Three areas along US-101</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 175" role="img" aria-label="Central Coast corridor diagram showing North Coast Santa Cruz and Monterey, Mid-Coast San Luis Obispo, and South Coast Santa Barbara">
          <rect x="0" y="0" width="760" height="175" fill="#F0F2F3"/>
          <line x1="60" y1="88" x2="700" y2="88" stroke="#1B1E22" stroke-width="5"/>
          <rect x="35" y="24" width="210" height="126" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="52" y="54" font-size="14" font-weight="600" fill="#1B1E22">Monterey Bay &amp; Salinas</text>
          <text x="52" y="78" font-size="12" fill="#51575E">Santa Cruz, Monterey, San Benito</text>
          <text x="52" y="100" font-size="12" fill="#51575E">Northern Central Coast</text>
          <rect x="275" y="24" width="210" height="126" rx="12" fill="#FF9254"/>
          <text x="292" y="54" font-size="14" font-weight="600" fill="#1B1E22">San Luis Obispo Hub</text>
          <text x="292" y="78" font-size="12" fill="#1B1E22">Paso Robles, SLO &amp; Five Cities</text>
          <text x="292" y="100" font-size="12" fill="#1B1E22">Middle Central Coast</text>
          <rect x="515" y="24" width="210" height="126" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="532" y="54" font-size="14" font-weight="600" fill="#1B1E22">Santa Barbara Corridor</text>
          <text x="532" y="78" font-size="12" fill="#51575E">Santa Maria to South Coast</text>
          <text x="532" y="100" font-size="12" fill="#51575E">Southern Central Coast</text>
        </svg>
        <figcaption>Group service pages by area instead of making a thin page for every town.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cco-stp-h">
    <div class="wrap">
      <h2 id="cco-stp-h" class="rise"><span>Central Coast SEO plans and next steps</span></h2>
      <ol class="lc-steps">
        <li><h3>Anchor one home county first</h3><p>Build up Google reviews in your home county before adding pages for other counties.</p></li>
        <li><h3>Pick the MarcoSEO tier that fits</h3><p>Plans run from $${low} a month (plus ${fee}) to $${high} a month on Dominate, plus setup and ad spend. Growth and Dominate add AEO (help getting named by tools like ChatGPT) and a 24/7 AI receptionist. Dominate has a guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("central-coast-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
