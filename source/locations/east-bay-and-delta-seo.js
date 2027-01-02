// East Bay and Delta SEO location page (east-bay-and-delta-seo.html)
// Main searches: "east bay seo", "east bay and delta local seo", "oakland to delta marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const ZONES = {
  shore: {
    title: "Bayside Urban Strip (Oakland, Berkeley, Fremont)",
    copy: "High-density I-880 and Port of Oakland logistics, commercial fleets, older craftsman homes, and competitive Google Map Packs.",
    link: "Focus on commercial freight/auto bays, older-home seismic/plumbing work, and fast phone pickup."
  },
  inland: {
    title: "Inland Valleys & Delta Edge (I-680 to Antioch & Brentwood)",
    copy: "Hotter inland summers, newer master-planned subdivisions, BART commuters, and rural Delta margins.",
    link: "Link dedicated guides like Concord SEO, San Ramon SEO, and The Delta SEO without repeating identical copy."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".eb-btn")];
  const t = document.getElementById("eb-t"), c = document.getElementById("eb-c"), l = document.getElementById("eb-l");
  if (!btns.length || !t) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    t.textContent = b.dataset.title;
    c.textContent = b.dataset.copy;
    l.textContent = b.dataset.link;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/east-bay-and-delta-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "East Bay and Delta SEO Services", serviceType: "Regional local SEO across Alameda, Contra Costa, and Delta corridors", url, areaServed: { "@type": "Place", name: "East Bay and Delta, California" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const z0 = ZONES.shore;
  return head(
    "East Bay and Delta SEO & Regional Dispatch Strategy | MarcoSEO",
    "East Bay and Delta SEO across Alameda and Contra Costa counties: Port of Oakland commercial intent, East Bay Regional Parks wildfire margins, and valley splits.",
    "East Bay and Delta SEO from Oakland to the river",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("east-bay-and-delta-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>East Bay and Delta SEO from the shoreline to the river.</h1>
        <p>${out("https://www.portofoakland.com/about/about-the-port-of-oakland", "The Port of Oakland runs a seaport on the bayside end of this service corridor")}. Ask for the gate, vehicle size and contact on a freight job near the port. Ask for the road approach and the site address on a Delta call.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="the-delta-seo.html">See The Delta SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="eb-sw-h">
        <div class="lc-panel__head">
          <h2 id="eb-sw-h">Bayside vs Inland Corridor Switcher</h2>
          <p>Compare coastal Alameda/Contra Costa search intent against inland valleys.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="Select East Bay corridor">
          <button type="button" class="lc-pill eb-btn" aria-pressed="true" data-title="${ZONES.shore.title}" data-copy="${ZONES.shore.copy}" data-link="${ZONES.shore.link}">Bayside &amp; I-880</button>
          <button type="button" class="lc-pill eb-btn" aria-pressed="false" data-title="${ZONES.inland.title}" data-copy="${ZONES.inland.copy}" data-link="${ZONES.inland.link}">Inland &amp; Delta</button>
        </div>
        <div class="lc-out lc-out--next" aria-live="polite">
          <h4 id="eb-t">${z0.title}</h4>
          <p id="eb-c">${z0.copy}</p>
          <p id="eb-l">${z0.link}</p>
        </div>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="eb-svg-h">
    <div class="wrap">
      <h2 id="eb-svg-h" class="rise"><span>East-west corridor architecture across two counties</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 180" role="img" aria-label="East Bay and Delta corridor map from Port of Oakland through I-680/I-580 valleys to Delta waterways">
          <rect x="0" y="0" width="760" height="180" fill="#F0F2F3"/>
          <line x1="60" y1="90" x2="700" y2="90" stroke="#1B1E22" stroke-width="5"/>
          <rect x="35" y="24" width="210" height="132" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="52" y="54" font-size="14" font-weight="600" fill="#1B1E22">Port &amp; Bayside Hubs</text>
          <text x="52" y="78" font-size="12" fill="#51575E">Oakland, Berkeley, Fremont</text>
          <text x="52" y="100" font-size="12" fill="#51575E">I-880 industrial &amp; vintage homes</text>
          <rect x="275" y="24" width="210" height="132" rx="12" fill="#FF9254"/>
          <text x="292" y="54" font-size="14" font-weight="600" fill="#1B1E22">Ridge &amp; Valley Core</text>
          <text x="292" y="78" font-size="12" fill="#1B1E22">Walnut Creek, Concord, Tri-Valley</text>
          <text x="292" y="100" font-size="12" fill="#1B1E22">Regional parks &amp; commuter towns</text>
          <rect x="515" y="24" width="210" height="132" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="532" y="54" font-size="14" font-weight="600" fill="#1B1E22">Highway 4 &amp; Delta</text>
          <text x="532" y="78" font-size="12" fill="#51575E">Antioch, Brentwood, Rio Vista</text>
          <text x="532" y="100" font-size="12" fill="#51575E">Fast-growth tracts &amp; waterways</text>
        </svg>
        <figcaption>Three distinct terrain and highway bands across the East Bay and Delta corridor.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="eb-tri-h">
    <div class="wrap">
      <h2 id="eb-tri-h" class="rise"><span>Port logistics, ridge wildfire zones, and county works</span></h2>
      <div class="lc-cols3">
        <article class="lc-card">
          <h3>Port of Oakland commercial intent</h3>
          <p>For a towing or electrical inquiry near the Port of Oakland, have the buyer share the site gate and specify whether their crew needs to escort yours.</p>
        </article>
        <article class="lc-card">
          <h3>Regional park wildfire edges</h3>
          <p>Link to ${out("https://www.ebparks.org/", "East Bay Regional Park District") } when visitors need to verify park access. For a private hillside job, ask for a property entrance and a defensible-space scope.</p>
        </article>
        <article class="lc-card">
          <h3>County public works &amp; storm prep</h3>
          <p>For an unincorporated Alameda County job, check the address before sending customers to a city permit or storm resource.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="eb-faq-h">
    <div class="wrap">
      <h2 id="eb-faq-h" class="rise"><span>East Bay and Delta SEO questions</span></h2>
      <div class="lc-details">
        <details open>
          <summary>Which local guides connect under this East Bay corridor?</summary>
          <p>Explore city-specific strategies in <a href="walnut-creek-seo.html">Walnut Creek SEO</a>, <a href="concord-seo.html">Concord SEO</a>, <a href="san-ramon-seo.html">San Ramon SEO</a>, and <a href="brentwood-seo.html">Brentwood SEO</a>.</p>
        </details>
        <details>
          <summary>What do MarcoSEO plans cost across the East Bay?</summary>
          <p>Monthly plans run from $${low} (plus ${fee}) up to $${high} on Dominate with ads management and top-3 Maps billing protection.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("east-bay-and-delta-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
