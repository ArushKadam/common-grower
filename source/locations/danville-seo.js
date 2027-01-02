// Danville SEO location page (danville-seo.html)
// Main searches: "danville ca seo", "town of danville local seo", "danville marketing agency".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const AREAS = {
  town: {
    head: "Inside Incorporated Town Limits",
    rule: "Businesses working inside Town limits apply for a Town of Danville business license.",
    seo: "Show real jobs or parking details from the places you serve, such as Hartz Avenue or Sycamore Valley Road."
  },
  county: {
    head: "Unincorporated Addresses With a Danville Name",
    rule: "Some Danville addresses, such as in Blackhawk, are outside Town limits and fall under Contra Costa County.",
    seo: "If your crew works in both, say so on the estimate page."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".dn-btn")];
  const h = document.getElementById("dn-h"), r = document.getElementById("dn-r"), s = document.getElementById("dn-s");
  if (!btns.length || !h) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    h.textContent = b.dataset.head;
    r.textContent = b.dataset.rule;
    s.textContent = b.dataset.seo;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/danville-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Danville CA SEO Services", serviceType: "Local SEO and AEO for Town of Danville businesses", url, areaServed: { "@type": "Place", name: "Danville, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const a0 = AREAS.town;
  return head(
    "Danville CA SEO & Local Marketing | MarcoSEO",
    "Danville SEO for contractors, Hartz Avenue shops and clinics: Town or County addresses, page checks and plan prices.",
    "Danville CA SEO built for the Town of Danville",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("danville-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Danville SEO built for the Town of Danville.</h1>
        <p>${out("https://danville.ca.gov/307/Business-License", "Danville warns that some addresses with its name are in unincorporated Contra Costa County")}. Ask for the street address before you describe which office handles a job. Give Hartz Avenue visitors a separate page with entrance and pickup details.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="alamo-seo.html">Compare Alamo SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="dn-chk-h">
        <div class="lc-panel__head">
          <h2 id="dn-chk-h">Danville Jurisdiction Checker</h2>
          <p>Avoid permit confusion on jobs straddling Town and County boundaries.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select Danville address type">
          <button type="button" class="lc-pill dn-btn" aria-pressed="true" data-head="${AREAS.town.head}" data-rule="${AREAS.town.rule}" data-seo="${AREAS.town.seo}">Inside Town Limits</button>
          <button type="button" class="lc-pill dn-btn" aria-pressed="false" data-head="${AREAS.county.head}" data-rule="${AREAS.county.rule}" data-seo="${AREAS.county.seo}">Outside Town Limits</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="dn-h">${a0.head}</h4>
          <p id="dn-r">${a0.rule}</p>
          <p id="dn-s">${a0.seo}</p>
        </div>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dn-facts-h">
    <div class="wrap">
      <h2 id="dn-facts-h" class="rise"><span>Local details to put on your pages</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>Town business licenses online</dt>
          <dd>On the Town portal you can ${out("https://bl.danville.ca.gov/", "apply for a business license online")}, renew it and pay a balance.</dd>
        </div>
        <div>
          <dt>When a job waits on a permit</dt>
          <dd>If a job depends on a town review, tell the customer when you will check the permit and when they can expect a callback.</dd>
        </div>
        <div>
          <dt>Hartz Avenue visitors</dt>
          <dd>For a Hartz Avenue shop, use a door photo and the nearest cross street. Tell a pickup customer where they can stop.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dn-tbl-h">
    <div class="wrap">
      <h2 id="dn-tbl-h" class="rise"><span>What a Danville customer may check first</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Business Type</th><th>What to show first</th><th>MarcoSEO Fix</th></tr></thead>
          <tbody>
            <tr><td>Home Remodeling &amp; Roofing</td><td>Active CSLB license, Town vs County permit experience, real project photos</td><td>Dedicated scope pages plus <a href="remodeling-seo.html">remodeling SEO structure</a></td></tr>
            <tr><td>Dental, Chiro &amp; Wellness</td><td>Review recency, insurance clarity, where to park</td><td>Steady Google review requests plus <a href="google-business-profile.html">profile tuning</a></td></tr>
            <tr><td>HVAC, Plumbing &amp; Electrical</td><td>A quick text back when the crew cannot answer</td><td><a href="missed-call-text-back.html">missed-call text-back</a> and clean service pages</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dn-faq-h">
    <div class="wrap">
      <h2 id="dn-faq-h" class="rise"><span>Danville SEO pricing and quick answers</span></h2>
      <ol class="lc-steps">
        <li><h3>What do MarcoSEO plans cost in Danville?</h3><p>Starter is $${low} a month (plus ${fee}), Growth adds AEO and 24/7 AI call coverage, and Dominate is $${high} a month plus setup and ad spend, with ad management and city exclusivity.</p></li>
        <li><h3>How quickly can a Danville Google profile improve?</h3><p>SEO often takes months. Fixes to your Google profile can show sooner, and busy trades usually take longer.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("danville-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
