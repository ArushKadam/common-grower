// Moraga SEO location page (moraga-seo.html)
// Main searches: "moraga ca seo", "town of moraga local seo", "moraga marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SEASONS = {
  winter: {
    badge: "Winter Rain",
    searches: "french drain moraga, roof leak repair, sump pump battery backup",
    copy: "After heavy rain, homeowners on slopes may need drainage checks, roof tarps or help drying out."
  },
  spring: {
    badge: "Spring Fog & Exterior Prep",
    searches: "exterior house painting moraga, deck repair, oak trimming",
    copy: "Damp mornings can delay paint and stain. Tell the customer what time your crew can start."
  },
  fall: {
    badge: "Saint Mary's Fall Term",
    searches: "auto repair moraga, dentist near saint marys, urgent care & dining",
    copy: "Students and families return to campus. Keep hours and directions current if you are near Moraga Road or Rheem Valley."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".mg-btn")];
  const b = document.getElementById("mg-b"), s = document.getElementById("mg-s"), c = document.getElementById("mg-c");
  if (!btns.length || !b) return;
  btns.forEach((btn) => btn.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === btn)));
    b.textContent = btn.dataset.badge;
    s.textContent = "Example searches: " + btn.dataset.searches;
    c.textContent = btn.dataset.copy;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/moraga-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Moraga CA SEO Services", serviceType: "Local SEO and AEO for Town of Moraga businesses", url, areaServed: { "@type": "Place", name: "Moraga, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const s0 = SEASONS.winter;
  return head(
    "Moraga CA SEO & Town Local Marketing | MarcoSEO",
    "Moraga CA SEO built for Town of Moraga businesses, Saint Mary's campus traffic, winter drainage work and local home services.",
    "Moraga CA SEO for shops, home services and campus visitors",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("moraga-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="mg-dial-h">
        <div class="lc-panel__head">
          <h2 id="mg-dial-h">Moraga season examples</h2>
          <p>Tap a season to see example searches. These are ideas, not search data.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select Moraga season">
          <button type="button" class="lc-pill mg-btn" aria-pressed="true" data-badge="${SEASONS.winter.badge}" data-searches="${SEASONS.winter.searches}" data-copy="${SEASONS.winter.copy}">Winter Rain</button>
          <button type="button" class="lc-pill mg-btn" aria-pressed="false" data-badge="${SEASONS.spring.badge}" data-searches="${SEASONS.spring.searches}" data-copy="${SEASONS.spring.copy}">Spring Fog</button>
          <button type="button" class="lc-pill mg-btn" aria-pressed="false" data-badge="${SEASONS.fall.badge}" data-searches="${SEASONS.fall.searches}" data-copy="${SEASONS.fall.copy}">Campus Fall</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="mg-b">${s0.badge}</h4>
          <p id="mg-s">Example searches: ${s0.searches}</p>
          <p id="mg-c">${s0.copy}</p>
        </div>
      </aside>
      <div class="lc-hero__copy">
        <h1>Moraga SEO tailored for valley weather and campus traffic.</h1>
        <p>${out("https://www.moraga.ca.us/576/Rheem-Valley-Shopping-Center-Partial-Red", "Moraga’s project page places the Rheem Valley Shopping Center on Moraga Road")}. Give a Rheem storefront its own directions and current entrance photos. Keep campus-area appointment windows and hillside drainage questions on the pages where people need them.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="lafayette-seo.html">Compare Lafayette SEO</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="mg-run-h">
    <div class="wrap">
      <h2 id="mg-run-h" class="rise"><span>Questions to ask Moraga customers</span></h2>
      <ol class="lc-steps">
        <li><h3>Before a drainage job</h3><p>Ask a Moraga customer to photograph where water pools and where it can leave the property. Explain what your crew can check before a drain is installed.</p></li>
        <li><h3>Before an irrigation visit</h3><p>For an irrigation call on a sloped lot, ask the customer to show the shutoff and tell you which zone loses pressure. Use those answers to book the visit.</p></li>
        <li><h3>Keep walk-in hours apart from home visits</h3><p>Separate quick retail, dining, and auto-repair hours near Moraga Way from scheduled residential contractor work.</p></li>
      </ol>
    </div>
  </section>

  <section class="ruled" aria-labelledby="mg-tbl-h">
    <div class="wrap">
      <h2 id="mg-tbl-h" class="rise"><span>Moraga SEO choices and prices</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Goal in Moraga</th><th>Recommended Service</th><th>Monthly Range</th></tr></thead>
          <tbody>
            <tr><td>Show up on Maps near Rheem &amp; Moraga Rd</td><td><a href="google-business-profile.html">Google &amp; Yelp profile optimization</a> + <a href="review-management.html">review systems</a></td><td>From $${low}/mo (plus ${fee})</td></tr>
            <tr><td>Show up when people ask ChatGPT</td><td><a href="aeo-services.html">AEO answer-first pages</a> + a 24/7 AI receptionist</td><td>Growth plan</td></tr>
            <tr><td>City exclusivity + ads</td><td>Not in the top 3 on Google Maps in 90 days? The next month is free</td><td>$${high}/mo plus setup and ad spend</td></tr>
          </tbody>
        </table>
      </div>
      <blockquote class="lc-quote">
        <p><strong>Sample Moraga inquiry check (made-up example):</strong> "Need canyon drainage looked at near Canyon Road or a roof inspection off Camino Pablo? Send a photo by text and we will confirm our next available slot."</p>
        <cite>Made-up example of a plain booking note.</cite>
      </blockquote>
    </div>
  </section>
</main>
` + end() + foot("moraga-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
