// Walnut Creek SEO location page (walnut-creek-seo.html)
// Main searches: "walnut creek seo", "walnut creek local seo", "seo agency walnut creek".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const QUADS = {
  dt: {
    label: "Downtown & Broadway Plaza",
    who: "Retail shops, med spas, law offices, and restaurants near BART and civic garages.",
    move: "Publish exact garage validation notes, walking minutes from Walnut Creek BART, and updated weekend hours."
  },
  ross: {
    label: "Rossmoor & Tice Valley",
    who: "Senior care, physical therapy, plumbing, electrical, and clean-out trades serving older residences.",
    move: "Use larger legible text, calm upfront pricing notes, and clear visitor entry gate instructions."
  },
  shade: {
    label: "Shadelands Business Park",
    who: "Medical specialists, dental groups, IT MSPs, and commercial facility contractors along Ygnacio Valley Road.",
    move: "Separate patient parking and B2B facility SLA pages from general homeowner residential pages."
  },
  hwy: {
    label: "I-680 / SR-24 Dispatch",
    who: "HVAC, roofing, towing, and mobile repair crews serving Walnut Creek and bordering towns.",
    move: "Name exact dispatch bounds across Clayton, Lafayette, Alamo, Pleasant Hill, and Concord without cloning pages."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".wc-qbtn")];
  const w = document.getElementById("wc-who"), m = document.getElementById("wc-move");
  if (!btns.length || !w) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    w.textContent = b.dataset.who;
    m.textContent = b.dataset.move;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/walnut-creek-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Walnut Creek SEO Services", serviceType: "Local SEO and AEO for Walnut Creek businesses", url, areaServed: { "@type": "City", name: "Walnut Creek" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const q0 = QUADS.dt;
  return head(
    "Walnut Creek SEO & Local Search Strategy | MarcoSEO",
    "Walnut Creek SEO for I-680 and SR-24 corridors: Downtown, Rossmoor, Shadelands, BART transit proof, and transparent monthly plans.",
    "Walnut Creek SEO built for the I-680 and SR-24 hub",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("walnut-creek-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="wc-quad-h">
        <div class="lc-panel__head">
          <h2 id="wc-quad-h">Walnut Creek District Picker</h2>
          <p>Select your submarket to see what changes on your service pages.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select Walnut Creek district">
          ${Object.entries(QUADS).map(([k, v], i) => `<button type="button" class="lc-pill wc-qbtn" aria-pressed="${i === 0}" data-who="${v.who}" data-move="${v.move}">${v.label}</button>`).join("")}
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <p id="wc-who">${q0.who}</p>
          <p id="wc-move">${q0.move}</p>
        </div>
      </aside>
      <div class="lc-hero__copy">
        <h1>Walnut Creek SEO for the I-680 and SR-24 hub.</h1>
        <p>${out("https://www.walnutcreekca.gov/community/what-s-happening/parking-downtown", "Walnut Creek lists Broadway, Lesher and South Locust public garages")}. A downtown clinic can put its nearest garage and an accessible entrance on the appointment page. Save the Rossmoor gate instructions for work that needs them.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="concord-seo.html">Compare Concord SEO</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wc-cor-h">
    <div class="wrap">
      <h2 id="wc-cor-h" class="rise"><span>Borders, transit, and civic programs around Walnut Creek</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>Five bordering communities</dt>
          <dd>For an office serving both Lafayette and Pleasant Hill, write one strong downtown directions page. Include the suite, a garage and the path from parking to reception.</dd>
        </div>
        <div>
          <dt>BART station access</dt>
          <dd>If customers come through ${out("https://www.bart.gov/stations/waln", "Walnut Creek BART")}, walk the route yourself before you quote a time on your website.</dd>
        </div>
        <div>
          <dt>City commercial acceleration</dt>
          <dd>For a Shadelands office fit-out, collect building access, site contact and the hours the suite can be closed for work.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wc-act-h">
    <div class="wrap">
      <h2 id="wc-act-h" class="rise"><span>Three actions that lift Walnut Creek conversions</span></h2>
      <ol class="lc-steps">
        <li><h3>Separate Rossmoor senior services from downtown retail</h3><p>Care providers, physical therapists, and home-repair crews serving Rossmoor should state appointment accessibility and gate-pass rules clearly rather than burying them under generic city copy.</p></li>
        <li><h3>Link neighboring pages selectively</h3><p>Connect <a href="lafayette-seo.html">Lafayette SEO</a> and <a href="pleasant-hill-seo.html">Pleasant Hill SEO</a> only where your dispatch rules, permits, or buyer expectations genuinely differ.</p></li>
        <li><h3>Respond to missed calls while on I-680</h3><p>Pair <a href="missed-call-text-back.html">missed-call text-back</a> with <a href="review-management.html">review management</a> so busy central Contra Costa callers book immediately.</p></li>
      </ol>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wc-faq-h">
    <div class="wrap">
      <h2 id="wc-faq-h" class="rise"><span>Walnut Creek pricing and common questions</span></h2>
      <div class="lc-details">
        <details open>
          <summary>What do MarcoSEO monthly plans cost in Walnut Creek?</summary>
          <p>Plans run from $${low} to $${high} a month plus setup, with Starter at $${low} plus ${fee} for Google and Yelp profiles, five service pages, two articles a month, and missed-call text-back.</p>
        </details>
        <details>
          <summary>Can MarcoSEO help clinics and B2B firms show up in ChatGPT answers?</summary>
          <p>Yes. Growth and Dominate include <a href="aeo-services.html">AEO services</a> with structured schema, answer-first copy, and clear neighborhood proof so AI tools cite accurate local facts.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("walnut-creek-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
