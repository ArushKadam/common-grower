// Concord SEO location page (concord-seo.html)
// Main searches: "concord ca seo", "concord local seo", "seo agency concord california".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("cc-sum"), outBox = document.getElementById("cc-out");
  if (!f || !outBox) return;
  const run = () => {
    const opt = f.plan.selectedOptions[0].dataset;
    const profit = +f.profit.value, close = +f.rate.value;
    if (!(profit > 0) || !(close > 0 && close <= 100)) {
      outBox.innerHTML = "<p>Enter your gross profit per job and close rate (1 to 100) to calculate.</p>";
      return;
    }
    const monthly = +opt.month + (+opt.setup) / 12;
    const jobs = Math.ceil(monthly / profit);
    const leads = Math.ceil(jobs / (close / 100));
    outBox.innerHTML = `<h4>${jobs} extra Concord ${jobs === 1 ? "job" : "jobs"} a month to break even</h4><p>At a ${close}% close rate, that requires about <strong>${leads} qualified inquiries</strong> a month across Concord and Todos Santos searches.</p>`;
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const s = plan("starter"), g = plan("growth"), d = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const setupNum = (p) => +p.fee.match(/\$([\d,]+)/)[1].replace(",", "");
  const low = now(s), high = now(d), fee = s.fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/concord-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Concord CA SEO Services", serviceType: "Local SEO and AEO for Concord, California businesses", url, areaServed: { "@type": "City", name: "Concord" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Concord CA SEO & East Bay Growth Marketing | MarcoSEO",
    "Concord CA SEO for downtown shops and commercial crews, with a break-even calculator and visit directions.",
    "Concord CA SEO built for downtown shops and commercial crews",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("concord-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Concord SEO built for downtown shops and commercial crews.</h1>
        <p>${out("https://www.cityofconcord.org/facilities/facility/details/Todos-Santos-Plaza-36", "Concord’s Todos Santos Plaza sits by Willow Pass Road and Grant Street")}. Give downtown visitors a useful cross street. Use a separate commercial page when a contractor needs to collect site access, job size and quote deadlines.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="antioch-seo.html">See Antioch SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="cc-calc-h">
        <div class="lc-panel__head">
          <h2 id="cc-calc-h">Concord Break-Even Estimator</h2>
          <p>Test how many extra jobs cover a monthly MarcoSEO plan.</p>
        </div>
        <form class="lc-form" id="cc-sum">
          <div>
            <label for="cc-plan">MarcoSEO plan</label>
            <select id="cc-plan" name="plan">
              <option value="starter" data-month="${s.price - SALE}" data-setup="${setupNum(s)}">Starter ($${now(s)}/mo + $${setupNum(s)} setup)</option>
              <option value="growth" data-month="${g.price - SALE}" data-setup="${setupNum(g)}">Growth ($${now(g)}/mo + $${setupNum(g)} setup)</option>
              <option value="dominate" data-month="${d.price - SALE}" data-setup="${setupNum(d)}">Dominate ($${now(d)}/mo + $${setupNum(d)} setup)</option>
            </select>
          </div>
          <div class="lc-form__row">
            <div><label for="cc-prof">Gross profit / job ($)</label><input id="cc-prof" name="profit" type="number" min="50" step="50" value="650"></div>
            <div><label for="cc-rate">Close rate (%)</label><input id="cc-rate" name="rate" type="number" min="1" max="100" value="40"></div>
          </div>
          <div class="lc-out lc-out--next" id="cc-out" aria-live="polite"></div>
        </form>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cc-mat-h">
    <div class="wrap">
      <h2 id="cc-mat-h" class="rise"><span>Splitting high-volume Concord searches cleanly</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Concord Neighborhood / District</th><th>Primary Buyer Demand</th><th>Dedicated Page Priority</th></tr></thead>
          <tbody>
            <tr><td>Todos Santos &amp; Downtown</td><td>Dental, restaurants, auto repair bays, retail appointments</td><td><a href="google-business-profile.html">Maps optimization</a> + fast review links</td></tr>
            <tr><td>Clayton Valley &amp; Oak Grove</td><td>Residential HVAC, roofing, solar, water heaters, pest routes</td><td>One focused page per core job</td></tr>
            <tr><td>North Concord / Highway 4 Corridor</td><td>Industrial services, fleet towing, commercial electrical</td><td>B2B quote intake + SLA hours</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cc-tri-h">
    <div class="wrap">
      <h2 id="cc-tri-h" class="rise"><span>Local portals, commuter stations, and review systems</span></h2>
      <div class="lc-cols3">
        <article class="lc-card">
          <h3>City portal links</h3>
          <p>Collect a project address and a site contact on your commercial form so your estimator can check which office handles the permit.</p>
        </article>
        <article class="lc-card">
          <h3>Two BART station commutes</h3>
          <p>If your storefront is near ${out("https://www.bart.gov/stations/conc", "Concord BART")}, show the route from the station and leave a booking option for people who cannot make a call.</p>
        </article>
        <article class="lc-card">
          <h3>Steady review velocity</h3>
          <p>Consistent post-job review texts outperform burst campaigns in crowded Contra Costa Map Packs. See <a href="review-management.html">review management</a>.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cc-faq-h">
    <div class="wrap">
      <h2 id="cc-faq-h" class="rise"><span>Frequently asked Concord SEO questions</span></h2>
      <ol class="lc-steps">
        <li><h3>How many service pages should a Concord contractor launch first?</h3><p>Start with your five highest-margin jobs, matching Starter's five-page build, then expand as rankings and booked revenue confirm demand.</p></li>
        <li><h3>How do neighboring pages fit alongside Concord?</h3><p>Link <a href="pleasant-hill-seo.html">Pleasant Hill</a> and <a href="walnut-creek-seo.html">Walnut Creek</a> only for distinct city expectations and never clone sentences across them.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("concord-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
