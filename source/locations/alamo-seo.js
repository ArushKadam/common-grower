// Alamo SEO location page (alamo-seo.html)
// Main searches: "alamo ca seo", "alamo local seo", "contra costa marketing alamo".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const form = document.getElementById("al-form"), outBox = document.getElementById("al-out");
  if (!form || !outBox) return;
  const check = () => {
    const scope = form.scope.checked, county = form.county.checked, lat = form.lat.checked;
    const score = [scope, county, lat].filter(Boolean).length;
    const msgs = [];
    if (!scope) msgs.push("Add your minimum project scope and license number so estate inquiries fit your crew.");
    if (!county) msgs.push("Link Contra Costa County permitting rather than naming a nonexistent Alamo city hall.");
    if (!lat) msgs.push("Show customers how to locate the meter and what sections your crew can inspect.");
    outBox.innerHTML = `<h4>Readiness score: ${score} of 3 Alamo trust signals</h4>` + (msgs.length ? `<ul>${msgs.map((m) => `<li>${m}</li>`).join("")}</ul>` : "<p>Your Alamo service page covers county jurisdiction, estate minimums, and private utility boundaries clearly.</p>");
  };
  form.addEventListener("change", check);
  check();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/alamo-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Alamo CA SEO Services", serviceType: "Local SEO and estate-service positioning in Alamo, California", url, areaServed: { "@type": "Place", name: "Alamo, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Alamo CA SEO & Unincorporated Estate Marketing | MarcoSEO",
    "Alamo CA SEO built for unincorporated Contra Costa County properties: estate scope qualification, county permit accuracy, EBMUD lateral notes, and pricing.",
    "Alamo CA SEO for high-trust local trades",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("alamo-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Alamo SEO built for unincorporated estate properties.</h1>
        <p>${out("https://www.contracosta.ca.gov/10395/Alamo", "Contra Costa County lists the Alamo Municipal Advisory Council and its role in county services")}. Ask for the parcel address, driveway access and the work area before quoting. Point property owners to the county when the job calls for a permit.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="walnut-creek-seo.html">See Walnut Creek SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="al-grd-h">
        <div class="lc-panel__head">
          <h2 id="al-grd-h">Alamo Page Trust Grader</h2>
          <p>Check whether your current service page passes three local reality checks.</p>
        </div>
        <form class="lc-form" id="al-form">
          <label><input type="checkbox" name="scope" checked> States minimum project budget &amp; CSLB license</label>
          <label><input type="checkbox" name="county"> Names Contra Costa County (not an Alamo city hall)</label>
          <label><input type="checkbox" name="lat"> Explains where your crew can inspect a service line</label>
        </form>
        <div class="lc-out lc-out--next" id="al-out" aria-live="polite"></div>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="al-est-h">
    <div class="wrap">
      <h2 id="al-est-h" class="rise"><span>Estate expectations and community planning in Alamo</span></h2>
      <div class="lc-quote">
        <p>Example: A customer needs to repair a water line under a long driveway. Ask where the meter is, what crosses the driveway and how wide the access is before you price the job.</p>
      </div>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>County planning &amp; design review</h3>
          <p>For an Alamo property, show the customer where to check county review and say what your estimate includes while that review is pending.</p>
        </article>
        <article class="lc-card">
          <h3>Private lateral &amp; ranch-lot plumbing</h3>
          <p>Before quoting a trenchless job, ask the owner to locate the meter and mark suspected tree roots. Explain which part of the service line you can inspect.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="al-det-h">
    <div class="wrap">
      <h2 id="al-det-h" class="rise"><span>Alamo visibility details and plan costs</span></h2>
      <div class="lc-details">
        <details open>
          <summary>Should an Alamo contractor run a standalone site just for Alamo?</summary>
          <p>Usually no. Keep one strong brand domain covering <a href="san-ramon-seo.html">San Ramon</a>, <a href="danville-seo.html">Danville</a>, and Alamo with distinct local proof rather than splitting authority across tiny microsites.</p>
        </details>
        <details>
          <summary>What do MarcoSEO plans cost for Alamo businesses?</summary>
          <p>Plans run from $${low} a month (plus ${fee}) on Starter up to $${high} a month on Dominate with ad management and city exclusivity. See all features in <a href="local-seo.html">Local SEO</a>.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("alamo-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
