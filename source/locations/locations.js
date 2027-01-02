// Northern California & Central Coast Locations Directory (locations.html)
// Main searches: "california local seo service areas", "tri valley seo agency", "east bay local seo".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const ZONES = [
  { id: "all", label: "All areas", count: 25 },
  { id: "trivalley", label: "Tri-Valley", count: 6 },
  { id: "eastbay", label: "East Bay", count: 8 },
  { id: "valley", label: "Central Valley & Delta", count: 5 },
  { id: "regions", label: "Regions", count: 6 }
];

const PLACES = [
  // Tri-Valley (6)
  { file: "san-ramon-seo.html", name: "San Ramon", zone: "trivalley", zlabel: "Tri-Valley", angle: "Bishop Ranch B2B vs residential corridor search intent and online permit workflows." },
  { file: "pleasanton-seo.html", name: "Pleasanton", zone: "trivalley", zlabel: "Tri-Valley", angle: "Amador Valley estimate minimums, corporate park B2B, and Zone 7 storm readiness." },
  { file: "dublin-seo.html", name: "Dublin", zone: "trivalley", zlabel: "Tri-Valley", angle: "I-580 and I-680 growth corridor pages for newer tracts and BART commuters." },
  { file: "livermore-seo.html", name: "Livermore", zone: "trivalley", zlabel: "Tri-Valley", angle: "Lab, industrial park, and South Livermore hospitality search splits." },
  { file: "danville-seo.html", name: "Danville", zone: "trivalley", zlabel: "Tri-Valley", angle: "Town limits vs unincorporated county licensing and Hartz Avenue Map Pack reach." },
  { file: "alamo-seo.html", name: "Alamo", zone: "trivalley", zlabel: "Tri-Valley", angle: "Unincorporated county permit clarity and estate-scope qualification." },
  // East Bay (8)
  { file: "walnut-creek-seo.html", name: "Walnut Creek", zone: "eastbay", zlabel: "East Bay", angle: "SR-24 and I-680 hub separating Rossmoor, Shadelands, and downtown demand." },
  { file: "lafayette-seo.html", name: "Lafayette", zone: "eastbay", zlabel: "East Bay", angle: "Lamorinda hillside home projects and Mt. Diablo Boulevard storefront proof." },
  { file: "orinda-seo.html", name: "Orinda", zone: "eastbay", zlabel: "East Bay", angle: "Caldecott Tunnel commute-window booking and oak-hillside service messaging." },
  { file: "moraga-seo.html", name: "Moraga", zone: "eastbay", zlabel: "East Bay", angle: "Rheem storefront directions, campus bookings and hillside drainage." },
  { file: "pleasant-hill-seo.html", name: "Pleasant Hill", zone: "eastbay", zlabel: "East Bay", angle: "Dispatch planning around Crescent Drive and Contra Costa Boulevard." },
  { file: "concord-seo.html", name: "Concord", zone: "eastbay", zlabel: "East Bay", angle: "Downtown visits and quote economics for multi-service crews." },
  { file: "antioch-seo.html", name: "Antioch", zone: "eastbay", zlabel: "East Bay", angle: "Highway 4 mobile calls and Rivertown storefront directions." },
  { file: "brentwood-seo.html", name: "Brentwood", zone: "eastbay", zlabel: "East Bay", angle: "Fast-growing subdivisions separated from East County orchard and irrigation work." },
  // Central Valley & Delta (5)
  { file: "rio-vista-seo.html", name: "Rio Vista", zone: "valley", zlabel: "Central Valley & Delta", angle: "Highway 12 bridge travel boundaries for riverfront service." },
  { file: "the-delta-seo.html", name: "The Delta", zone: "valley", zlabel: "Central Valley & Delta", angle: "Bridge approaches, marina slips and rural service calls." },
  { file: "modesto-seo.html", name: "Modesto", zone: "valley", zlabel: "Central Valley & Delta", angle: "Stanislaus agricultural-industrial B2B paired with high-volume home trades." },
  { file: "central-valley-seo.html", name: "Central Valley", zone: "valley", zlabel: "Central Valley & Delta", angle: "Coverage planning from Sacramento to Fresno based on dispatch hubs." },
  { file: "sacramento-area-seo.html", name: "Sacramento area", zone: "valley", zlabel: "Central Valley & Delta", angle: "City tax paperwork, utility eligibility and metro dispatch." },
  // Regions (6)
  { file: "bay-area-seo.html", name: "Bay Area", zone: "regions", zlabel: "Regions", angle: "Anti-doorway architecture across 101 cities, 9 counties, and BAAQMD programs." },
  { file: "silicon-valley-seo.html", name: "Silicon Valley", zone: "regions", zlabel: "Regions", angle: "Commercial service windows, residential quotes and San Jose tax paperwork." },
  { file: "east-bay-and-delta-seo.html", name: "East Bay and Delta", zone: "regions", zlabel: "Regions", angle: "Bayside port and I-880 hubs separated from inland valley and Delta routes." },
  { file: "peninsula-and-south-bay-seo.html", name: "Peninsula and South Bay", zone: "regions", zlabel: "Regions", angle: "Coastal fog vs bayside microclimates along Caltrain and US-101." },
  { file: "north-bay-and-solano-seo.html", name: "North Bay and Solano", zone: "regions", zlabel: "Regions", angle: "Bridge-crossing mileage rules across Marin, Sonoma, Napa, and Solano." },
  { file: "central-coast-seo.html", name: "Central Coast", zone: "regions", zlabel: "Regions", angle: "US-101 county-by-county coverage from Santa Cruz down to Santa Barbara." }
];

const PAGE_JS = () => {
  const tabs = [...document.querySelectorAll(".lx-tab")];
  const cards = [...document.querySelectorAll(".lx-card")];
  const input = document.getElementById("lx-q");
  const count = document.getElementById("lx-count");
  let active = "all";

  const filter = () => {
    const q = (input ? input.value : "").trim().toLowerCase();
    let shown = 0;
    cards.forEach((c) => {
      const zOk = active === "all" || c.dataset.zone === active;
      const tOk = !q || c.dataset.text.includes(q);
      const show = zOk && tOk;
      c.hidden = !show;
      if (show) shown++;
    });
    if (count) count.textContent = `Showing ${shown} of ${cards.length} location playbooks`;
  };

  tabs.forEach((t) => t.addEventListener("click", () => {
    active = t.dataset.zone;
    tabs.forEach((b) => b.setAttribute("aria-pressed", String(b === t)));
    filter();
  }));
  if (input) input.addEventListener("input", filter);

  const form = document.getElementById("lx-gate");
  const res = document.getElementById("lx-gate-out");
  if (form && res) {
    const update = () => {
      const towns = Math.max(1, Math.min(40, Number(form.towns.value) || 1));
      const samePermit = form.permit.value === "same";
      const hasPhotos = form.photos.value === "yes";
      const verdict = towns > 10 && samePermit
        ? "Build 1 regional hub and up to 3 core city pages"
        : hasPhotos && !samePermit
          ? `Build ${Math.min(towns, 6)} distinct local pages backed by real permits and photos`
          : `Start with ${Math.min(towns, 3)} priority markets and earn reviews there first`;
      res.innerHTML = `<h4>${verdict}</h4><p>${samePermit && hasPhotos ? "Use the job photos on one regional page if nearby customers need the same advice." : samePermit ? "Start with one regional page and collect examples from your next jobs." : hasPhotos ? "Different permits or utilities can justify a page if you have useful advice and real project proof." : "Collect job photos or customer questions before adding more city pages."}</p>`;
    };
    form.addEventListener("input", update);
    form.addEventListener("submit", (e) => e.preventDefault());
    update();
  }
};

module.exports = ({ head, nav, foot, end, ask, CTA, I, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE);
  const url = "https://marcoseo.com/locations.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MarcoSEO Northern California & Central Coast Locations",
    url,
    description: "25 local SEO and AEO location playbooks across the Tri-Valley, East Bay, Central Valley, Delta, and Northern California regions.",
    provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" }
  });

  return head(
    "Local SEO Service Areas & California Playbooks | MarcoSEO",
    "Explore 25 local SEO playbooks across the Tri-Valley, East Bay, Central Valley, Delta, Silicon Valley, Peninsula, North Bay, and Central Coast.",
    "Local SEO playbooks built for real California service areas",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("locations") + `
<main id="main" class="locations">
  <section class="lx-hero">
    <div class="wrap lx-hero__in">
      <div class="lx-hero__copy">
        <h1>California locations for local SEO</h1>
        <p>MarcoSEO serves local service businesses across the United States. Below are 25 dedicated California playbooks spanning the Tri-Valley, East Bay, Central Valley, Delta, and neighboring coastal and metro regions, each grounded in primary city, county, and utility sources.</p>
        <div class="lx-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet" href="local-seo.html">How local SEO works</a>
        </div>
      </div>
      <div class="lx-stats" aria-label="Directory summary">
        <div class="lx-stat"><b>25</b><span>Dedicated city and regional playbooks</span></div>
        <div class="lx-stat"><b>4</b><span>Northern and Central California zones</span></div>
        <div class="lx-stat"><b>$${low}</b><span>Starting monthly price, plus setup</span></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lx-dir-h">
    <div class="wrap">
      <h2 id="lx-dir-h" class="rise"><span>Browse all 25 service-area playbooks</span></h2>
      <p class="lead">Search a place or choose a region.</p>
      <div class="lx-controls">
        <div class="lx-tabs" role="group" aria-label="Filter locations by zone">
          ${ZONES.map((z, i) => `<button type="button" class="lx-tab" aria-pressed="${i === 0}" data-zone="${z.id}">${z.label} <small>${z.count}</small></button>`).join("")}
        </div>
        <label class="lx-search">
          <span class="vh">Search cities or regions</span>
          ${I("search")}
          <input id="lx-q" type="search" placeholder="Search San Ramon, Delta, Silicon Valley...">
        </label>
      </div>
      <p class="lx-count" id="lx-count" aria-live="polite">Showing 25 of 25 location playbooks</p>
      <div class="lx-grid">
        ${PLACES.map((p) => `<article class="lx-card" data-zone="${p.zone}" data-text="${(p.name + " " + p.zlabel + " " + p.angle).toLowerCase()}">
          <div class="lx-card__top"><span class="lx-badge lx-badge--zone">${p.zlabel}</span></div>
          <h3><a href="${p.file}">${p.name} SEO</a></h3>
          <p>${p.angle}</p>
          <div class="lx-card__foot"><a href="${p.file}">Open ${p.name} guide</a></div>
        </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lx-gate-h">
    <div class="wrap">
      <h2 id="lx-gate-h" class="rise"><span>Should your business build separate city pages?</span></h2>
      <p class="lead">Under ${out("https://developers.google.com/search/docs/essentials/spam-policies", "Google's doorway abuse policy")}, publishing similar city pages that funnel visitors to one place can violate Google’s spam rules. Test how many distinct pages your own fleet actually supports.</p>
      <div class="lx-checker">
        <form class="lc-panel lc-form" id="lx-gate">
          <div class="lc-form__row">
            <div><label for="lx-towns">Towns your crew drives to</label><input id="lx-towns" name="towns" type="number" min="1" max="40" value="8"></div>
            <div><label for="lx-permit">Do permit or utility rules differ?</label><select id="lx-permit" name="permit"><option value="diff">Yes, different cities or utilities</option><option value="same">Mostly the same</option></select></div>
          </div>
          <div><label for="lx-photos">Do you have real job photos and reviews in each town?</label><select id="lx-photos" name="photos"><option value="yes">Yes, real local projects</option><option value="no">Not yet</option></select></div>
        </form>
        <div class="lc-panel">
          <div class="lc-out lc-out--next" id="lx-gate-out" aria-live="polite"></div>
        </div>
      </div>
    </div>
  </section>
</main>
` + end() + foot("locations").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
