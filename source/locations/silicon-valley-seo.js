// Silicon Valley SEO location page (silicon-valley-seo.html)
// Main searches: "silicon valley seo", "san jose local seo", "santa clara county seo agency".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const QUOTES = {
  b2b: {
    head: "Business buyer (made-up example)",
    copy: "Managed IT, commercial electrical, or lab-facility service around San Jose, Santa Clara, and Mountain View? Request our vendor COI, security checklist, and 4-hour SLA response rates."
  },
  home: {
    head: "Homeowner (made-up example)",
    copy: "Planning a kitchen remodel, solar battery, or full PPF wrap in Palo Alto, Cupertino, or Saratoga? View CSLB license details, permit steps, and book a direct estimator walkthrough."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".sv-btn")];
  const h = document.getElementById("sv-h"), c = document.getElementById("sv-c");
  if (!btns.length || !h) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    h.textContent = b.dataset.head;
    c.textContent = b.dataset.copy;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/silicon-valley-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Silicon Valley SEO Services", serviceType: "Local SEO and AEO for Silicon Valley B2B and residential service companies", url, areaServed: { "@type": "Place", name: "Silicon Valley, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const q0 = QUOTES.b2b;
  return head(
    "Silicon Valley SEO & South Bay B2B Marketing | MarcoSEO",
    "Silicon Valley SEO for San Jose, Palo Alto, Mountain View, and Santa Clara businesses: business buyer pages, San Jose business tax rules and Valley Water flood information.",
    "Silicon Valley SEO for business buyers and homeowners",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("silicon-valley-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="sv-bld-h">
        <div class="lc-panel__head">
          <h2 id="sv-bld-h">Two opening lines to compare</h2>
          <p>See how the top of a page changes for a business buyer and a homeowner.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select buyer type">
          <button type="button" class="lc-pill sv-btn" aria-pressed="true" data-head="${QUOTES.b2b.head}" data-copy="${QUOTES.b2b.copy}">Business buyers</button>
          <button type="button" class="lc-pill sv-btn" aria-pressed="false" data-head="${QUOTES.home.head}" data-copy="${QUOTES.home.copy}">Homeowners</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="sv-h">${q0.head}</h4>
          <p id="sv-c">${q0.copy}</p>
        </div>
      </aside>
      <div class="lc-hero__copy">
        <h1>Silicon Valley SEO for business buyers and homeowners.</h1>
        <p>${out("https://www.sanjoseca.gov/your-government/departments-offices/finance/business-tax-registration/register-for-a-business-tax-certificate", "San José calls its local registration a Business Tax Certificate")}. Give commercial buyers a page where they can request compliance paperwork and an outage window. Let homeowners book an estimate without filling out that same form.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="it-msp-seo.html">IT &amp; MSP SEO playbook</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sv-ex-h">
    <div class="wrap">
      <h2 id="sv-ex-h" class="rise"><span>Say exactly what you are licensed to do</span></h2>
      <blockquote class="lc-quote">
        <p><strong>Sample Palo Alto / San Jose service header (made-up example):</strong> "State-licensed electrical and battery installers serving Santa Clara County. Full permit drawings, load calculations, and inspection scheduling included."</p>
        <cite>Made-up example. Only claim licenses and services you really have.</cite>
      </blockquote>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sv-dl-h">
    <div class="wrap">
      <h2 id="sv-dl-h" class="rise"><span>San Jose business tax and flood information</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>San Jose Business Tax Certificate</dt>
          <dd>Businesses that work in San José must ${out("https://www.sanjoseca.gov/your-government/departments-offices/finance/business-tax-registration", "register for a Business Tax Certificate")}, even if their office is somewhere else. If a commercial buyer asks for it, have it ready.</dd>
        </div>
        <div>
          <dt>Valley Water flood information</dt>
          <dd>Link to ${out("https://www.valleywater.org/floodready", "Valley Water")} when a customer needs to look up flood information. On the service page, tell them which drainage photos to send with the address.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sv-stp-h">
    <div class="wrap">
      <h2 id="sv-stp-h" class="rise"><span>Four steps for Google and AI search</span></h2>
      <ol class="lc-steps">
        <li><h3>Write answers AI tools can quote</h3><p>Some buyers ask ChatGPT or Perplexity who to call. Put a plain answer at the top of each page. Growth and Dominate include <a href="aeo-services.html">AEO services</a>.</p></li>
        <li><h3>Let buyers book from each service page</h3><p>Use <a href="booking-scheduling.html">online scheduling</a> on a page that loads fast on a phone.</p></li>
        <li><h3>Keep Peninsula work on its own page</h3><p>Compare <a href="peninsula-and-south-bay-seo.html">Peninsula and South Bay SEO</a> when covering San Mateo County alongside Santa Clara County.</p></li>
        <li><h3>Know the price</h3><p>Plans run from $${low} a month (plus ${fee}) to $${high} a month for Dominate, plus its setup and ad spend. Dominate has a guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("silicon-valley-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
