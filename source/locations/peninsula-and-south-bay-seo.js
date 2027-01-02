// Peninsula and South Bay SEO location page (peninsula-and-south-bay-seo.html)
// Main searches: "peninsula seo", "san mateo county local seo", "peninsula and south bay marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SPLITS = {
  coast: {
    head: "Pacific Coastside (Pacifica, Half Moon Bay)",
    queries: "salt-air exterior paint, roof moss removal, moisture mitigation, Highway 1 towing",
    advice: "Address marine salt corrosion, Highway 1 fog delays, and rural coastal septic or propane realities directly."
  },
  bay: {
    head: "Bayside Caltrain Corridor (San Mateo to Palo Alto)",
    queries: "heat-pump electrification, EV panel upgrades, flood sump pumps, clinic online booking",
    advice: "Highlight Caltrain station proximity, municipal electrification rebates, and fast mobile scheduling."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".pn-btn")];
  const h = document.getElementById("pn-h"), q = document.getElementById("pn-q"), a = document.getElementById("pn-a");
  if (!btns.length || !h) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    h.textContent = b.dataset.head;
    q.textContent = "Top search demand: " + b.dataset.queries;
    a.textContent = b.dataset.advice;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/peninsula-and-south-bay-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Peninsula and South Bay SEO Services", serviceType: "Local SEO and AEO across San Mateo County and northern Santa Clara County", url, areaServed: { "@type": "Place", name: "San Francisco Peninsula and South Bay" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const s0 = SPLITS.bay;
  return head(
    "Peninsula and South Bay SEO & Caltrain Corridor Marketing | MarcoSEO",
    "Peninsula and South Bay SEO across San Mateo, Redwood City, Palo Alto, and the coast: storm response, Caltrain booking, and municipal electrification.",
    "Peninsula and South Bay SEO from San Mateo to Palo Alto",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("peninsula-and-south-bay-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__stack">
      <div class="lc-hero__copy">
        <h1>Peninsula and South Bay SEO built for microclimates and rail commuters.</h1>
        <p>${out("https://www.caltrain.com/stations-zones?active_tab=route_explorer_tab", "Caltrain’s station map follows the bayside corridor into San Jose Diridon")}. If your office is walkable from a station, show the walk from the correct exit. On the coast, tell visiting crews and customers when a route change will move an appointment.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="silicon-valley-seo.html">See Silicon Valley SEO</a>
        </div>
      </div>
      <div class="lc-panel" style="margin-top:1.8rem">
        <div class="lc-panel__head">
          <h2>Coastside vs Bayside Search Splitter</h2>
          <p>See how mountain ridges split Peninsula search intent in two.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select Peninsula side">
          <button type="button" class="lc-pill pn-btn" aria-pressed="true" data-head="${SPLITS.bay.head}" data-queries="${SPLITS.bay.queries}" data-advice="${SPLITS.bay.advice}">Bayside &amp; Caltrain</button>
          <button type="button" class="lc-pill pn-btn" aria-pressed="false" data-head="${SPLITS.coast.head}" data-queries="${SPLITS.coast.queries}" data-advice="${SPLITS.coast.advice}">Pacific Coastside</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="pn-h">${s0.head}</h4>
          <p id="pn-q">Top search demand: ${s0.queries}</p>
          <p id="pn-a">${s0.advice}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="pn-tbl-h">
    <div class="wrap">
      <h2 id="pn-tbl-h" class="rise"><span>Storm recovery, electrification, and Caltrain access</span></h2>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Local Driver</th><th>Verified Context</th><th>Website &amp; Maps Action</th></tr></thead>
          <tbody>
            <tr><td>San Mateo drainage calls</td><td>Ask for the lowest point on the property and where runoff enters.</td><td>Tell a customer whether you can inspect a backed-up drain before you take a restoration booking.</td>
            <tr><td>Palo Alto electrical work</td><td>Ask for panel photos and the building address.</td><td>Say what an EV charger quote includes and whether the customer needs an inspection.</td>
            <tr><td>Caltrain commuter schedules</td><td>${out("https://www.caltrain.com/", "Each Caltrain station page provides next train info")} along US-101 and El Camino Real.</td><td>Add station walking minutes and online appointment slots for daytime clinics and salons.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="pn-stp-h">
    <div class="wrap">
      <h2 id="pn-stp-h" class="rise"><span>How Peninsula businesses avoid spreading too thin</span></h2>
      <ol class="lc-steps">
        <li><h3>Pick two or three anchor corridors along US-101 or I-280</h3><p>San Mateo, Redwood City, and Palo Alto each carry distinct parking and permit contexts. Never clone dozens of Peninsula town pages with identical sentences.</p></li>
        <li><h3>Combine Maps precision with AEO answers</h3><p>Commuters frequently check Google Maps on El Camino Real or ask ChatGPT for licensed specialists. Plans start at $${low} a month (plus ${fee}) up to $${high} a month on Dominate.</p></li>
      </ol>
      <blockquote class="lc-quote">
        <p><strong>Sample Peninsula booking prompt (made-up example):</strong> "Two blocks from San Mateo Caltrain with reserved client parking behind the building. Pick a morning or evening slot online in 30 seconds."</p>
        <cite>Made-up example showing how commuter details convert mobile searchers.</cite>
      </blockquote>
    </div>
  </section>
</main>
` + end() + foot("peninsula-and-south-bay-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
