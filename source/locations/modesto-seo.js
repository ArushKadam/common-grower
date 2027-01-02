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
    res.innerHTML = `<h4>Example math for ${jobs} extra ${jobs === 1 ? "job" : "jobs"} a month</h4><p>${track === "ag" ? "Commercial farm, cold storage and fleet jobs" : "Home repair, dental and auto visits"} at a made-up average of $${avg.toLocaleString("en-US")} each would be <strong>$${total.toLocaleString("en-US")} a month</strong> in sales. Use your own average. This is not a forecast.</p>`;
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
          <h2 id="md-calc-h">Home or commercial job math</h2>
          <p>Compare the two with made-up averages. This is not a forecast.</p>
        </div>
        <form class="lc-form" id="md-form">
          <div>
            <label for="md-track">Main buyer</label>
            <select id="md-track" name="track">
              <option value="res">Home trades and clinics ($850 made-up average)</option>
              <option value="ag">Farm and industrial ($4,200 made-up average)</option>
            </select>
          </div>
          <div>
            <label for="md-jobs">Extra booked jobs a month</label>
            <input id="md-jobs" name="jobs" type="number" min="1" max="30" value="5">
          </div>
          <div class="lc-out lc-out--next" id="md-res" aria-live="polite"></div>
        </form>
      </aside>
      <div class="lc-hero__copy">
        <h1>Modesto SEO for home visits and commercial yards.</h1>
        <p>A homeowner and a plant manager need different pages. If you repair pumps, ask whether the site serves a home or irrigated land before routing the inquiry. A Highway 99 commercial buyer can send an equipment list to a separate estimator.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="central-valley-seo.html">Central Valley hub</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="md-tri-h">
    <div class="wrap">
      <h2 id="md-tri-h" class="rise"><span>Three kinds of Modesto buyers that deserve separate pages</span></h2>
      <div class="lc-cols3">
        <article class="lc-card">
          <h3>Summer cooling and plumbing</h3>
          <p>Hot Valley summers bring urgent AC calls. Say which days you answer and how fast you reply.</p>
        </article>
        <article class="lc-card">
          <h3>Farm and processing plants</h3>
          <p>A food processor needs to know how long the refrigeration line will be down. A trucking yard wants a response window and room for a service vehicle. Give each buyer a quote page.</p>
        </article>
        <article class="lc-card">
          <h3>Power and water providers</h3>
          <p>Before you advertise a rebate, ask the customer to confirm their provider. Link to ${out("https://www.mid.org/", "Modesto Irrigation District")} or ${out("https://www.tid.org/", "Turlock Irrigation District")}, whichever serves the address.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="md-stp-h">
    <div class="wrap">
      <h2 id="md-stp-h" class="rise"><span>Four practical steps for Modesto visibility</span></h2>
      <ol class="lc-steps">
        <li><h3>Separate emergency home calls from commercial RFQs</h3><p>Keep tap-to-call numbers at the top of repair pages while routing plant-maintenance inquiries to a dedicated specification form.</p></li>
        <li><h3>Link the right city pages</h3><p>For licenses and permits, link the City of Modesto's ${out("https://www.modestogov.com/235/Business-Licensing", "business licensing")} and ${out("https://www.modestogov.com/705/Permits-Zoning", "permits and zoning")} pages.</p></li>
        <li><h3>Check the page on a phone</h3><p>Test the page with a phone on mobile data near Highway 99. Put your hours near the call button.</p></li>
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
          <p>Starter is $${low} a month (plus ${fee}) for Google and Yelp profiles, five service pages, two articles a month, and missed-call text-back. Growth and Dominate scale up to $${high} a month on Dominate, plus setup and ad spend. Growth and Dominate add AEO and a 24/7 AI receptionist. Dominate has a guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free.</p>
        </details>
        <details>
          <summary>Should a Modesto contractor also build a separate page for nearby towns?</summary>
          <p>Only where you really work there and have something different to say, such as job photos or a different utility. Otherwise group nearby towns under <a href="central-valley-seo.html">Central Valley SEO</a>.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("modesto-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
