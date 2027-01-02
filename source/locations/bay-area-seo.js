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
      res.innerHTML = `<h4>High doorway-page risk (${cities} pages with mostly shared copy)</h4><p>City pages that are nearly the same can break Google spam rules. Start with your home county, build one Bay Area page, and add a city only when you have different advice or real job proof for it.</p>`;
    } else if (unique) {
      res.innerHTML = `<h4>Start with up to ${Math.min(cities, 8)} distinct city pages</h4><p>Give each one its own permit or utility details and job photos. Let one Bay Area page cover the rest.</p>`;
    } else {
      res.innerHTML = `<h4>Start with one county page and up to ${Math.min(cities, 4)} city pages</h4><p>Build reviews and job photos in the towns closest to you before you add more counties.</p>`;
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
    "Bay Area SEO across nine counties and 101 cities: anti-doorway architecture, the air district heat-pump grant, bridge crossings and plan prices.",
    "Bay Area SEO for the counties your crew can cover",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("bay-area-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>Bay Area SEO for the counties your crew can cover.</h1>
        <p>${out("https://mtc.ca.gov/advocacy", "The Metropolitan Transportation Commission serves nine Bay Area counties and 101 cities")}. If your crew starts in the East Bay, measure bridge crossings and return trips before adding Peninsula coverage. Build pages around the routes you can staff.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="locations.html">Browse all 25 areas</a>
        </div>
      </div>
      <div class="lc-panel" style="margin-top:1.8rem">
        <div class="lc-panel__head">
          <h2>City page checker</h2>
          <p>See whether your planned Bay Area city pages are likely to repeat each other.</p>
        </div>
        <form class="lc-form" id="ba-form">
          <div class="lc-form__row">
            <div><label for="ba-c">Bay Area cities planned</label><input id="ba-c" name="cities" type="number" min="1" max="101" value="25"></div>
            <div><label for="ba-u">Different advice and job proof on each?</label><select id="ba-u" name="unique"><option value="no">Mostly shared copy</option><option value="yes">Yes, different for each city</option></select></div>
          </div>
          <div class="lc-out lc-out--next" id="ba-res" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ba-tbl-h">
    <div class="wrap">
      <h2 id="ba-tbl-h" class="rise"><span>Splitting the Bay Area into smaller areas</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Area</th><th>Main routes</th><th>Our guide</th></tr></thead>
          <tbody>
            <tr><td>East Bay &amp; Tri-Valley</td><td>I-880, I-680, I-580, SR-24, Highway 4</td><td><a href="east-bay-and-delta-seo.html">East Bay and Delta SEO</a> &amp; <a href="san-ramon-seo.html">San Ramon SEO</a></td></tr>
            <tr><td>Silicon Valley &amp; South Bay</td><td>US-101, I-280, SR-85, SR-87</td><td><a href="silicon-valley-seo.html">Silicon Valley SEO</a></td></tr>
            <tr><td>Peninsula &amp; Bayside</td><td>US-101, I-280, Highway 1, Caltrain</td><td><a href="peninsula-and-south-bay-seo.html">Peninsula and South Bay SEO</a></td></tr>
            <tr><td>North Bay &amp; Solano</td><td>US-101, I-80, toll bridges</td><td><a href="north-bay-and-solano-seo.html">North Bay and Solano SEO</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ba-det-h">
    <div class="wrap">
      <h2 id="ba-det-h" class="rise"><span>Air district grants and bridge crossings</span></h2>
      <div class="lc-details">
        <details open>
          <summary>Is there a Bay Area grant for replacing a wood stove with a heat pump?</summary>
          <p>Yes. The Bay Area Air District's ${out("https://www.baaqmd.gov/funding-and-incentives/residents/clean-heet-program", "Clean HEET program")} offers grants to homeowners who replace a wood-burning stove or fireplace with an electric heat pump. The deadline is March 10, 2027, and later applications are waitlisted if funds run out. Work already done is not paid back, so tell customers to apply first.</p>
        </details>
        <details>
          <summary>How should a commercial page handle bridge crossings?</summary>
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
          <p>Starter ($${low} plus ${fee}) covers your Google and Yelp profiles and five service pages. Growth and Dominate add AEO (help getting named by tools like ChatGPT), a 24/7 AI receptionist, and pages for your cities and services.</p>
        </article>
        <article class="lc-card">
          <h3>No fake offices</h3>
          <p>Do not rent mailboxes in other counties to show up on Maps. Use your real yard or storefront.</p>
        </article>
      </div>
    </div>
  </section>
</main>
` + end() + foot("bay-area-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
