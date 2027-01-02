// Antioch SEO location page (antioch-seo.html)
// Main searches: "antioch ca seo", "antioch local seo", "east contra costa marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SPEEDS = {
  fast: {
    title: "Under 60-Second SMS Reply",
    outcome: "Commuter locks in a morning slot before stepping off Highway 4 or BART.",
    rate: "High booking save rate when vans are busy on East County jobs."
  },
  slow: {
    title: "Next-Day Voicemail Callback",
    outcome: "Homeowner calls two competing listings from their phone at 6:15 PM and books elsewhere.",
    rate: "Most unreturned evening inquiries go to whichever company replies first."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".an-btn")];
  const h = document.getElementById("an-h"), o = document.getElementById("an-o"), r = document.getElementById("an-r");
  if (!btns.length || !h) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    h.textContent = b.dataset.title;
    o.textContent = b.dataset.outcome;
    r.textContent = b.dataset.rate;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/antioch-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Antioch CA SEO Services", serviceType: "Local SEO and 24/7 lead response in Antioch, California", url, areaServed: { "@type": "City", name: "Antioch" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const s0 = SPEEDS.fast;
  return head(
    "Antioch CA SEO & East County Lead Capture | MarcoSEO",
    "Antioch CA SEO for Rivertown storefronts and Highway 4 mobile crews, with booking and missed-call examples.",
    "Antioch CA SEO for East County commuter households",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("antioch-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>Antioch SEO built for evening callers and East County crews.</h1>
        <p>${out("https://www.antiochca.gov/608/Rivertown-Community-Space", "Antioch’s historic Rivertown faces the Sacramento-San Joaquin River")}. Use storefront directions for Rivertown visitors and a separate quote path for a mobile crew working along Highway 4. Check your call log before extending those hours.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="brentwood-seo.html">See Brentwood SEO</a>
        </div>
      </div>
      <div class="lc-panel" style="margin-top:1.8rem">
        <div class="lc-panel__head">
          <h2>Highway 4 Call-Speed Comparison</h2>
          <p>Compare evening commuter lead outcomes by response speed.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select response speed">
          <button type="button" class="lc-pill an-btn" aria-pressed="true" data-title="${SPEEDS.fast.title}" data-outcome="${SPEEDS.fast.outcome}" data-rate="${SPEEDS.fast.rate}">60-Second SMS</button>
          <button type="button" class="lc-pill an-btn" aria-pressed="false" data-title="${SPEEDS.slow.title}" data-outcome="${SPEEDS.slow.outcome}" data-rate="${SPEEDS.slow.rate}">Next-Day Voicemail</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="an-h">${s0.title}</h4>
          <p id="an-o">${s0.outcome}</p>
          <p id="an-r">${s0.rate}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="an-ex-h">
    <div class="wrap">
      <h2 id="an-ex-h" class="rise"><span>How commuter-hours booking sounds on a real page</span></h2>
      <blockquote class="lc-quote">
        <p><strong>Sample Antioch booking block (made-up example):</strong> "Driving back on Highway 4 and need a plumber or AC check before the weekend? Pick an open morning arrival window online or text a photo of the issue for an upfront diagnostic rate."</p>
        <cite>Made-up example demonstrating commuter-friendly intake instead of generic taglines.</cite>
      </blockquote>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>Dedicated service pages for a 115k+ city</h3>
          <p>High residential volume across Lone Tree, Somersville, and Downtown Rivertown supports individual pages for water heaters, AC repair, dental care, and auto service.</p>
        </article>
        <article class="lc-card">
          <h3>24/7 missed-call and booking wiring</h3>
          <p>Combining <a href="missed-call-text-back.html">missed-call text-back</a> with <a href="booking-scheduling.html">online scheduling</a> lets Antioch homeowners reserve evening slots after work.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="an-dl-h">
    <div class="wrap">
      <h2 id="an-dl-h" class="rise"><span>Transit, Highway 4 corridors, and MarcoSEO pricing</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>East County transit corridors</dt>
          <dd>If your office is walkable from a stop, name it and link to ${out("https://www.trideltatransit.com/", "Tri Delta Transit")}. Add a photo of the entrance where a first-time visitor might miss it.</dd>
        </div>
        <div>
          <dt>Highway 4 dispatch clarity</dt>
          <dd>Tell Antioch and Pittsburg customers which Highway 4 exits you can reach within your quoted arrival window. When roadwork moves that window, give the caller a revised time.</dd>
        </div>
        <div>
          <dt>Monthly Antioch SEO investment</dt>
          <dd>Starter is $${low} a month (plus ${fee}), Growth adds AEO and 24/7 AI reception, and Dominate is $${high} a month with ads management and city exclusivity.</dd>
        </div>
      </dl>
    </div>
  </section>
</main>
` + end() + foot("antioch-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
