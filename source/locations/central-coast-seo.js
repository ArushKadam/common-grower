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
      ? `<h4>Coastal fog &amp; Highway 1 zone (${miles}-mile radius)</h4><p>Split salty coastal conditions around Monterey Bay, Santa Cruz, and Morro Bay from warmer inland towns so repair specs and travel minimums stay honest.</p>`
      : `<h4>Inland US-101 valley hubs (${miles}-mile radius)</h4><p>Group Paso Robles, Salinas, and Santa Maria around clear US-101 dispatch days rather than claiming same-hour arrival across 200 miles.</p>`;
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
    "Central Coast SEO & Multi-County US-101 Marketing | MarcoSEO",
    "Central Coast SEO across Santa Cruz, Monterey, San Benito, San Luis Obispo, and Santa Barbara counties: US-101 dispatch bounds, Caltrans District 5 context, and pricing.",
    "Central Coast SEO built for coastal and US-101 markets",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("central-coast-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="cco-rad-h">
        <div class="lc-panel__head">
          <h2 id="cco-rad-h">US-101 Multi-County Radius Planner</h2>
          <p>Test how far your crews can travel profitably along the Central Coast.</p>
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
        <h1>Central Coast SEO across Monterey Bay to Santa Barbara.</h1>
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
      <h2 id="cco-tbl-h" class="rise"><span>County scale and coastal versus inland buyer needs</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Central Coast Factor</th><th>Verified Scope</th><th>Marketing Adjustment</th></tr></thead>
          <tbody>
            <tr><td>San Luis Obispo County</td><td>Ask whether the job is on the coast or inland near US-101.</td><td>Quote the service day for that route before confirming a visit.</td>
            <tr><td>Monterey County</td><td>Ask whether guests or crews will be on site during the visit.</td><td>Offer a separate arrival window for hospitality work that must finish before check-in.</td>
            <tr><td>Highway 1 &amp; 101 maintenance</td><td>Caltrans ${out("https://dot.ca.gov/caltrans-near-me/district-5", "District 5")} corridor work</td><td>Publish clear detour-aware service days for coastal properties south of Carmel or Cambria.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cco-svg-h">
    <div class="wrap">
      <h2 id="cco-svg-h" class="rise"><span>Five-county corridor structure along US-101</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 175" role="img" aria-label="Central Coast corridor diagram showing North Coast Santa Cruz and Monterey, Mid-Coast San Luis Obispo, and South Coast Santa Barbara">
          <rect x="0" y="0" width="760" height="175" fill="#F0F2F3"/>
          <line x1="60" y1="88" x2="700" y2="88" stroke="#1B1E22" stroke-width="5"/>
          <rect x="35" y="24" width="210" height="126" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="52" y="54" font-size="14" font-weight="600" fill="#1B1E22">Monterey Bay &amp; Salinas</text>
          <text x="52" y="78" font-size="12" fill="#51575E">Santa Cruz, Monterey, San Benito</text>
          <text x="52" y="100" font-size="12" fill="#51575E">Hospitality, ag &amp; coastal roofs</text>
          <rect x="275" y="24" width="210" height="126" rx="12" fill="#FF9254"/>
          <text x="292" y="54" font-size="14" font-weight="600" fill="#1B1E22">San Luis Obispo Hub</text>
          <text x="292" y="78" font-size="12" fill="#1B1E22">Paso Robles, SLO &amp; Five Cities</text>
          <text x="292" y="100" font-size="12" fill="#1B1E22">Vineyard B2B &amp; university trades</text>
          <rect x="515" y="24" width="210" height="126" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="532" y="54" font-size="14" font-weight="600" fill="#1B1E22">Santa Barbara Corridor</text>
          <text x="532" y="78" font-size="12" fill="#51575E">Santa Maria to South Coast</text>
          <text x="532" y="100" font-size="12" fill="#51575E">Custom remodeling &amp; clinics</text>
        </svg>
        <figcaption>Group Central Coast service pages by metro hub along US-101 instead of thin town lists.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cco-stp-h">
    <div class="wrap">
      <h2 id="cco-stp-h" class="rise"><span>Central Coast SEO plans and next steps</span></h2>
      <ol class="lc-steps">
        <li><h3>Anchor one home county first</h3><p>Establish strong Map Pack reviews in your primary county before adding secondary US-101 hub pages.</p></li>
        <li><h3>Pick the MarcoSEO tier that fits</h3><p>Plans run from $${low} a month (plus ${fee}) up to $${high} a month with AEO for ChatGPT answers, 24/7 AI call coverage, and top-3 Maps billing protection.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("central-coast-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
