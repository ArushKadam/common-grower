// San Ramon SEO location page (san-ramon-seo.html)
// Main searches: "san ramon seo", "san ramon digital marketing", "local seo san ramon ca".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const MODES = {
  b2b: {
    label: "Bishop Ranch Offices & Clinics",
    query: "commercial hvac maintenance san ramon",
    audience: "Facilities managers, medical clinics near San Ramon Regional Medical Center, and corporate offices.",
    focus: "Publish clear service-level windows, COI insurance proof, and a direct office-estimate form rather than homeowner coupons.",
    next: "Add short examples of past commercial jobs and keep office hours current on your Google profile."
  },
  home: {
    label: "Crow Canyon & Bollinger Homes",
    query: "water heater replacement san ramon",
    audience: "Homeowners along Crow Canyon Road, Bollinger Canyon Road, Gale Ranch, and Dougherty Valley.",
    focus: "Show your CSLB license number, link San Ramon Building and Safety Services for permits, and reply to missed calls by text.",
    next: "Split urgent leak or no-heat pages from planned remodel pages so callers reach the right dispatch crew."
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".sr-mode")];
  const q = document.getElementById("sr-q"), a = document.getElementById("sr-aud"), f = document.getElementById("sr-foc"), n = document.getElementById("sr-next");
  if (!btns.length || !q) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    q.textContent = b.dataset.query;
    a.textContent = b.dataset.aud;
    f.textContent = b.dataset.foc;
    n.textContent = b.dataset.next;
  }));
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/san-ramon-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "San Ramon SEO Services", serviceType: "Local SEO and AEO for San Ramon businesses", url, areaServed: { "@type": "City", name: "San Ramon" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  const m0 = MODES.b2b;
  return head(
    "San Ramon SEO & Local Marketing | MarcoSEO",
    "San Ramon SEO for home-service crews and Bishop Ranch contractors. Compare the two kinds of quote requests and see plan pricing.",
    "San Ramon SEO built for Bishop Ranch and residential neighborhoods",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("san-ramon-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>San Ramon SEO for home visits and Bishop Ranch contracts.</h1>
        <p>${out("https://www.sanramon.ca.gov/our_city/departments_and_divisions/community_development/building_and_safety_services", "San Ramon accepts building permit applications online")}. For a Gale Ranch remodel, explain who pulls the permit and books the inspection. For a Bishop Ranch maintenance contract, lead with access hours and the insurance documents a facilities manager can request.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="locations.html">All 25 service areas</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="sr-sw-h">
        <div class="lc-panel__head">
          <h2 id="sr-sw-h">San Ramon Search Split</h2>
          <p>Switch between corporate campus buyers and residential callers.</p>
        </div>
        <div class="lc-pills" role="group" aria-label="San Ramon buyer track">
          <button type="button" class="lc-pill sr-mode" aria-pressed="true" data-query="${MODES.b2b.query}" data-aud="${MODES.b2b.audience}" data-foc="${MODES.b2b.focus}" data-next="${MODES.b2b.next}">${MODES.b2b.label}</button>
          <button type="button" class="lc-pill sr-mode" aria-pressed="false" data-query="${MODES.home.query}" data-aud="${MODES.home.audience}" data-foc="${MODES.home.focus}" data-next="${MODES.home.next}">${MODES.home.label}</button>
        </div>
        <div class="lc-out" aria-live="polite">
          <h4 id="sr-q">${m0.query}</h4>
          <p id="sr-aud">${m0.audience}</p>
          <p id="sr-foc">${m0.focus}</p>
          <p id="sr-next">${m0.next}</p>
        </div>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sr-corp-h">
    <div class="wrap">
      <h2 id="sr-corp-h" class="rise"><span>Two separate San Ramon customer tracks</span></h2>
      <p class="lead">Corporate facilities and single-family neighborhoods ask completely different questions before calling.</p>
      <div class="lc-cols2">
        <article class="lc-card">
          <span class="lc-badge">Commercial &amp; Medical</span>
          <h3>Corporate campuses and medical suites</h3>
          <p>A Bishop Ranch facilities buyer might need a certificate of insurance, a way to share a site plan and an after-hours contact. Put those on one commercial quote page.</p>
        </article>
        <article class="lc-card">
          <span class="lc-badge lc-badge--quiet">Residential Valleys</span>
          <h3>Homeowners comparing licensed contractors</h3>
          <p>On a Gale Ranch or Windemere remodel page, say what the estimate includes and who applies for any required permit.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sr-cor-h">
    <div class="wrap">
      <h2 id="sr-cor-h" class="rise"><span>San Ramon permit and utility checklist</span></h2>
      <figure class="lc-fig">
        <svg viewBox="0 0 760 210" role="img" aria-label="Diagram showing San Ramon I-680 corridor linking Crow Canyon, Bollinger Canyon, and Bishop Ranch to permit and water systems">
          <rect x="20" y="24" width="210" height="162" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="40" y="58" font-size="15" font-weight="600" fill="#1B1E22">North &amp; Central Corridor</text>
          <text x="40" y="84" font-size="13" fill="#51575E">Crow Canyon Rd retail &amp; homes</text>
          <text x="40" y="106" font-size="13" fill="#51575E">Alcosta Blvd established lots</text>
          <rect x="40" y="128" width="130" height="32" rx="16" fill="#FF9254"/>
          <text x="56" y="149" font-size="12" font-weight="600" fill="#1B1E22">Home Service SEO</text>
          <line x1="230" y1="105" x2="275" y2="105" stroke="#1B1E22" stroke-width="2"/>
          <rect x="275" y="24" width="210" height="162" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="295" y="58" font-size="15" font-weight="600" fill="#1B1E22">Bishop Ranch &amp; I-680</text>
          <text x="295" y="84" font-size="13" fill="#51575E">Bollinger Canyon office parks</text>
          <text x="295" y="106" font-size="13" fill="#51575E">Medical &amp; commercial suites</text>
          <rect x="295" y="128" width="130" height="32" rx="16" fill="#1B1E22"/>
          <text x="313" y="149" font-size="12" font-weight="600" fill="#FFFFFF">B2B &amp; Clinic Pages</text>
          <line x1="485" y1="105" x2="530" y2="105" stroke="#1B1E22" stroke-width="2"/>
          <rect x="530" y="24" width="210" height="162" rx="12" fill="#FAFBFB" stroke="#CDD2D6"/>
          <text x="550" y="58" font-size="15" font-weight="600" fill="#1B1E22">East side &amp; utilities</text>
          <text x="550" y="84" font-size="13" fill="#51575E">City online permit portal</text>
          <text x="550" y="106" font-size="13" fill="#51575E">Water: DSRSD or EBMUD</text>
          <rect x="550" y="128" width="142" height="32" rx="16" fill="#E9EBED" stroke="#1B1E22"/>
          <text x="564" y="149" font-size="12" font-weight="600" fill="#1B1E22">Check the address</text>
        </svg>
        <figcaption>A simple sketch, not a map, of areas a San Ramon page might speak to.</figcaption>
      </figure>
      <dl class="lc-dl">
        <div>
          <dt>Online building permits &amp; licenses</dt>
          <dd>San Ramon Building and Safety says the permit type cannot be changed after submission. Put an address and scope check before the application step.</dd>
        </div>
        <div>
          <dt>Water service &amp; shutoff clarity</dt>
          <dd>${out("https://www.ebmud.com/about-us/news/press-releases/dsrsd-and-ebmud-test-emergency-water-connections", "DSRSD provides water to Dougherty Valley and EBMUD to the rest of San Ramon")}. On a plumbing quote page, say which side of the meter your crew can inspect.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sr-faq-h">
    <div class="wrap">
      <h2 id="sr-faq-h" class="rise"><span>San Ramon SEO questions and plan pricing</span></h2>
      <div class="lc-details">
        <details open>
          <summary>How much do San Ramon SEO plans cost at MarcoSEO?</summary>
          <p>Monthly plans run from $${low} to $${high} plus setup (ad spend is extra on Dominate), with Starter at $${low} plus ${fee} for Google and Yelp profiles, five service pages, two monthly articles, and missed-call text-back. Compare neighboring markets like <a href="danville-seo.html">Danville SEO</a> and <a href="dublin-seo.html">Dublin SEO</a>.</p>
        </details>
        <details>
          <summary>Should San Ramon contractors build separate pages for every neighboring town?</summary>
          <p>No. Under Google spam rules, copying one page and swapping town names can hurt you. Build a separate page only where you work and have different advice and real examples, starting with your core services in <a href="local-seo.html">Local SEO</a>.</p>
        </details>
        <details>
          <summary>What happens when crews miss calls along Crow Canyon or I-680?</summary>
          <p>With <a href="missed-call-text-back.html">missed-call text-back</a>, callers get an instant text reply while your crew is on a ladder or inside a mechanical room, so they have a reason to wait before calling someone else.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("san-ramon-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
