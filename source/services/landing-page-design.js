// Landing Page Design service page (landing-page-design.html)
// Main searches: "landing page design for local business", "conversion landing page design"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".lp-tabs button")];
  const panes = [...document.querySelectorAll(".lp-pane")];
  btns.forEach((b, i) => b.addEventListener("click", () => {
    btns.forEach((x, n) => x.setAttribute("aria-pressed", String(n === i)));
    panes.forEach((p, n) => { p.hidden = n !== i; });
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["What is the difference between a landing page and my home page?", `Your home page introduces your entire company. A landing page answers one single ad, campaign or high-margin service with zero distracting menu links.`],
    ["Why do Google Ads cost less when the landing page matches the ad?", `They can. Google counts landing page experience in ${out("https://support.google.com/google-ads/answer/6167118", "Quality Score")}, and says higher quality ads tend to cost less per click. An emergency AC ad should open an AC page, not your home page.`],
    ["Can I use a landing page for print flyers and yard signs too?", `Yes. Pairing a short custom page address or QR code with a focused quote form helps you count which jobs came from mailers or trucks.`],
    ["Do you write the copy and build the page together?", `Yes. Headline, proof, honest pricing factors, mobile form and tracking ship together so design never fights the words.`],
    ["How are standalone landing pages priced?", `Dedicated campaign landing pages are scoped per page or included alongside ongoing SEO and ad campaigns after a quick review call.`]
  ];

  const url = "https://marcoseo.com/landing-page-design.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Landing Page Design", serviceType: "Focused conversion landing pages for ads, promos and core local services", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Landing Page Design for Local Campaigns | MarcoSEO",
    "Focused landing pages built around one offer, honest pricing clarity and fast mobile quote intake so ad clicks do not bounce.",
    "Landing Page Design | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/landing-page-design.jpg"
  ) + nav("landing-page-design") + `
<main id="main" class="lp">
  <section class="lp-hero">
    <div class="wrap">
      <div class="lp-hero__head">
        <h1>Landing pages built for one clear offer and zero guesswork.</h1>
        <div class="lp-hero__side">
          <p>Someone taps your ad or scans your <a href="print-signage-design.html">mailer</a>. Do not drop them on a busy home page. MarcoSEO builds one page with one next step, such as a call or an <a href="saas-app-development.html">instant quote</a>.</p>
          <div class="lp-hero__acts">
            <a class="btn btn--primary btn--big" href="book.html?service=landing-page">${CTA}</a>
            <a href="seo-dashboard.html">Track page conversions</a>
          </div>
        </div>
      </div>

      <div class="lp-split-test" aria-label="Made-up 5-second clarity comparison">
        <div class="lp-tabs" role="group" aria-label="Compare page focus">
          <button type="button" aria-pressed="true">Focused quote page</button>
          <button type="button" aria-pressed="false">Typical distracted page</button>
        </div>
        <div class="lp-frame lp-pane">
          <div class="lp-frame__good">
            <h2>Same-Day Panel Upgrades in Contra Costa</h2>
            <p style="margin-top:.6rem;color:var(--muted);">200-amp upgrades, EV subpanels and permit coordination. Clear ballpark range shown before scheduling.</p>
            <span class="lp-frame__cta">Request panel quote</span>
          </div>
          <div class="lp-frame__meta">
            <b>Why this page works (made-up example)</b>
            Headline matches the exact search, shows the C-10 electrical license, and keeps one clear booking path on phones.
          </div>
        </div>
        <div class="lp-frame lp-pane" hidden>
          <div class="lp-frame__bad">
            <h2>Welcome to Our Family Business Since 1998</h2>
            <p style="margin-top:.6rem;color:var(--muted);">Fourteen unrelated services in the top menu, a spinning photo slider and a generic "Submit" box at the bottom.</p>
          </div>
          <div class="lp-frame__meta">
            <b>Why clicks bounce</b>
            Visitors cannot tell in five seconds whether you actually handle 200-amp panel upgrades today.
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lp-how-h">
    <div class="wrap lp-photo-row">
      <figure class="lp-photo">
        <img src="assets/services/landing-page-design.jpg" width="1200" height="675" alt="Desktop computer monitor and desk lamp on a clean wooden surface" loading="lazy">
        <figcaption>Focused layout keeps buyers on the single decision in front of them. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="lp-how-h" class="rise"><span>Honest offers outperform hype</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">Every claim, price range and guarantee on a landing page should match reality under ${out("https://www.ftc.gov/news-events/topics/truth-advertising", "FTC truth-in-advertising rules")}. Real scope notes and transparent trip fees win better callers than fake countdown timers.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lp-three-h">
    <div class="wrap">
      <h2 id="lp-three-h" class="rise"><span>Three elements every landing page needs</span></h2>
      <div class="lp-grid3">
        <article class="lp-card"><small>1. Message match</small><h3>Repeat the promise</h3><p>If your ad or flyer promises furnace tune-ups, the landing page headline confirms furnace tune-ups right away.</p></article>
        <article class="lp-card"><small>2. Fast proof</small><h3>Show why to trust you</h3><p>License numbers, warranty terms, insurance coverage and real job photos remove doubt before they scroll.</p></article>
        <article class="lp-card"><small>3. Frictionless intake</small><h3>Tap, pick or text</h3><p>A working tap-to-call button and a short mobile form let a busy person reach you in a few taps.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="lp-cmp-h">
    <div class="wrap">
      <h2 id="lp-cmp-h" class="rise"><span>Ad landing page vs. organic service page</span></h2>
      <div class="lp-table-wrap" tabindex="0" role="region" aria-label="Paid campaign landing page compared with an SEO service page">
        <table class="lp-table">
          <thead><tr><th>Trait</th><th>Paid campaign landing page</th><th>Organic SEO service page</th></tr></thead>
          <tbody>
            <tr><td><b>Navigation</b></td><td>Minimal links so ad clicks stay on task</td><td>Full site menu and internal links to related guides</td></tr>
            <tr><td><b>Search index</b></td><td>Often focused on ad match, optionally noindexed if duplicate</td><td>Indexed, canonicalized and built for organic Google &amp; AI answers</td></tr>
            <tr><td><b>Primary action</b></td><td>Single call, quote or calendar booking flow</td><td>Call/book plus free checklist and FAQ depth</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Landing page questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("landing-page-design").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
