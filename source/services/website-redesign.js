// Website Redesign service page (website-redesign.html)
// Main searches: "website redesign seo", "small business website redesign"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CHECKS = [
  "Exported every live URL receiving clicks in Google Search Console",
  "Mapped 1-to-1 301 redirects for every changed page address",
  "Copied or improved page titles, main headings and phone links",
  "Verified canonical tags, XML sitemap and no accidental noindex tags",
  "Reconnected booking forms, call tracking and Analytics events"
];

const PAGE_JS = () => {
  const boxes = [...document.querySelectorAll(".wr-item input")];
  const score = document.getElementById("wr-score");
  if (!boxes.length || !score) return;
  const update = () => {
    const done = boxes.filter((b) => b.checked).length;
    const total = boxes.length;
    if (done === total) {
      score.textContent = `${done} of ${total} checked. Your plan covers all five. Rankings can still move for a few weeks after launch, so watch Search Console.`;
    } else {
      score.textContent = `${done} of ${total} checked. Finish the other ${total - done} before the new site goes live, so you do not lose Google traffic.`;
    }
  };
  boxes.forEach((b) => b.addEventListener("change", update));
  update();
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Why do rankings drop after a website redesign?", `Most drops happen because old URLs turn into 404 errors without 301 redirects, or high-traffic service copy gets replaced with short vague blurbs.`],
    ["How does MarcoSEO protect existing traffic during a redesign?", `We pull your top pages from Search Console first, keep working page addresses intact wherever possible, map one-to-one 301 redirects for anything that moves, and follow ${out("https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes", "Google's site move guide")}.`],
    ["Should we redesign everything at once or rewrite one page at a time?", `If your layout works on phones and loads fast, improving your highest-earning pages one by one is safer and faster than tearing down the whole site.`],
    ["Do you handle DNS and launch checks?", `Yes. We verify HTTPS, redirects, forms, mobile breakpoints and sitemap indexing on launch day rather than leaving you with broken links.`],
    ["How long should the old addresses keep redirecting?", `At least a year. ${out("https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes", "Google says")} to keep them as long as possible, and to expect rankings to move for a while after a big change.`],
    ["How is a redesign priced?", `Redesigns are scoped after reviewing your current page count, Search Console footprint and whether you want ongoing SEO or a standalone rebuild.`]
  ];

  const url = "https://marcoseo.com/website-redesign.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Website Redesign Services", serviceType: "SEO-safe website redesign, URL redirect mapping and conversion overhaul", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "SEO-Safe Website Redesign Services | MarcoSEO",
    "Modernize an outdated website without tanking your Google rankings. Use our pre-launch redirect checklist and see what changes vs. what stays.",
    "Website Redesign | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/website-redesign.jpg"
  ) + nav("website-redesign") + `
<main id="main" class="wr">
  <section class="wr-hero">
    <div class="wrap wr-hero__grid">
      <div>
        <h1>Redesign your website without losing the rankings you already earned.</h1>
        <p class="wr-hero__sub">A new website should bring more calls, not lose the Google traffic you already have. MarcoSEO keeps the pages that work, points every old address to its new one and rebuilds the rest.</p>
        <div class="wr-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=redesign">${CTA}</a>
          <a href="web-design.html">See how we build new sites</a>
        </div>
      </div>
      <div class="wr-diff" aria-label="Risky redesign vs SEO-safe redesign">
        <article class="wr-box">
          <small>Risky launch</small>
          <h2>Delete old URLs and overwrite working text</h2>
          <p>Old service pages return 404 errors, Google drops hard-won local rankings, and forms break silently after launch.</p>
        </article>
        <article class="wr-box wr-box--safe">
          <small>MarcoSEO launch</small>
          <h2>Keep winning addresses and map 301 redirects</h2>
          <p>Every ranking URL is preserved or forwarded 1-to-1 per ${out("https://developers.google.com/search/docs/crawling-indexing/301-redirects", "Google's redirect rules")}, while the layout and booking steps get simpler.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wr-chk-h">
    <div class="wrap">
      <h2 id="wr-chk-h" class="rise"><span>Pre-launch redesign safety checklist</span></h2>
      <p class="lead">Tick off what your current launch plan already covers before touching DNS.</p>
      <div class="wr-check-box">
        <div class="wr-list">
          ${CHECKS.map((c, i) => `<label class="wr-item"><input type="checkbox"><span>${c}</span></label>`).join("")}
        </div>
        <div class="wr-score" id="wr-score" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wr-plan-h">
    <div class="wrap wr-media">
      <figure class="wr-photo">
        <img src="assets/services/website-redesign.jpg" width="1200" height="675" alt="Architectural blueprints and drafting pencils laid out on a table" loading="lazy">
        <figcaption>Just like remodeling a house, check the load-bearing walls before swinging a hammer. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="wr-plan-h" class="rise"><span>What changes vs. what stays locked</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">A good redesign removes visual clutter, slow plugins and confusing menus while locking down the URLs, <a href="website-speed-optimization.html">fast Core Web Vitals</a>, <a href="ada-accessibility.html">accessible code</a> and local proof that already convert callers.</p>
      </div>
    </div>

    <div class="wrap wr-keep">
      <div>
        <h3>What we keep or forward</h3>
        <ul>
          <li>Every page receiving organic impressions or backlinks</li>
          <li>Exact business name, address, phone and license numbers</li>
          <li>Verified customer reviews and real project photography</li>
        </ul>
      </div>
      <div>
        <h3>What we replace or clean up</h3>
        <ul>
          <li>Slow carousels, pop-ups and bloated third-party scripts</li>
          <li>Mobile layouts that hide your phone number or wrap menus</li>
          <li>Dead contact forms replaced by <a href="booking-scheduling.html">live scheduling</a></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Website redesign questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("website-redesign").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
