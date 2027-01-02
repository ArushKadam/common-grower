// Lafayette SEO location page (lafayette-seo.html)
// Main searches: "lafayette ca seo", "lamorinda local seo", "lafayette marketing agency".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("lf-chk"), outBox = document.getElementById("lf-out");
  if (!f || !outBox) return;
  const update = () => {
    const storefront = f.visit.value === "storefront";
    const heading = storefront ? "Show the turn off Mt. Diablo Boulevard" : "Ask where the truck can turn around";
    const copy = storefront
      ? "Example: We are near Lafayette Plaza. Check the door photo before you turn in."
      : "Example: Send a driveway photo so we can check access before we bring a drain camera.";
    const detail = f.proof.checked
      ? (storefront ? "Place your entrance photo next to the directions." : "Place your job photo next to the question about site access.")
      : (storefront ? "Take a photo from the direction a new customer will walk." : "Photograph the access at the next job, with the owner’s permission.");
    outBox.replaceChildren();
    for (const [tag, text] of [["h4", heading], ["p", copy], ["p", detail]]) {
      const node = document.createElement(tag);
      node.textContent = text;
      outBox.append(node);
    }
  };
  f.addEventListener("change", update);
  update();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/lafayette-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Lafayette CA SEO Services", serviceType: "Local SEO and AEO for Lafayette businesses", url, areaServed: { "@type": "City", name: "Lafayette" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Lafayette CA SEO & Lamorinda Local Marketing | MarcoSEO",
    "Lafayette CA SEO built for Mt. Diablo Boulevard storefronts and hillside home trades: Lamorinda corridor strategy, EBMUD utility notes, and pricing.",
    "Lafayette CA SEO for hillside homes and downtown businesses",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("lafayette-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>Lafayette SEO for Mt. Diablo Boulevard and hillside trades.</h1>
        <p>${out("https://www.lovelafayette.org/Home/Components/News/News/10970/18", "Lafayette places its downtown plaza at Mt. Diablo Boulevard and Moraga Road")}. Show the door and parking turn on a storefront page. On a hillside estimate page, ask about truck access and show a real drainage or retaining-wall detail.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="orinda-seo.html">See Orinda SEO</a>
        </div>
      </div>
      <div class="lc-panel" style="margin-top:1.8rem">
        <div class="lc-panel__head">
          <h2>Write a Lafayette directions or access note</h2>
          <p>Choose the visit and see what a useful first sentence would say.</p>
        </div>
        <form class="lc-form" id="lf-chk">
          <div><label for="lf-visit">What is the visitor trying to do?</label>
            <select id="lf-visit" name="visit"><option value="storefront">Find a downtown storefront</option><option value="hillside">Book a hillside estimate</option></select></div>
          <label><input type="checkbox" name="proof"> I have a relevant photo</label>
        </form>
        <div class="lc-out lc-out--next" id="lf-out" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lf-map-h">
    <div class="wrap">
      <h2 id="lf-map-h" class="rise"><span>Mapping Lafayette storefronts versus hillside dispatch</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 175" role="img" aria-label="Diagram comparing Lafayette Mt. Diablo Boulevard retail strip with Happy Valley and Burton Valley residential hills">
          <rect x="20" y="22" width="330" height="130" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="42" y="56" font-size="16" font-weight="600" fill="#1B1E22">Mt. Diablo Blvd &amp; BART</text>
          <text x="42" y="82" font-size="13" fill="#51575E">Civic Offices at 3675 Mt. Diablo Blvd</text>
          <text x="42" y="104" font-size="13" fill="#51575E">Dining, dental, fitness &amp; retail parking</text>
          <rect x="42" y="118" width="145" height="22" rx="11" fill="#FF9254"/>
          <text x="54" y="133" font-size="11" font-weight="600" fill="#1B1E22">Map Pack &amp; Reviews</text>
          <rect x="410" y="22" width="330" height="130" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="432" y="56" font-size="16" font-weight="600" fill="#1B1E22">Happy Valley &amp; Burton Valley</text>
          <text x="432" y="82" font-size="13" fill="#51575E">Steep driveways &amp; EBMUD pressure zones</text>
          <text x="432" y="104" font-size="13" fill="#51575E">Panel upgrades, roofs &amp; retaining walls</text>
          <rect x="432" y="118" width="155" height="22" rx="11" fill="#1B1E22"/>
          <text x="444" y="133" font-size="11" font-weight="600" fill="#FFFFFF">Scope &amp; Photo Proof</text>
        </svg>
        <figcaption>Show a downtown customer the turn off Mt. Diablo Boulevard. Ask a hillside customer where the truck can turn around.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lf-tbl-h">
    <div class="wrap">
      <h2 id="lf-tbl-h" class="rise"><span>Utility and property context in Lafayette</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Local Factor</th><th>What It Changes for Customers</th><th>Page Move</th></tr></thead>
          <tbody>
            <tr><td>${out("https://www.ebmud.com/about-us", "EBMUD manages a vast water and wastewater system through capital improvement projects")}</td><td>Hillside homes frequently require pressure-reducing valve checks and drought-wise irrigation repairs.</td><td>Add EBMUD shutoff and water-pressure tips to <a href="plumber-seo.html">plumbing</a> and <a href="landscaping-seo.html">landscaping</a> pages.</td></tr>
            <tr><td>1950s to 1970s housing stock</td><td>Many houses need 200-amp electrical upgrades, drainage French drains, and seismic foundation bolts.</td><td>Show real mid-century job photos with clear scope checklists.</td></tr>
          </tbody>
        </table>
      </div>
      <blockquote class="lc-quote">
        <p><strong>Sample Lafayette GBP post (made-up example):</strong> "Working along Reliez Valley Road or St. Mary's Road? Upload a quick photo of your electrical panel or main shutoff valve when requesting an estimate so we bring the right parts on visit one."</p>
        <cite>Made-up example showing how street-level practical help replaces empty adjectives.</cite>
      </blockquote>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lf-prc-h">
    <div class="wrap">
      <h2 id="lf-prc-h" class="rise"><span>Lafayette SEO plans and answers</span></h2>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>Transparent pricing</h3>
          <p>Start at ${low} per month with ${fee}. At ${high} per month, Dominate adds city exclusivity. See <a href="index.html#pricing">the plan details</a> for scope and setup.</p>
        </article>
        <article class="lc-card">
          <h3>Neighboring Lamorinda coverage</h3>
          <p>Pair Lafayette cleanly with <a href="moraga-seo.html">Moraga SEO</a> and <a href="walnut-creek-seo.html">Walnut Creek SEO</a> using genuinely different local facts on every page.</p>
        </article>
      </div>
    </div>
  </section>
</main>
` + end() + foot("lafayette-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
