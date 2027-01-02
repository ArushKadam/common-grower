// Danville SEO location page (danville-seo.html)
// Main searches: "danville ca seo", "town of danville local seo", "danville marketing agency".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const AREAS = {
  town: {
    head: "Inside Incorporated Town Limits",
    rule: "File directly through the Town of Danville Business License Portal before starting residential or storefront projects.",
    seo: "Highlight Town of Danville inspection familiarity, Hartz Avenue parking, or neighborhood work along Sycamore Valley Road."
  },
  county: {
    head: "Unincorporated Pockets Sharing a Danville Zip Code",
    rule: "Properties outside Town limits, such as parts of Diablo, Blackhawk, or Alamo borders, fall under Contra Costa County jurisdiction.",
    seo: "Clarify upfront on estimate pages that your crew handles both Town of Danville and Contra Costa County building counters."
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
    "Danville SEO tailored for Town of Danville contractors, Hartz Avenue retail, and medical practices: municipal license clarity, Iron Horse Trail reach, and pricing.",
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
          <button type="button" class="lc-pill dn-btn" aria-pressed="false" data-head="${AREAS.county.head}" data-rule="${AREAS.county.rule}" data-seo="${AREAS.county.seo}">County Zip Borders</button>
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
      <h2 id="dn-facts-h" class="rise"><span>Local operational facts that change what buyers ask</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>Online Town business licensing</dt>
          <dd>The Town portal lets vendors ${out("https://bl.danville.ca.gov/", "Submit a business license application online")}, renew annually, and clear balances without counter waits.</dd>
        </div>
        <div>
          <dt>Winter office closure windows</dt>
          <dd>If a job depends on a town review, tell the customer when you will check the permit and when they can expect a callback.</dd>
        </div>
        <div>
          <dt>Iron Horse Trail &amp; downtown visibility</dt>
          <dd>For a Hartz Avenue shop, use a door photo and the nearest cross street. Tell a pickup customer where they can stop.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dn-tbl-h">
    <div class="wrap">
      <h2 id="dn-tbl-h" class="rise"><span>How Danville searchers evaluate local businesses</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Business Type</th><th>What Danville Buyers Check First</th><th>MarcoSEO Fix</th></tr></thead>
          <tbody>
            <tr><td>Home Remodeling &amp; Roofing</td><td>Active CSLB license, Town vs County permit experience, real project photos</td><td>Dedicated scope pages plus <a href="remodeling-seo.html">remodeling SEO structure</a></td></tr>
            <tr><td>Dental, Chiro &amp; Wellness</td><td>Review recency, insurance clarity, convenient Hartz Ave parking</td><td>Steady Google review requests plus <a href="google-business-profile.html">profile tuning</a></td></tr>
            <tr><td>HVAC, Plumbing &amp; Electrical</td><td>Fast human text reply when crews are inside attics or crawlspaces</td><td>24/7 <a href="missed-call-text-back.html">missed-call text-back</a> and clean service pages</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="dn-faq-h">
    <div class="wrap">
      <h2 id="dn-faq-h" class="rise"><span>Danville SEO pricing and quick answers</span></h2>
      <ol class="lc-steps">
        <li><h3>What do MarcoSEO plans cost in Danville?</h3><p>Starter is $${low} a month (plus ${fee}), Growth adds AEO and 24/7 AI call coverage, and Dominate is $${high} a month with ads management and city exclusivity.</p></li>
        <li><h3>How quickly can a Danville Google profile improve?</h3><p>Primary category cleanup and verified review flows often show early movement, while competitive home-service pages typically settle over several months.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("danville-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
