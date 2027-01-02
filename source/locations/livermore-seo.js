// Livermore SEO location page (livermore-seo.html)
// Main searches: "livermore seo", "livermore digital marketing", "local seo livermore ca".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CROWDS = {
  lab: {
    name: "Lab & Engineering Households",
    detail: "Research staff around Lawrence Livermore National Laboratory and Sandia compare specs, licenses, and transparent line-item quotes.",
    action: "Lead every service page with direct technical answers, warranty terms, and zero fluff."
  },
  wine: {
    name: "South Livermore Vineyards & Hospitality",
    detail: "Event venues, tasting rooms, and rural estates along Tesla Road need seasonal refrigeration, landscaping, shuttle, and event searches.",
    action: "Build separate B2B hospitality and rural property pages with weekend availability clear."
  },
  trades: {
    name: "Vasco & Interstate Industrial Yards",
    detail: "Warehouse, machine shop, and fleet operators off Vasco Road and I-580 search by turnaround speed and commercial compliance.",
    action: "State commercial fleet capacity, dock hours, and invoice terms above the fold."
  }
};

const PAGE_JS = () => {
  const sel = document.getElementById("lv-crowd"), box = document.getElementById("lv-box");
  if (!sel || !box) return;
  const render = () => {
    const opt = sel.selectedOptions[0];
    box.innerHTML = `<h4>${opt.textContent}</h4><p>${opt.dataset.detail}</p><p><strong>Page move:</strong> ${opt.dataset.action}</p>`;
  };
  sel.addEventListener("change", render);
  render();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/livermore-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Livermore SEO Services", serviceType: "Local SEO and web marketing in Livermore, California", url, areaServed: { "@type": "City", name: "Livermore" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Livermore SEO & Local Business Marketing | MarcoSEO",
    "Livermore SEO for local trades, lab-corridor B2B teams, and South Livermore hospitality: city licensing details, crowd splits, and pricing.",
    "Livermore SEO built for lab, industrial and winery buyers",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("livermore-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Livermore SEO for lab, industrial and winery buyers.</h1>
        <p>${out("https://www.livermoreca.gov/departments/administrative-services/finance/business-license", "Livermore directs businesses to its planning office for zoning and sign approvals")}. If you install signs for an industrial unit or a tasting room, ask for the property address and sign type in the quote form. Keep homeowner requests on a separate path.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="hvac-seo.html">See HVAC SEO playbook</a>
        </div>
      </div>
      <div class="lc-panel">
        <div class="lc-panel__head">
          <h2>Livermore Crowd Splitter</h2>
          <p>Choose which Livermore buyer segment drives your highest-margin calls.</p>
        </div>
        <div class="lc-form">
          <div>
            <label for="lv-crowd">Primary buyer segment</label>
            <select id="lv-crowd">
              <option value="lab" data-detail="${CROWDS.lab.detail}" data-action="${CROWDS.lab.action}">${CROWDS.lab.name}</option>
              <option value="wine" data-detail="${CROWDS.wine.detail}" data-action="${CROWDS.wine.action}">${CROWDS.wine.name}</option>
              <option value="trades" data-detail="${CROWDS.trades.detail}" data-action="${CROWDS.trades.action}">${CROWDS.trades.name}</option>
            </select>
          </div>
          <div class="lc-out lc-out--next" id="lv-box" aria-live="polite"></div>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lv-three-h">
    <div class="wrap">
      <h2 id="lv-three-h" class="rise"><span>Three economies inside one city boundary</span></h2>
      <div class="lc-cols3">
        <article class="lc-card">
          <h3>National lab precision</h3>
          <p>For a buyer near the lab corridor, show the specifications you can meet and the lead time you can quote. A winery buyer may need weekend or delivery access instead.</p>
        </article>
        <article class="lc-card">
          <h3>Wine country hospitality</h3>
          <p>South Livermore tasting rooms, caterers, and rural estates rely on Google Maps photos, accurate weekend hours, and fast event inquiry replies.</p>
        </article>
        <article class="lc-card">
          <h3>East-end trade &amp; fleet dispatch</h3>
          <p>Service fleets near I-580 and Vasco Road reach Tracy and the Altamont corridor quickly, making clear drive-radius limits vital so low-margin windshield time stays off your schedule.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lv-ex-h">
    <div class="wrap lc-split">
      <div>
        <h2 id="lv-ex-h" class="rise"><span>How a sample Livermore text-back saves the call</span></h2>
        <p class="lead">Because busy lab commuters and winery managers rarely leave voicemails, immediate SMS follow-up turns missed rings into scoped leads.</p>
      </div>
      <div>
        <blockquote class="lc-quote">
          <p><strong>Sample automated reply (made-up example):</strong> "Sorry we missed your call. Are you looking for help at a residence near downtown First Street or a commercial site off Vasco Road? Text a photo or preferred time and our estimator will confirm right away."</p>
          <cite>Made-up example showing how local landmarks confirm genuine coverage without cheesy slogans.</cite>
        </blockquote>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lv-lic-h">
    <div class="wrap">
      <h2 id="lv-lic-h" class="rise"><span>Livermore business license and SEO checks</span></h2>
      <ol class="lc-steps">
        <li><h3>Confirm city business license renewal rules</h3><p>Use ${out("https://www.livermoreca.gov/departments/administrative-services/finance/business-license", "Livermore’s business license page")} for renewal instructions. Put your own current registration and insurance details where a commercial buyer can find them.</p></li>
        <li><h3>Keep Livermore distinct from Pleasanton and Dublin</h3><p>Because Google treats the Tri-Valley urban area as tightly connected, duplicate paragraphs across <a href="pleasanton-seo.html">Pleasanton</a> and Livermore weaken both pages.</p></li>
        <li><h3>Budget transparently for steady calls</h3><p>Monthly retainers at MarcoSEO start at $${low} (plus ${fee}) for Starter, scale through Growth for AI visibility, and reach $${high} for Dominate.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("livermore-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
