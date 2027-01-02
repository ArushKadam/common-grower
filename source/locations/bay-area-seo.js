// Bay Area SEO location page (bay-area-seo.html)
// Main searches: "bay area seo", "san francisco bay area local seo", "bay area seo agency".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("ba-form"), res = document.getElementById("ba-res");
  if (!f || !res) return;
  const run = () => {
    const cities = Math.max(1, Math.min(101, Number(f.cities.value) || 12));
    const unique = f.unique.value === "yes";
    if (cities > 15 && !unique) {
      res.innerHTML = `<h4>High doorway-page risk (${cities} near-identical pages)</h4><p>Publishing ${cities} cloned Bay Area city pages breaks Google spam rules. Anchor on your home county first, build 1 regional Bay Area hub, and keep only cities with unique permits or proof.</p>`;
    } else if (unique) {
      res.innerHTML = `<h4>Selective county &amp; anchor strategy (${Math.min(cities, 8)} core pages)</h4><p>Tie each Bay Area hub to real county agencies, bridge corridors, and project photos while letting regional pages handle broader commercial searches.</p>`;
    } else {
      res.innerHTML = `<h4>Start with 1 county hub + ${Math.min(cities, 4)} core service cities</h4><p>Win local Maps visibility in your closest driving corridor before spending budget across all nine counties.</p>`;
    }
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/bay-area-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Bay Area SEO Services", serviceType: "Regional local SEO and AEO across the nine-county San Francisco Bay Area", url, areaServed: { "@type": "Place", name: "San Francisco Bay Area" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Bay Area SEO & Nine-County Local Marketing | MarcoSEO",
    "Bay Area SEO across nine counties and 101 cities: anti-doorway architecture, BAAQMD Clean HEET heat-pump search intent, bridge boundaries, and pricing.",
    "Bay Area SEO built for nine counties without doorway clutter",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("bay-area-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>Bay Area SEO built for nine counties without doorway clutter.</h1>
        <p>${out("https://mtc.ca.gov/advocacy", "The Metropolitan Transportation Commission serves nine Bay Area counties and 101 cities")}. If your crew starts in the East Bay, measure bridge crossings and return trips before adding Peninsula coverage. Build pages around the routes you can staff.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="locations.html">Browse all 25 areas</a>
        </div>
      </div>
      <div class="lc-panel" style="margin-top:1.8rem">
        <div class="lc-panel__head">
          <h2>101-City Cannibalization Checker</h2>
          <p>Verify whether your planned Bay Area city pages help rankings or trigger doorway overlap.</p>
        </div>
        <form class="lc-form" id="ba-form">
          <div class="lc-form__row">
            <div><label for="ba-c">Bay Area cities planned</label><input id="ba-c" name="cities" type="number" min="1" max="101" value="25"></div>
            <div><label for="ba-u">Unique local proof &amp; permits on each?</label><select id="ba-u" name="unique"><option value="no">Mostly shared copy</option><option value="yes">Verified per city</option></select></div>
          </div>
          <div class="lc-out lc-out--next" id="ba-res" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ba-tbl-h">
    <div class="wrap">
      <h2 id="ba-tbl-h" class="rise"><span>Splitting the nine counties into real subregions</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Bay Area Subregion</th><th>Primary Corridors</th><th>Dedicated MarcoSEO Guide</th></tr></thead>
          <tbody>
            <tr><td>East Bay &amp; Tri-Valley</td><td>I-880, I-680, I-580, SR-24, Highway 4</td><td><a href="east-bay-and-delta-seo.html">East Bay and Delta SEO</a> &amp; <a href="san-ramon-seo.html">San Ramon SEO</a></td></tr>
            <tr><td>Silicon Valley &amp; South Bay</td><td>US-101, I-280, SR-85, SR-87</td><td><a href="silicon-valley-seo.html">Silicon Valley SEO</a></td></tr>
            <tr><td>Peninsula &amp; Bayside</td><td>US-101, I-280, Highway 1, Caltrain</td><td><a href="peninsula-and-south-bay-seo.html">Peninsula and South Bay SEO</a></td></tr>
            <tr><td>North Bay &amp; Solano</td><td>US-101, I-80, SMART Rail, four toll bridges</td><td><a href="north-bay-and-solano-seo.html">North Bay and Solano SEO</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ba-det-h">
    <div class="wrap">
      <h2 id="ba-det-h" class="rise"><span>Regional agencies and real buyer incentives</span></h2>
      <div class="lc-details">
        <details open>
          <summary>How do regional air-district rules create Bay Area contractor demand?</summary>
          <p>If your customer asks about replacing a wood-burning heater, link to the ${out("https://www.baaqmd.gov/", "Bay Area Air District")} for current program details. State your install scope and the steps the customer should check.</p>
        </details>
        <details>
          <summary>Why do bridge crossings and regional agencies shape B2B pages?</summary>
          <p>State the counties and bridge routes your commercial crews cover. Tell a buyer whether your quoted hours include toll crossings.</p>
        </details>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ba-fit-h">
    <div class="wrap">
      <h2 id="ba-fit-h" class="rise"><span>Bay Area SEO plans and honest fit</span></h2>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>Plans from $${low} to $${high}/mo</h3>
          <p>Starter ($${low} plus ${fee}) strengthens your core county footprint and five main services. Growth and Dominate add AEO for ChatGPT, 24/7 AI reception, and selective city pages.</p>
        </article>
        <article class="lc-card">
          <h3>Zero fake offices</h3>
          <p>Never rent virtual mailboxes across multiple Bay Area counties to game Maps. Build honest proximity around your real yard or storefront.</p>
        </article>
      </div>
    </div>
  </section>
</main>
` + end() + foot("bay-area-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
