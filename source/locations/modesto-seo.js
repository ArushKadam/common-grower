// Modesto SEO location page (modesto-seo.html)
// Main searches: "modesto seo", "modesto digital marketing", "local seo modesto ca".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("md-form"), res = document.getElementById("md-res");
  if (!f || !res) return;
  const run = () => {
    const track = f.track.value;
    const jobs = Math.max(1, Math.min(30, Number(f.jobs.value) || 4));
    const avg = track === "ag" ? 4200 : 850;
    const total = jobs * avg;
    res.innerHTML = `<h4>Estimated pipeline from ${jobs} extra Modesto ${jobs === 1 ? "job" : "jobs"}/mo</h4><p>${track === "ag" ? "Commercial ag, cold-storage, and fleet contracts" : "Residential HVAC, plumbing, dental, and auto visits"} at ~$${avg.toLocaleString("en-US")} each add roughly <strong>$${total.toLocaleString("en-US")}/month</strong> in top-line revenue.</p>`;
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/modesto-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Modesto CA SEO Services", serviceType: "Local SEO and AEO for Modesto and Stanislaus County businesses", url, areaServed: { "@type": "City", name: "Modesto" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Modesto CA SEO & Stanislaus Local Marketing | MarcoSEO",
    "Modesto CA SEO for home repair, farm equipment and commercial yards. Plan separate quote paths for each buyer.",
    "Modesto CA SEO for residential services and Stanislaus B2B",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("modesto-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="md-calc-h">
        <div class="lc-panel__head">
          <h2 id="md-calc-h">Modesto Dual-Track Call Estimator</h2>
          <p>Compare residential volume against Stanislaus commercial accounts.</p>
        </div>
        <form class="lc-form" id="md-form">
          <div>
            <label for="md-track">Primary Modesto buyer track</label>
            <select id="md-track" name="track">
              <option value="res">Residential Trades &amp; Clinics (~$850 avg)</option>
              <option value="ag">Commercial Ag &amp; Industrial (~$4,200 avg)</option>
            </select>
          </div>
          <div>
            <label for="md-jobs">Target extra booked jobs / month</label>
            <input id="md-jobs" name="jobs" type="number" min="1" max="30" value="5">
          </div>
          <div class="lc-out lc-out--next" id="md-res" aria-live="polite"></div>
        </form>
      </aside>
      <div class="lc-hero__copy">
        <h1>Modesto SEO for Valley trades, clinics, and commercial yards.</h1>
        <p>${out("https://pubs.usgs.gov/publication/ofr20221116/full", "The USGS places the Modesto groundwater subbasin in the San Joaquin Valley")}. If you repair pumps, ask whether the site serves a home or irrigated land before routing the inquiry. A Highway 99 commercial buyer can send an equipment list to a separate estimator.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="central-valley-seo.html">Central Valley hub</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="md-tri-h">
    <div class="wrap">
      <h2 id="md-tri-h" class="rise"><span>Three Modesto search drivers that deserve separate pages</span></h2>
      <div class="lc-cols3">
        <article class="lc-card">
          <h3>High-summer cooling &amp; plumbing</h3>
          <p>Hot Valley summers create intense emergency AC and water-line demand across Modesto neighborhoods from Village One to College Area.</p>
        </article>
        <article class="lc-card">
          <h3>Farm &amp; processing plant B2B</h3>
          <p>Food processors, wineries, cold storage, and trucking yards need commercial electrical, refrigeration, and fleet service pages with clear SLA response times.</p>
        </article>
        <article class="lc-card">
          <h3>Local irrigation-district utilities</h3>
          <p>Before you advertise a rebate, ask the customer to confirm their provider. Link to ${out("https://www.tid.org/", "Turlock Irrigation District")} where it serves the site.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="md-stp-h">
    <div class="wrap">
      <h2 id="md-stp-h" class="rise"><span>Four practical steps for Modesto visibility</span></h2>
      <ol class="lc-steps">
        <li><h3>Separate emergency home calls from commercial RFQs</h3><p>Keep tap-to-call numbers at the top of repair pages while routing plant-maintenance inquiries to a dedicated specification form.</p></li>
        <li><h3>Keep municipal links accurate</h3><p>Whether hiring locally through the ${out("https://www.modestogov.com/", "City of Modesto")} or registering contractor permits, cite real local offices rather than generic state filler.</p></li>
        <li><h3>Speed up mobile load and Spanish-friendly clarity</h3><p>Ensure phone buttons, hours, and service checklists open cleanly in under two seconds on mobile data along Highway 99.</p></li>
        <li><h3>Pair Maps work with steady review requests</h3><p>Use <a href="review-management.html">review systems</a> and <a href="missed-call-text-back.html">missed-call text-back</a> so Modesto callers do not wait for a callback.</p></li>
      </ol>
    </div>
  </section>

  <section class="ruled" aria-labelledby="md-faq-h">
    <div class="wrap">
      <h2 id="md-faq-h" class="rise"><span>Modesto SEO pricing and answers</span></h2>
      <div class="lc-details">
        <details open>
          <summary>What do MarcoSEO plans cost for Modesto businesses?</summary>
          <p>Starter is $${low} a month (plus ${fee}) for Google and Yelp profiles, five service pages, two articles a month, and missed-call text-back. Growth and Dominate scale up to $${high} a month with AEO, 24/7 AI reception, and top-3 Maps billing protection.</p>
        </details>
        <details>
          <summary>Should a Modesto contractor also build a Turlock, Ceres, and Manteca clone?</summary>
          <p>Build distinct pages only where you have real job photos, utility distinctions, and drive coverage, or group smaller neighbors cleanly under <a href="central-valley-seo.html">Central Valley SEO</a>.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("modesto-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
