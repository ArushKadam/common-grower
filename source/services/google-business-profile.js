// Google Business Profile & Yelp Management service page (google-business-profile.html)
// Main searches: "google business profile management services", "google business profile optimization"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const RULES = {
  "sab-home": {
    title: "Service-area business run from home",
    items: [
      "Hide your street address on the public profile under Google's address rules; never show a home driveway or P.O. Box.",
      "Keep up to 20 nearby cities or counties inside a realistic two-hour driving area instead of listing a whole state.",
      "Prepare vehicle signage, tools and utility bills for video verification before changing your name or address."
    ]
  },
  "storefront": {
    title: "Shop, clinic or showroom with walk-in customers",
    items: [
      "Keep permanent exterior signage matching your exact legal business name; temporary banners trigger rejections.",
      "Staff the posted hours so walk-in customers and verification checks see someone on site.",
      "Add interior, reception and service-bay photos each month alongside your primary and secondary categories."
    ]
  },
  "hybrid": {
    title: "Hybrid shop that hosts walk-ins and drives to jobs",
    items: [
      "Show your verified shop address while also defining the cities your trucks cover.",
      "Keep one main profile per staffed storefront rather than spinning up separate unstaffed branch listings.",
      "List every core service separately inside Google Business Profile Services and match those titles on your website."
    ]
  }
};

const PAGE_JS = () => {
  const f = document.getElementById("gbp-form");
  const outBox = document.getElementById("gbp-verdict");
  if (!f || !outBox) return;
  const draw = () => {
    const mode = f.mode.value;
    const stuff = f.stuff.value;
    const data = JSON.parse(f.dataset.rules)[mode];
    const items = [...data.items];
    if (stuff === "yes") {
      items.unshift("Remove extra city names or trade keywords from your profile title unless they sit on your legal DBA and signage.");
    } else {
      items.push("Keep your profile name identical to your real sign, truck lettering and legal registration.");
    }
    outBox.innerHTML = `<h3>${data.title}</h3><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  };
  f.addEventListener("change", draw);
  draw();
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const starter = plan("starter"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const low = now(starter), high = now(dominate), fee = starter.fee.replace(/^Plus /, "");
  if (!starter.list.some((x) => x.includes("Google Business Profile and Yelp profile optimization"))) {
    throw Error("google-business-profile.js: Starter plan missing GBP/Yelp line");
  }

  const FAQ = [
    ["What does Google Business Profile management cost?", `Google and Yelp profile setup and ongoing upkeep are included in every MarcoSEO plan, starting at $${low} a month plus ${fee} (up to $${high} on Dominate).`],
    ["Can you fix a suspended Google Business Profile?", `Yes, we audit what triggered the suspension first. You can also use our free <a href="google-business-profile-suspended.html">suspended profile checklist</a> and <a href="google-business-profile-video-verification.html">video verification shot list</a> right now.`],
    ["Who owns the Google Business Profile while we work together?", `You stay the Primary Owner at all times. We work as a Manager inside your profile so nothing leaves your control if you ever stop.`],
    ["Why do you manage Yelp alongside Google?", `Many homeowners check Yelp ratings, response times and photos before calling, and Apple Maps pulls local business details from Yelp in many categories.`],
    ["Will adding keywords to my business name rank me higher?", `Temporarily sometimes, until a competitor flags it or Google suspends the listing under ${out("https://support.google.com/business/answer/3038177?hl=en", "Google's naming guidelines")}. Real category selection and reviews stay safe.`]
  ];

  const url = "https://marcoseo.com/google-business-profile.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Google Business Profile & Yelp Management", serviceType: "Google Business Profile optimization, compliance and Yelp profile management", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const r0 = RULES["sab-home"];

  return head(
    "Google Business Profile & Yelp Management | MarcoSEO",
    "Keep your Google Business Profile and Yelp listing accurate, verified and active every month. Check service-area rules free and see what we manage.",
    "Google Business Profile & Yelp Management | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/google-business-profile.jpg"
  ) + nav("google-business-profile") + `
<main id="main" class="gbp">
  <section class="gbp-hero">
    <div class="wrap gbp-hero__grid">
      <div>
        <h1>Google Business Profile and Yelp management that protects your listing.</h1>
        <p>Your Google profile is often the first thing a customer sees. MarcoSEO looks after it and your Yelp page every month. You stay the primary owner of your Google profile.</p>
        <div class="gbp-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=gbp">${CTA}</a>
          <a href="not-on-google-maps.html">Why am I missing on Maps?</a>
        </div>
      </div>
      <div class="gbp-diff" aria-label="Made-up before and after profile comparison">
        <article class="gbp-card">
          <small>Before</small>
          <h2>Unverified &amp; half-filled profile</h2>
          <ul>
            <li>Broad catch-all category instead of primary trade</li>
            <li>Home address visible on a mobile service truck</li>
            <li>Four-year-old photos and holiday hours wrong</li>
            <li>Yelp hours and phone number out of sync</li>
          </ul>
        </article>
        <article class="gbp-card gbp-card--after">
          <small>After MarcoSEO setup</small>
          <h2>Verified, compliant &amp; active</h2>
          <ul>
            <li>Exact primary and secondary trade categories</li>
            <li>Service area compliant with Google SAB rules</li>
            <li>Detailed service items matching website pages</li>
            <li>Fresh job photos, Q&amp;A and Yelp sync kept current</li>
          </ul>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="gbp-rule-h">
    <div class="wrap">
      <h2 id="gbp-rule-h" class="rise"><span>Check your profile rules before editing anything</span></h2>
      <p class="lead">One wrong address edit or keyword-stuffed name can freeze your calls for weeks. Pick your setup below.</p>
      <div class="gbp-check-grid">
        <form id="gbp-form" class="gbp-panel" data-rules='${escAttr(RULES)}'>
          <label for="gbp-mode">How your business operates</label>
          <select id="gbp-mode" name="mode">
            <option value="sab-home">Mobile crew / service-area business from home</option>
            <option value="storefront">Walk-in storefront, office or clinic</option>
            <option value="hybrid">Hybrid (customers visit shop AND we drive out)</option>
          </select>
          <label for="gbp-stuff">Does your Google name currently include extra city or keyword words?</label>
          <select id="gbp-stuff" name="stuff">
            <option value="no">No, it matches our real business name</option>
            <option value="yes">Yes, we added extra keywords or cities</option>
          </select>
        </form>
        <div id="gbp-verdict" class="gbp-verdict" aria-live="polite">
          <h3>${r0.title}</h3>
          <ul>${r0.items.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      </div>
      <p class="ls-src" style="margin-top:1.2rem;color:var(--muted);font-size:.9375rem;">Based on ${out("https://support.google.com/business/answer/3038177?hl=en", "Google's business representation guidelines")}, ${out("https://support.google.com/business/answer/9157481?hl=en", "service-area business rules")} and ${out("https://support.google.com/business/answer/7107242?hl=en", "verification guidelines")}.</p>
    </div>
  </section>

  <section class="ruled" aria-labelledby="gbp-two-h">
    <div class="wrap gbp-split">
      <div>
        <h2 id="gbp-two-h" class="rise"><span>Google Maps and Yelp do different jobs</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">Most agencies touch Google once at onboarding and ignore Yelp completely. As a hands-on Google Business Profile management agency, we pair accurate listings with <a href="local-seo.html">local SEO pages</a> and <a href="review-management.html">steady review workflows</a> because homeowners use Google for proximity and Yelp to double-check photos and response times.</p>
      </div>
      <figure class="gbp-photo">
        <img src="assets/services/google-business-profile.jpg" width="1200" height="675" alt="Open canvas sign hanging in a local storefront window" loading="lazy">
        <figcaption>Clear storefront hours and real photos tell callers you are open. Photo is an editorial example, not a MarcoSEO client.</figcaption>
      </figure>
    </div>

    <div class="wrap gbp-table-wrap" tabindex="0" role="region" aria-label="Google Business Profile compared with a Yelp profile">
      <table class="gbp-table">
        <thead>
          <tr><th>Detail</th><th>Google Business Profile</th><th>Yelp Profile</th></tr>
        </thead>
        <tbody>
          <tr><td><b>Where it shows</b></td><td>Google Search Map Pack and Google Maps app</td><td>Yelp search, Apple Maps places and Bing local results</td></tr>
          <tr><td><b>What drives calls</b></td><td>Primary category, steady reviews, fresh photos and open hours</td><td>Complete service tags, response speed and clean photo gallery</td></tr>
          <tr><td><b>Biggest trap</b></td><td>Showing a residential address or P.O. Box triggers suspension</td><td>Inconsistent phone numbers or ignoring message inquiries</td></tr>
          <tr><td><b>What MarcoSEO updates</b></td><td>Categories, services, weekly posts, photo uploads and Q&amp;A</td><td>Hours, service list, tracking-safe details and badge consistency</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="ruled" aria-labelledby="gbp-cad-h">
    <div class="wrap">
      <h2 id="gbp-cad-h" class="rise"><span>What happens every month on your profiles</span></h2>
      <div class="gbp-rhythm">
        <article class="gbp-step"><b>Week 1</b><h3>Categories &amp; service sync</h3><p>Audit primary and secondary categories, trim clutter and align service items with your website pages.</p></article>
        <article class="gbp-step"><b>Weekly</b><h3>Photos &amp; updates</h3><p>Post plain job updates, seasonal reminders and verified team or project photos so your profile stays active.</p></article>
        <article class="gbp-step"><b>Always</b><h3>Edits &amp; suspension watch</h3><p>Catch unauthorized Google map edits early, keep holiday hours right and answer Q&amp;A questions cleanly.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Profile management questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("google-business-profile").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
