// Central Valley SEO location page (central-valley-seo.html)
// Main searches: "central valley seo", "san joaquin valley local seo", "central valley digital marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("cv-form"), outBox = document.getElementById("cv-out");
  if (!f || !outBox) return;
  const run = () => {
    const hubs = Math.max(1, Math.min(8, Number(f.hubs.value) || 2));
    const mode = f.mode.value;
    outBox.innerHTML = mode === "single"
      ? `<h4>1 Hub + ${Math.min(hubs, 3)} Anchor Metro Pages</h4><p>A single Central Valley branch cannot rank credibly in eighteen counties at once. Anchor your site in your real base city first, then add up to ${Math.min(hubs, 3)} distinct metro hubs where crews actually run daily trucks.</p>`
      : `<h4>${hubs} Regional Yards = ${hubs} Distinct Location Hubs</h4><p>With physical yards or verified service territories across ${hubs} Valley metros, give each hub its own local compliance, air-district rebates, and project gallery.</p>`;
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/central-valley-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Central Valley SEO Services", serviceType: "Regional SEO and AEO across California's Central Valley", url, areaServed: { "@type": "Place", name: "Central Valley, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Central Valley SEO & Regional Corridor Strategy | MarcoSEO",
    "Central Valley SEO built for multi-city corridors along I-5 and Highway 99: avoiding 18-county doorway traps, Valley Air incentives, and B2B agricultural intent.",
    "Central Valley SEO across Highway 99 and I-5 corridors",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("central-valley-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Central Valley SEO for the routes your crew can cover.</h1>
        <p>${out("https://www.usgs.gov/centers/california-water-science-center/central-valley-regional-overview", "The USGS describes the Central Valley through the Sacramento and San Joaquin valleys")}. Start with the city where your crew actually works. Compare a Sacramento run with a Fresno run before adding a service area that you would struggle to reach.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="sacramento-area-seo.html">See Sacramento area SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="cv-gate-h">
        <div class="lc-panel__head">
          <h2 id="cv-gate-h">Hub-vs-City Gatekeeper</h2>
          <p>See how many Central Valley pages your real operations justify.</p>
        </div>
        <form class="lc-form" id="cv-form">
          <div class="lc-form__row">
            <div><label for="cv-hubs">Active metro markets served</label><input id="cv-hubs" name="hubs" type="number" min="1" max="8" value="3"></div>
            <div><label for="cv-mode">Office / fleet setup</label><select id="cv-mode" name="mode"><option value="single">One central yard</option><option value="multi">Multiple staffed branches</option></select></div>
          </div>
          <div class="lc-out lc-out--next" id="cv-out" aria-live="polite"></div>
        </form>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cv-tbl-h">
    <div class="wrap">
      <h2 id="cv-tbl-h" class="rise"><span>Splitting the Valley's three distinct sub-markets</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Valley Subregion</th><th>Anchor Metros</th><th>Search Intent Difference</th></tr></thead>
          <tbody>
            <tr><td>Northern / Sacramento Valley</td><td><a href="sacramento-area-seo.html">Sacramento area</a>, Roseville, Yuba City</td><td>State government B2B, SMUD electrification rebates, fast metro growth</td></tr>
            <tr><td>Northern San Joaquin &amp; Delta</td><td><a href="modesto-seo.html">Modesto</a>, Stockton, <a href="the-delta-seo.html">The Delta</a></td><td>Food processing, ag equipment, commuter trades, summer HVAC load</td></tr>
            <tr><td>Southern San Joaquin &amp; Tulare</td><td>Fresno, Visalia, Bakersfield</td><td>Industrial fleet service, solar/irrigation pumping, high-heat cooling</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cv-reg-h">
    <div class="wrap">
      <h2 id="cv-reg-h" class="rise"><span>Air district and agricultural licensing signals</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>San Joaquin Valley Air District programs</dt>
          <dd>Link directly to the ${out("https://ww2.valleyair.org/", "San Joaquin Valley Air Pollution Control District")}. Where you discuss an incentive, date the offer and direct readers to the program’s current eligibility rules.</dd>
        </div>
        <div>
          <dt>CDFA licensing &amp; commercial compliance</dt>
          <dd>B2B agricultural vendors gain buyer confidence when they link official ${out("https://www.cdfa.ca.gov/", "California Department of Food and Agriculture licensing and registration")} portals alongside county ag-commissioner contacts.</dd>
        </div>
      </dl>
      <blockquote class="lc-quote">
        <p><strong>Sample regional B2B header (made-up example):</strong> "Serving commercial cold-storage, dairy, and packing houses from Stockton through Modesto to Fresno along Highway 99. Request a fleet or facility site walk."</p>
        <cite>Made-up example showing clear regional B2B scope without fake local offices.</cite>
      </blockquote>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cv-prc-h">
    <div class="wrap">
      <h2 id="cv-prc-h" class="rise"><span>Regional SEO investment at MarcoSEO</span></h2>
      <p class="lead">Starter begins at $${low} a month (plus ${fee}), while Growth and Dominate scale up to $${high} a month with multi-city pages, AEO for ChatGPT answers, and 24/7 AI call and text booking.</p>
    </div>
  </section>
</main>
` + end() + foot("central-valley-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
