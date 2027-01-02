// Local SEO service page (local-seo.html)
// Main searches: "local seo services for small business", "local seo agency", "local seo"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".ls-toggle button")];
  const panes = [...document.querySelectorAll(".ls-pane")];
  btns.forEach((b, i) => b.addEventListener("click", () => {
    btns.forEach((x, n) => x.setAttribute("aria-pressed", String(n === i)));
    panes.forEach((p, n) => { p.hidden = n !== i; });
  }));

  const f = document.getElementById("ls-plan-form");
  const outBox = document.getElementById("ls-plan-out");
  if (f && outBox) {
    const update = () => {
      const svcs = Math.max(1, Math.min(20, Math.round(Number(f.svcs.value)) || 1));
      const towns = Math.max(1, Math.min(15, Math.round(Number(f.towns.value)) || 1));
      const kind = f.kind.value;
      const servicePages = Math.min(svcs, 6);
      const areaPages = towns > 1 && kind === "sab" ? Math.min(towns, 4) : towns > 1 ? Math.min(towns, 3) : 1;
      const total = 1 + servicePages + (areaPages > 1 ? areaPages : 0);
      const rows = [
        `1 home page naming your core trade and home city`,
        `${servicePages} dedicated service ${servicePages === 1 ? "page" : "pages"} (one per job people search for separately)`
      ];
      if (areaPages > 1) {
        rows.push(`Up to ${areaPages} city pages, only where local rules, permits or housing stock actually differ`);
      } else {
        rows.push(`One honest service-area section instead of duplicate town pages`);
      }
      if (svcs > 6) {
        rows.push(`Merge ${svcs - 6} minor variations onto the closest main service page so nothing overlaps`);
      }
      outBox.innerHTML = `<h3>Suggested starter map: ${areaPages > 1 ? "up to " : ""}${total} core ${total === 1 ? "page" : "pages"}</h3><p>${svcs * towns > total ? `Do not make ${svcs * towns} pages that only swap words. ` : ""}Build only the pages that answer a separate search.</p><ul>${rows.map((r) => `<li>${r}</li>`).join("")}</ul>`;
    };
    f.addEventListener("input", update);
    f.addEventListener("submit", (e) => e.preventDefault());
    update();
  }
};

module.exports = ({ head, nav, foot, end, ask, CTA, I, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const starter = plan("starter"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const low = now(starter), high = now(dominate), fee = starter.fee.replace(/^Plus /, "");
  for (const [id, text] of [["starter", "On-page SEO for 5 service pages"], ["growth", "Pages for each city"], ["dominate", "top 3 on Google Maps in 90 days"]]) {
    if (!plan(id).list.some((x) => x.includes(text))) throw Error(`local-seo.js: ${id} plan missing ${text}`);
  }

  const FAQ = [
    ["What does local SEO cost at MarcoSEO?", `Our plans run from $${low} to $${high} a month plus setup. Starter is $${low} a month plus ${fee} and includes Google and Yelp profile work, on-page SEO for five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
    ["How long until local SEO brings calls?", `Plan on three to six months for new service pages to settle on Google. Profile fixes and category cleanups can help sooner, while brand-new websites in crowded cities take longest.`],
    ["Do I need a separate page for every town I drive to?", `No. Making twenty copies of one page with different city names falls under ${out("https://developers.google.com/search/docs/essentials/spam-policies", "Google's doorway and scaled content rules")}. Only give a city its own page when local permits, weather or job mix change the advice.`],
    ["Can you guarantee first place on Google?", `No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo", "Google states nobody can guarantee rankings")}. Our Dominate plan carries a billing guarantee: top 3 on Google Maps in 90 days or the next month is free.`],
    ["Do you have a page for my trade?", `Our <a href="industries.html">industries list</a> shows the trades we have written pages for. Example businesses on those pages, such as Oakridge Roofing Co., are made up to show layout.`]
  ];

  const url = "https://marcoseo.com/local-seo.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Local SEO Services", serviceType: "Local search engine optimization for small service businesses", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Local SEO Services for Small Service Businesses | MarcoSEO",
    "Local SEO that turns neighborhood searches into calls. See how Google Maps and organic pages work together, plan your page count, and check six fixes free.",
    "Local SEO Services | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/local-seo.jpg"
  ) + nav("local-seo") + `
<main id="main" class="lseo">
  <section class="ls-hero">
    <div class="wrap ls-hero__grid">
      <div>
        <h1>Local SEO services for small businesses.</h1>
        <p class="ls-hero__sub">Someone nearby searches for the job you do. MarcoSEO works on your Google profile, reviews and service pages so you have a better chance to show on the map and in the results below it.</p>
        <div class="ls-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=local-seo">${CTA}</a>
          <a class="ls-hero__link" href="#ls-planner">Plan your pages free</a>
        </div>
      </div>
      <div class="ls-stage">
        <div class="ls-toggle" role="group" aria-label="Switch search view">
          <button type="button" aria-pressed="true">Map Pack</button>
          <button type="button" aria-pressed="false">Organic pages</button>
        </div>
        <div class="ls-mock">
          <div class="ls-mock__bar">${I("search")}<span>water heater repair near me</span></div>
          <div class="ls-pane">
            <div class="ls-maprow ls-maprow--you"><b>Oakridge Plumbing Co.</b><span>4.9 (118 reviews) &middot; Open 24 hours &middot; Service area</span><em>#1 Map</em></div>
            <div class="ls-maprow"><b>Valley Pipe &amp; Drain</b><span>4.6 (64 reviews) &middot; Closes 6 PM</span><em>#2 Map</em></div>
            <div class="ls-maprow"><b>Eastside Mechanical</b><span>4.4 (31 reviews) &middot; Missing service categories</span><em>#3 Map</em></div>
          </div>
          <div class="ls-pane" hidden>
            <div class="ls-org"><small>oakridgeplumbing.com/water-heater-repair</small><b>Same-Day Water Heater Repair &amp; Tank Swaps | Oakridge</b><p>Gas, electric and heat-pump tank troubleshooting, permit rules and clear flat-rate dispatch fees.</p></div>
            <div class="ls-org"><small>oakridgeplumbing.com/drain-cleaning</small><b>Main Sewer &amp; Drain Clearing | Oakridge Plumbing Co.</b><p>Camera inspection before hydro-jetting, cleanout access checks and upfront weekday rates.</p></div>
          </div>
        </div>
        <p class="ls-cap">Made-up business example showing how Maps and service pages work side by side.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ls-what-h">
    <div class="wrap ls-banner">
      <div class="ls-banner__img">
        <img src="assets/services/local-seo.jpg" width="1200" height="675" alt="Aerial neighborhood of homes, streets and parked service vans" loading="eager">
      </div>
      <div class="ls-banner__copy">
        <h2 id="ls-what-h" class="rise"><span>What local SEO actually fixes</span></h2>
        <p>Local SEO aligns your website pages, your Google Business Profile and your reviews with the exact jobs people search for nearby. A common problem is twenty different services sitting in one bulleted list on the home page.</p>
        <p>Google ranks local results using three signals documented in its ${out("https://support.google.com/business/answer/7091?hl=en", "local ranking guide")}: relevance, distance and prominence. You cannot move your shop closer to every caller, so relevance and prominence are what you can work on.</p>
        <p class="ls-banner__note">Photo shows a typical residential service area, not a MarcoSEO client.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ls-sig-h">
    <div class="wrap">
      <h2 id="ls-sig-h" class="rise"><span>The three signals Google checks before showing you</span></h2>
      <div class="ls-pillars">
        <article class="ls-pillar"><span>Signal 1</span><h3>Relevance</h3><p>Your primary category, secondary categories and dedicated service pages tell Google which jobs you actually perform.</p></article>
        <article class="ls-pillar"><span>Signal 2</span><h3>Distance</h3><p>Searchers see businesses near them or near the city they typed. If customers do not visit you, set a service area and hide your address.</p></article>
        <article class="ls-pillar"><span>Signal 3</span><h3>Prominence</h3><p>Steady Google reviews, clean local directories and pages that answer real buyer questions build trust across the web.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" id="ls-planner" aria-labelledby="ls-plan-h">
    <div class="wrap">
      <h2 id="ls-plan-h" class="rise"><span>How many pages does your site really need?</span></h2>
      <p class="lead">One strong page per core job beats fifty thin doorway copies. Enter your shop setup to see a clean map.</p>
      <div class="ls-planner">
        <form id="ls-plan-form" class="ls-form" novalidate>
          <label for="ls-kind">How you meet customers</label>
          <select id="ls-kind" name="kind">
            <option value="sab">Service-area crew (we drive to customers)</option>
            <option value="shop">Storefront or clinic (customers visit us)</option>
          </select>
          <label for="ls-svcs">Core services you want more calls for</label>
          <input id="ls-svcs" name="svcs" type="number" min="1" max="20" value="5">
          <label for="ls-towns">Main cities in your driving range</label>
          <input id="ls-towns" name="towns" type="number" min="1" max="15" value="3">
        </form>
        <div id="ls-plan-out" class="ls-plan-out" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ls-time-h">
    <div class="wrap">
      <h2 id="ls-time-h" class="rise"><span>What happens in months one to three</span></h2>
      <div class="ls-months">
        <article class="ls-month"><small>Month 1</small><h3>Fix foundation and missed calls</h3><p>We audit Google and Yelp profiles, set primary categories, turn on missed-call text-back and pick your five priority jobs.</p></article>
        <article class="ls-month"><small>Month 2</small><h3>Build dedicated service pages</h3><p>Each priority job gets its own plain-spoken page with real scope, cost factors, license proof and local search markup.</p></article>
        <article class="ls-month"><small>Month 3</small><h3>Expand what brings booked jobs</h3><p>We review Search Console impressions, calls and dashboard leads, strengthen pages sitting on page two, and publish supporting guides.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ls-free-h">
    <div class="wrap">
      <h2 id="ls-free-h" class="rise"><span>Six checks you can run free today</span></h2>
      <ol class="ls-checks">
        <li><h3>Search your two highest-margin jobs</h3><p>Use our <a href="index.html#free-check">free search check</a> for your top two services in your town. Notice whether you appear in Maps, organic links, or neither.</p></li>
        <li><h3>Split urgent work from planned work</h3><p>An emergency repair caller needs a tap-to-call phone number and trip fee. A big replacement buyer reads scope and financing.</p></li>
        <li><h3>Check your title tags</h3><p>Your main page title should state the exact job and city naturally instead of only your company name.</p></li>
        <li><h3>Delete or merge doorway copies</h3><p>If five city pages share 90% of the same sentences with swapped town names, fold them into stronger regional or service pages. See our <a href="locations.html">25 California location playbooks</a> for city-specific examples.</p></li>
        <li><h3>Match your phone and hours everywhere</h3><p>Keep the same business name, primary phone number and hours across Google, Yelp and your website footer.</p></li>
        <li><h3>Fix unanswered calls first</h3><p>Better rankings waste money if callers hit voicemail. Pair SEO with <a href="missed-call-text-back.html">missed-call text-back</a>, <a href="google-business-profile.html">Google Business Profile management</a>, and <a href="review-management.html">review systems</a> so leads hear back immediately.</p></li>
      </ol>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ls-fit-h">
    <div class="wrap">
      <h2 id="ls-fit-h" class="rise"><span>Is MarcoSEO local SEO right for you?</span></h2>
      <div class="ls-fit">
        <div>
          <h3>It fits you if</h3>
          <ul>
            <li>You serve local homeowners, drivers or businesses within a clear driving radius.</li>
            <li>You answer the phone or want missed-call text-back catching calls while you work.</li>
            <li>You want to own your domain, pages and Google profile instead of renting leads.</li>
          </ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul>
            <li>You need work tomorrow morning. Run search ads, or <a href="google-business-profile-suspended.html">fix a suspended profile</a> if that is what stopped the calls.</li>
            <li>Your crew is already booked out six weeks and turning down quotes.</li>
            <li>You sell national software or ship products with no local service area.</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Local SEO questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("local-seo").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
