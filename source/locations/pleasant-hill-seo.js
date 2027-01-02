// Pleasant Hill SEO location page (pleasant-hill-seo.html)
// Main searches: "pleasant hill ca seo", "pleasant hill local seo", "marketing pleasant hill".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("ph-form"), outBox = document.getElementById("ph-out");
  if (!f || !outBox) return;
  const calc = () => {
    const stops = Math.max(2, Math.min(25, Number(f.stops.value) || 6));
    const now = Math.max(1, Math.min(120, Number(f.now.value) || 1));
    const near = Math.max(1, Math.min(120, Number(f.near.value) || 1));
    const savedMin = stops * Math.max(0, now - near);
    outBox.innerHTML = `<h4>${savedMin} minutes of driving saved a day</h4><p>That is ${stops} stops times the difference between your two drive times, per truck. It uses your numbers, not local traffic data.</p>`;
  };
  f.addEventListener("input", calc);
  f.addEventListener("submit", (e) => e.preventDefault());
  calc();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/pleasant-hill-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Pleasant Hill CA SEO Services", serviceType: "Local SEO and AEO in Pleasant Hill, California", url, areaServed: { "@type": "City", name: "Pleasant Hill" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Pleasant Hill CA SEO & Contra Costa Corridor Marketing | MarcoSEO",
    "Pleasant Hill CA SEO for mobile crews and Contra Costa Boulevard shops, with a route time check and plan prices.",
    "Pleasant Hill CA SEO for mobile crews and shops",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("pleasant-hill-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Pleasant Hill SEO for tight routes and Contra Costa Boulevard shops.</h1>
        <p>${out("https://www.phillca.gov/1576/Downtown-Tree-Replacement-Project", "Pleasant Hill’s downtown includes Crescent Drive and Crescent Plaza")}. A Crescent Drive appointment page should show the correct entrance. A mobile crew should let customers book only the route windows it can keep.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="concord-seo.html">Compare Concord SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="ph-rt-h">
        <div class="lc-panel__head">
          <h2 id="ph-rt-h">Route time check</h2>
          <p>See what keeping stops close together could save. The starting numbers are made up.</p>
        </div>
        <form class="lc-form" id="ph-form">
          <div class="lc-form__row">
            <div><label for="ph-stops">Daily stops per truck</label><input id="ph-stops" name="stops" type="number" min="2" max="25" value="7"></div>
            <div><label for="ph-now">Drive between stops now (min)</label><input id="ph-now" name="now" type="number" min="1" max="120" value="20"></div>
            <div><label for="ph-near">If stops were close together (min)</label><input id="ph-near" name="near" type="number" min="1" max="120" value="12"></div>
          </div>
          <div class="lc-out lc-out--next" id="ph-out" aria-live="polite"></div>
        </form>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ph-map-h">
    <div class="wrap">
      <h2 id="ph-map-h" class="rise"><span>Three areas to think about</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 185" role="img" aria-label="Schematic of Pleasant Hill showing DVC Golf Club Road north, Contra Costa Boulevard spine, and Monument Boulevard / BART corridor south">
          <rect x="0" y="0" width="760" height="185" fill="#F0F2F3"/>
          <line x1="80" y1="92" x2="680" y2="92" stroke="#1B1E22" stroke-width="5"/>
          <circle cx="140" cy="92" r="14" fill="#FF9254" stroke="#1B1E22" stroke-width="2.5"/>
          <circle cx="380" cy="92" r="14" fill="#FAFBFB" stroke="#1B1E22" stroke-width="2.5"/>
          <circle cx="620" cy="92" r="14" fill="#FF9254" stroke="#1B1E22" stroke-width="2.5"/>
          <text x="58" y="54" font-size="14" font-weight="600" fill="#1B1E22">DVC &amp; Golf Club Rd</text>
          <text x="58" y="138" font-size="12" fill="#51575E">Student &amp; family clinics, food, auto</text>
          <text x="295" y="54" font-size="14" font-weight="600" fill="#1B1E22">Gregory Gardens &amp; Downtown</text>
          <text x="295" y="138" font-size="12" fill="#51575E">Ranch home remodels, HVAC, pest routes</text>
          <text x="530" y="54" font-size="14" font-weight="600" fill="#1B1E22">Monument Blvd &amp; BART Edge</text>
          <text x="530" y="138" font-size="12" fill="#51575E">Commuters and quick drop-offs</text>
        </svg>
        <figcaption>A simple sketch, not a map. Pick the areas where your customers really are.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ph-dl-h">
    <div class="wrap">
      <h2 id="ph-dl-h" class="rise"><span>Directions that help a visitor</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>Family appointments</dt>
          <dd>For a family appointment near Crescent Drive, show the hours when a parent can bring more than one child and name the lot you use.</dd>
        </div>
        <div>
          <dt>Coming by BART</dt>
          <dd>Link to ${out("https://www.bart.gov/stations/phil", "Pleasant Hill/Contra Costa Centre BART")} when it helps with directions. The station is on Treat Boulevard, with a Walnut Creek address. Have someone walk the trip from station to door before you publish travel time.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ph-faq-h">
    <div class="wrap">
      <h2 id="ph-faq-h" class="rise"><span>Pleasant Hill SEO plans and answers</span></h2>
      <div class="lc-details">
        <details open>
          <summary>How much does MarcoSEO cost for a Pleasant Hill business?</summary>
          <p>Starter carries a $${low} monthly rate (plus ${fee}) covering Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back. Higher plans add AI search work and a 24/7 AI receptionist, up to $${high} a month plus setup and ad spend.</p>
        </details>
        <details>
          <summary>Should a Pleasant Hill business add Walnut Creek or Martinez pages?</summary>
          <p>Start by saying how far you drive on your service pages. Add a city page only where you work and the advice differs. See <a href="local-seo.html">Local SEO</a> and <a href="walnut-creek-seo.html">Walnut Creek SEO</a>.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("pleasant-hill-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
