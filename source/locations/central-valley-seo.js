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
      ? `<h4>Your home city page, then up to ${Math.min(hubs, 3)} area pages</h4><p>One yard is unlikely to show up across the whole Valley. Start with your real base city, then add only areas your crew visits often.</p>`
      : `<h4>One page for each staffed area (${hubs} selected)</h4><p>Give each page its own local rules, any rebate that applies there, and photos of jobs done there.</p>`;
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
    "Central Valley SEO | MarcoSEO",
    "Central Valley SEO along I-5 and Highway 99: which city pages to build, Valley Air incentives and farm business buyers.",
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
          <h2 id="cv-gate-h">How many area pages?</h2>
          <p>See how many Central Valley pages fit the way you work.</p>
        </div>
        <form class="lc-form" id="cv-form">
          <div class="lc-form__row">
            <div><label for="cv-hubs">City areas you serve now</label><input id="cv-hubs" name="hubs" type="number" min="1" max="8" value="3"></div>
            <div><label for="cv-mode">Office / fleet setup</label><select id="cv-mode" name="mode"><option value="single">One central yard</option><option value="multi">Multiple staffed branches</option></select></div>
          </div>
          <div class="lc-out lc-out--next" id="cv-out" aria-live="polite"></div>
        </form>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cv-tbl-h">
    <div class="wrap">
      <h2 id="cv-tbl-h" class="rise"><span>Three parts of the Valley</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Part of the Valley</th><th>Main cities</th><th>What your page might cover</th></tr></thead>
          <tbody>
            <tr><td>Northern / Sacramento Valley</td><td><a href="sacramento-area-seo.html">Sacramento area</a>, Roseville, Yuba City</td><td>Your buyer's utility before any rebate, and whether you take commercial work</td></tr>
            <tr><td>Northern San Joaquin &amp; Delta</td><td><a href="modesto-seo.html">Modesto</a>, Stockton, <a href="the-delta-seo.html">The Delta</a></td><td>Farm and food plant work, and summer cooling calls</td></tr>
            <tr><td>Southern San Joaquin &amp; Tulare</td><td>Fresno, Visalia, Bakersfield</td><td>Fleet service, irrigation pumps and cooling repairs</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cv-reg-h">
    <div class="wrap">
      <h2 id="cv-reg-h" class="rise"><span>Air district incentives and state licensing</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>San Joaquin Valley Air District programs</dt>
          <dd>Link directly to the ${out("https://ww2.valleyair.org/", "San Joaquin Valley Air Pollution Control District")}. Where you discuss an incentive, date the offer and direct readers to the program’s current eligibility rules.</dd>
        </div>
        <div>
          <dt>State agriculture licenses</dt>
          <dd>If your farm service needs a state license, name it and link ${out("https://www.cdfa.ca.gov/licensing/", "California Department of Food and Agriculture licensing")} so a buyer can check.</dd>
        </div>
      </dl>
      <blockquote class="lc-quote">
        <p><strong>Sample regional B2B header (made-up example):</strong> "Serving commercial cold-storage, dairy, and packing houses from Stockton through Modesto to Fresno along Highway 99. Request a fleet or facility site walk."</p>
        <cite>Made-up example. List only the towns and work you really cover.</cite>
      </blockquote>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cv-prc-h">
    <div class="wrap">
      <h2 id="cv-prc-h" class="rise"><span>Central Valley SEO plans</span></h2>
      <p class="lead">Starter begins at $${low} a month (plus ${fee}), and Dominate is $${high} a month plus setup and ad spend. Growth and Dominate add city pages, AEO (help getting named by tools like ChatGPT) and a 24/7 AI receptionist for calls and texts.</p>
    </div>
  </section>
</main>
` + end() + foot("central-valley-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
