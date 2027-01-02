// Brentwood SEO location page (brentwood-seo.html)
// Main searches: "brentwood ca seo", "brentwood local seo", "east county digital marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const MAP = {
  suburb: {
    head: "Newer Residential Subdivisions",
    pages: ["Solar & Battery Backup", "Yard Hardscaping & Shade", "HVAC Maintenance Plans", "Garage & EV Panel Installs"],
    note: "Pair HOA guideline clarity with clean backyard and garage photos."
  },
  ag: {
    head: "Agricultural, Orchard & Rural Lots",
    pages: ["Irrigation Pump Service", "Well & Booster Repair", "Fencing & Acreage Clearing", "Commercial Cold Storage HVAC"],
    note: "Separate rural district water rules from city residential pages."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".bw-btn")];
  const h = document.getElementById("bw-h"), ul = document.getElementById("bw-ul"), n = document.getElementById("bw-n");
  if (!btns.length || !h) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    h.textContent = b.dataset.head;
    const list = JSON.parse(b.dataset.pages);
    ul.innerHTML = list.map((x) => `<li>${x}</li>`).join("");
    n.textContent = b.dataset.note;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/brentwood-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Brentwood CA SEO Services", serviceType: "Local SEO and AEO in Brentwood, California", url, areaServed: { "@type": "City", name: "Brentwood" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const m0 = MAP.suburb;
  return head(
    "Brentwood CA SEO & East Contra Costa Marketing | MarcoSEO",
    "Brentwood CA SEO for home services and for orchard and irrigation work, with separate quote questions for each.",
    "Brentwood CA SEO for growing suburbs and East County ag",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("brentwood-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="bw-map-h">
        <div class="lc-panel__head">
          <h2 id="bw-map-h">Which pages might you need?</h2>
          <p>Pick your customers to see example page ideas.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select Brentwood customer segment">
          <button type="button" class="lc-pill bw-btn" aria-pressed="true" data-head="${MAP.suburb.head}" data-pages='${JSON.stringify(MAP.suburb.pages)}' data-note="${MAP.suburb.note}">Suburban Homes</button>
          <button type="button" class="lc-pill bw-btn" aria-pressed="false" data-head="${MAP.ag.head}" data-pages='${JSON.stringify(MAP.ag.pages)}' data-note="${MAP.ag.note}">Farms &amp; Orchards</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="bw-h">${m0.head}</h4>
          <ul id="bw-ul">${m0.pages.map((p) => `<li>${p}</li>`).join("")}</ul>
          <p id="bw-n">${m0.note}</p>
        </div>
      </aside>
      <div class="lc-hero__copy">
        <h1>Brentwood SEO for subdivisions and rural properties.</h1>
        <p>${out("https://www.brentwoodca.gov/business/economic-development/agritourism", "Brentwood’s agritourism program identifies an Agricultural Core")}. Give an orchard operator a quote form for acreage, pump type and gate access. A homeowner searching for sprinkler repair needs a shorter form.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="the-delta-seo.html">See The Delta SEO</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bw-acc-h">
    <div class="wrap">
      <h2 id="bw-acc-h" class="rise"><span>Hauling and irrigation questions in Brentwood</span></h2>
      <div class="lc-details">
        <details open>
          <summary>What should a yard or tree company say about hauling?</summary>
          <p>Tell a Brentwood tree-care customer whether your quote includes hauling and where the trimmings go.</p>
        </details>
        <details>
          <summary>Where do rural irrigation customers differ from city-water homes?</summary>
          <p>Link to the ${out("https://www.eccid.org/", "East Contra Costa Irrigation District")}. Ask for the source and shutoff on a farm irrigation call so the crew can bring the right parts.</p>
        </details>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bw-tbl-h">
    <div class="wrap">
      <h2 id="bw-tbl-h" class="rise"><span>Comparing residential and agricultural buyers in Brentwood</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Property Type</th><th>What Visitors Check Before Calling</th><th>MarcoSEO page to read</th></tr></thead>
          <tbody>
            <tr><td>Master-planned subdivisions</td><td>Recent Google reviews, HOA-clean job photos, upfront estimates</td><td><a href="review-management.html">Review management</a> + <a href="landscaping-seo.html">landscaping SEO</a></td></tr>
            <tr><td>Orchards &amp; acreage lots</td><td>Pump details, how soon you can come, trip fees</td><td><a href="missed-call-text-back.html">Missed-call text-back</a> + pages with pump details</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bw-stp-h">
    <div class="wrap">
      <h2 id="bw-stp-h" class="rise"><span>Two first steps for a Brentwood business</span></h2>
      <ol class="lc-steps">
        <li><h3>Check your Google profile categories and service area</h3><p>Confirm whether your crews cover Brentwood, Oakley, and Discovery Bay and list only the places you really serve.</p></li>
        <li><h3>Choose your MarcoSEO plan</h3><p>Plans start at $${low} a month (plus ${fee}). Growth adds AI search work and a 24/7 AI receptionist. Dominate is $${high} a month plus setup and ad spend, and if you are not in the top 3 on Google Maps in 90 days, the next month is free.</p></li>
      </ol>
    </div>
  </section>
</main>
` + end() + foot("brentwood-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
