// The Delta SEO location page (the-delta-seo.html)
// Main searches: "california delta seo", "sacramento san joaquin delta marketing", "delta local seo".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRACKS = {
  marine: {
    name: "Marinas, Docks & Marine Services",
    counties: "Contra Costa, Solano, Sacramento, San Joaquin, and Yolo riverfronts",
    move: "Name the marinas you visit and how you reach them, not just ZIP codes."
  },
  ag: {
    name: "Levee, Pump & Rural Utility Trades",
    counties: "Delta islands and farm land",
    move: "List the pump types you service, your equipment size limits and your license."
  },
  res: {
    name: "Delta Town & Island Homes",
    counties: "Isleton, Walnut Grove, Clarksburg, Bethel Island, and Discovery Bay",
    move: "Publish clear weekday dispatch routes and bridge/ferry travel notices before quoting small repairs."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".dl-btn")];
  const n = document.getElementById("dl-n"), c = document.getElementById("dl-c"), m = document.getElementById("dl-m");
  if (!btns.length || !n) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    n.textContent = b.dataset.name;
    c.textContent = "Coverage scope: " + b.dataset.counties;
    m.textContent = b.dataset.move;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/the-delta-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "The Delta SEO Services", serviceType: "Regional local SEO across the Sacramento-San Joaquin River Delta", url, areaServed: { "@type": "Place", name: "Sacramento-San Joaquin River Delta" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const t0 = TRACKS.marine;
  return head(
    "The Delta SEO | MarcoSEO",
    "SEO for businesses serving the Sacramento-San Joaquin River Delta: marina calls, farm repairs, river crossings and plan prices.",
    "The Delta SEO for marina calls, farm repairs and river crossings",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("the-delta-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>The Delta SEO across five counties and river crossings.</h1>
        <p>${out("https://www.nps.gov/places/sacramento-san-joaquin-delta-national-heritage-area.htm", "The Delta heritage area covers parts of five counties")}. Ask for a bridge approach and a gate contact on rural repair quotes. Give marine customers a separate way to enter the marina and slip.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="east-bay-and-delta-seo.html">East Bay &amp; Delta hub</a>
        </div>
      </div>
      <div class="lc-panel" style="margin-top:1.8rem">
        <div class="lc-panel__head">
          <h2>Delta coverage by type of work</h2>
          <p>Pick your type of work to see what your page should cover.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select Delta specialty">
          <button type="button" class="lc-pill dl-btn" aria-pressed="true" data-name="${TRACKS.marine.name}" data-counties="${TRACKS.marine.counties}" data-move="${TRACKS.marine.move}">Marine &amp; Docks</button>
          <button type="button" class="lc-pill dl-btn" aria-pressed="false" data-name="${TRACKS.ag.name}" data-counties="${TRACKS.ag.counties}" data-move="${TRACKS.ag.move}">Levee &amp; Ag Pumps</button>
          <button type="button" class="lc-pill dl-btn" aria-pressed="false" data-name="${TRACKS.res.name}" data-counties="${TRACKS.res.counties}" data-move="${TRACKS.res.move}">Island &amp; Town Homes</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="dl-n">${t0.name}</h4>
          <p id="dl-c">Coverage scope: ${t0.counties}</p>
          <p id="dl-m">${t0.move}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dl-svg-h">
    <div class="wrap">
      <h2 id="dl-svg-h" class="rise"><span>Group pages by route, not by island</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 185" role="img" aria-label="Schematic of Delta service corridors linking the Western Delta near Antioch, Central River Highway 160, and the eastern Delta near Stockton">
          <rect x="0" y="0" width="760" height="185" fill="#F0F2F3"/>
          <path d="M40 120 Q220 55 380 105 T720 80" fill="none" stroke="#1B1E22" stroke-width="5"/>
          <rect x="30" y="25" width="210" height="72" rx="10" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="46" y="54" font-size="14" font-weight="600" fill="#1B1E22">Western Delta</text>
          <text x="46" y="76" font-size="12" fill="#51575E">Bethel Island, Brentwood &amp; Antioch</text>
          <rect x="275" y="25" width="210" height="72" rx="10" fill="#FF9254"/>
          <text x="291" y="54" font-size="14" font-weight="600" fill="#1B1E22">Central River &amp; Hwy 160</text>
          <text x="291" y="76" font-size="12" fill="#1B1E22">Rio Vista, Isleton &amp; Walnut Grove</text>
          <rect x="520" y="25" width="210" height="72" rx="10" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="536" y="54" font-size="14" font-weight="600" fill="#1B1E22">Eastern Delta &amp; Hwy 4/12</text>
          <text x="536" y="76" font-size="12" fill="#51575E">Stockton edge &amp; San Joaquin routes</text>
        </svg>
        <figcaption>A simple sketch, not a map: three route groups instead of a thin page for each island.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dl-tbl-h">
    <div class="wrap">
      <h2 id="dl-tbl-h" class="rise"><span>Road and water sources to check</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Agency / Corridor</th><th>Operational Impact</th><th>What Your Page Should Say</th></tr></thead>
          <tbody>
            <tr><td>${out("https://dot.ca.gov/caltrans-near-me/district-10", "Caltrans District 10 maintenance and construction operations")}</td><td>Road work in San Joaquin County can change drive times. Other Delta counties are in other Caltrans districts.</td><td>Explain scheduled dispatch days by highway route (SR-12, SR-160, SR-4).</td></tr>
            <tr><td>${out("https://www.eccid.org/", "East Contra Costa Irrigation District")}</td><td>An irrigation district based in Brentwood. Check whether a farm job is inside it.</td><td>Keep farm pump pages separate from home plumbing pages.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>Connected Delta pages</h3>
          <p>For town detail, see <a href="rio-vista-seo.html">Rio Vista SEO</a> and <a href="brentwood-seo.html">Brentwood SEO</a>.</p>
        </article>
        <article class="lc-card">
          <h3>MarcoSEO plans</h3>
          <p>Monthly plans run from $${low} (plus ${fee}) to $${high} on Dominate, plus setup and ad spend. Growth and Dominate add AEO and a 24/7 AI receptionist. Dominate adds city exclusivity.</p>
        </article>
      </div>
    </div>
  </section>
</main>
` + end() + foot("the-delta-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
