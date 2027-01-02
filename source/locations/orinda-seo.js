// Orinda SEO location page (orinda-seo.html)
// Main searches: "orinda ca seo", "orinda local seo", "marketing agency orinda".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("or-calc"), res = document.getElementById("or-res");
  if (!f || !res) return;
  const run = () => {
    const missed = Math.max(1, Math.min(80, Number(f.missed.value) || 1));
    const ticket = Math.max(100, Math.min(50000, Number(f.ticket.value) || 500));
    const saved = Math.max(1, Math.round(missed * 0.35));
    const rev = saved * ticket;
    res.innerHTML = `<h4>Recovering ~${saved} Orinda commuter ${saved === 1 ? "call" : "calls"} a month</h4><p>At $${ticket.toLocaleString("en-US")} per booked job, turning 35% of missed tunnel-hour calls into SMS bookings protects roughly <strong>$${rev.toLocaleString("en-US")} a month</strong> in pipeline.</p>`;
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/orinda-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Orinda CA SEO Services", serviceType: "Local SEO and call follow-up in Orinda, California", url, areaServed: { "@type": "City", name: "Orinda" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Orinda CA SEO & Local Marketing | MarcoSEO",
    "Orinda CA SEO for hillside contractors and shops near Highway 24. Try the missed-call estimator and see local plan prices.",
    "Orinda CA SEO built for oak hills and SR-24 commuters",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("orinda-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Orinda SEO built for oak-covered hills and SR-24 commuters.</h1>
        <p>${out("https://cityoforinda.gov/31/Residents-Visitors", "Highway 24 divides Orinda’s Village and Theatre districts")}. Tell a first-time visitor which side to exit on. For home visits, give the customer a way to text a gate code or driveway note before you dispatch.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="moraga-seo.html">See Moraga SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="or-calc-h">
        <div class="lc-panel__head">
          <h2 id="or-calc-h">Tunnel-Hour Missed Call Estimator</h2>
          <p>See what evening or tunnel-commute missed calls cost each month.</p>
        </div>
        <form class="lc-form" id="or-calc">
          <div class="lc-form__row">
            <div><label for="or-missed">Missed calls / month</label><input id="or-missed" name="missed" type="number" min="1" max="80" value="8"></div>
            <div><label for="or-ticket">Average job value ($)</label><input id="or-ticket" name="ticket" type="number" min="100" max="50000" step="50" value="950"></div>
          </div>
        </form>
        <div class="lc-out lc-out--next" id="or-res" aria-live="polite" style="margin-top:1rem"></div>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="or-hill-h">
    <div class="wrap">
      <h2 id="or-hill-h" class="rise"><span>Oak-hillside hazards and commuter dispatch reality</span></h2>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>What to ask before sending a crew to a hillside job</h3>
          <p>For an Orinda hillside job, ask where the truck can park and where rainwater leaves the property. Show how you handled access on a real job if you have a photo you can use.</p>
        </article>
        <article class="lc-card">
          <h3>Tunnel delays &amp; transit scheduling</h3>
          <p>Commuters using Orinda BART or driving SR-24 search during evening hours or between meetings. State exact arrival windows across the Caldecott Tunnel so expectations stay realistic.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="or-acc-h">
    <div class="wrap">
      <h2 id="or-acc-h" class="rise"><span>Orinda registration, SEO steps, and pricing</span></h2>
      <div class="lc-details">
        <details open>
          <summary>Where do Orinda businesses confirm registration and permit forms?</summary>
          <p>Use the ${out("https://cityoforinda.gov/31/Residents-Visitors", "Orinda homeowner resources")} to point buyers to city regulations. Say which approvals you handle with your estimate.</p>
        </details>
        <details>
          <summary>Should an Oakland contractor build a separate Orinda doorway page?</summary>
          <p>Only if you have Orinda project photos or examples that answer a question your general service page misses. Otherwise, strengthen your core service pages through <a href="local-seo.html">Local SEO</a> and cover <a href="lafayette-seo.html">Lafayette</a> or Orinda transparently.</p>
        </details>
        <details>
          <summary>What do MarcoSEO plans cost for Orinda teams?</summary>
          <p>Starter is $${low} a month (plus ${fee}), Growth adds AEO and 24/7 AI reception, and Dominate is $${high} a month with ads management and city exclusivity.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("orinda-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
