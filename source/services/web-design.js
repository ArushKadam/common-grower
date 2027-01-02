// Web Design & Development service page (web-design.html)
// Main searches: "web design for local service businesses", "small business website development"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const PARTS = [
  {
    id: "top",
    label: "1. Opening screen & phone CTA",
    title: "Tell visitors what you do and where in five seconds",
    desc: "Homeowners decide whether to stay or hit back almost immediately. Skip vague taglines and oversized slideshows.",
    bullets: ["One plain headline naming your service and region", "Tap-to-call button and one clear booking link above the fold", "Real phone number and hours visible without hunting"]
  },
  {
    id: "svcs",
    label: "2. Individual service pages",
    title: "One dedicated page per money-making job",
    desc: "A single bulleted Services page rarely ranks for specific repairs or installs.",
    bullets: ["Separate pages for emergency vs. planned jobs", "Clear explanation of what changes the price", "Honest fit rules so low-margin misfits self-filter"]
  },
  {
    id: "proof",
    label: "3. Licenses, photos & plain proof",
    title: "Verify your business before anyone fills out a form",
    desc: "Local callers check whether you are licensed, insured and truly nearby.",
    bullets: ["State contractor or clinic license number in readable text", "Real job photos instead of generic stock models", "Reviews and warranty details backed by honest terms"]
  },
  {
    id: "tech",
    label: "4. Clean HTML, speed & schema",
    title: "Built fast so Google and phones both read it easily",
    desc: "Heavy page builders load dozens of megabytes before showing a phone number.",
    bullets: ["Semantic HTML headings and mobile-first layout at 375px", "Clean canonical tags, XML sitemap and matching JSON-LD schema", "Zero locked proprietary builders holding your code hostage"]
  }
];

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".wd-parts button")];
  const box = document.getElementById("wd-detail");
  if (!btns.length || !box) return;
  const parts = JSON.parse(box.dataset.parts);
  btns.forEach((b, i) => b.addEventListener("click", () => {
    btns.forEach((x, n) => x.setAttribute("aria-pressed", String(n === i)));
    const p = parts[i];
    box.innerHTML = `<div><h2>${p.title}</h2><p style="margin-top:.6rem">${p.desc}</p></div><ul>${p.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const low = usd(plans.find((p) => p.id === "starter").price - SALE);

  const FAQ = [
    ["How much does web design and development cost at MarcoSEO?", `Monthly SEO and growth plans start at $${low} a month plus setup, while standalone custom website builds are quoted by page count and scope after a free 30-minute consultation.`],
    ["Do I own my website and domain when it launches?", `Yes. Your domain registrar, hosting repository, HTML/CSS code and Google accounts stay in your name from day one.`],
    ["Do you build on WordPress, custom static HTML, or Shopify?", `We match the stack to the job: fast static HTML/CSS/JS like this site for local service trades, or Shopify when you ship physical products.`],
    ["What if I already have a site that just needs better SEO?", `You may not need a full rebuild. See our <a href="website-redesign.html">website redesign page</a> or start with <a href="local-seo.html">local SEO</a> if your structure is sound.`],
    ["How long does a new service website take?", `Usually three to six weeks once your trade details, photos and service list are confirmed.`]
  ];

  const url = "https://marcoseo.com/web-design.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Web Design & Development", serviceType: "Fast, conversion-focused website design and development for local businesses", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const p0 = PARTS[0];

  return head(
    "Web Design & Development for Service Businesses | MarcoSEO",
    "Fast, clear websites built for phone calls and online bookings. Explore the four building blocks of a high-converting local service site.",
    "Web Design & Development | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/web-design.jpg"
  ) + nav("web-design") + `
<main id="main" class="wd">
  <section class="wd-hero">
    <div class="wrap">
      <h1>Web design that turns local searches into booked jobs.</h1>
      <p class="wd-hero__sub">A visitor should know what you do and where you do it in five seconds. MarcoSEO builds your site around that, with plain answers, a tap-to-call button and clean code Google can read.</p>
      <div class="wd-hero__acts">
        <a class="btn btn--primary btn--big" href="book.html?service=web-design">${CTA}</a>
        <a href="website-speed-optimization.html">See how we make pages fast</a>
      </div>

      <div class="wd-anatomy">
        <div class="wd-parts" role="group" aria-label="Explore local website sections">
          ${PARTS.map((p, i) => `<button type="button" aria-pressed="${i === 0 ? "true" : "false"}">${p.label}</button>`).join("")}
        </div>
        <div class="wd-detail" id="wd-detail" data-parts='${escAttr(PARTS)}' aria-live="polite">
          <div>
            <h2>${p0.title}</h2>
            <p style="margin-top:.6rem">${p0.desc}</p>
          </div>
          <ul>${p0.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wd-how-h">
    <div class="wrap wd-split">
      <div>
        <h2 id="wd-how-h" class="rise"><span>Built from real trade facts, not generic templates</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">Too many local service websites look identical because an agency dropped your logo into a bloated theme. We start with what callers actually ask and build clean pages that pass ${out("https://developers.google.com/search/docs/essentials", "Google Search Essentials")} and ${out("https://www.w3.org/WAI/fundamentals/accessibility-intro/", "accessibility fundamentals")}.</p>
      </div>
      <figure class="wd-photo">
        <img src="assets/services/web-design.jpg" width="1200" height="675" alt="Hand-drawn website wireframe layout sketches on white paper" loading="lazy">
        <figcaption>Structure comes before decoration so every visitor knows what to do next. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
    </div>

    <div class="wrap wd-table-wrap" tabindex="0" role="region" aria-label="Typical template site compared with a MarcoSEO custom build">
      <table class="wd-table">
        <thead>
          <tr><th>Decision</th><th>Typical template site</th><th>MarcoSEO custom build</th></tr>
        </thead>
        <tbody>
          <tr><td><b>Page weight &amp; speed</b></td><td>Slow page builders and unused plugin scripts</td><td>Lean HTML/CSS/JS tuned for mobile networks</td></tr>
          <tr><td><b>Service pages</b></td><td>One generic bullet list</td><td>Dedicated pages per profitable job with clear scope</td></tr>
          <tr><td><b>Lead capture</b></td><td>Email form only</td><td>Tap-to-call, plus online booking and missed-call text-back if your plan includes them</td></tr>
          <tr><td><b>Ownership</b></td><td>Locked inside agency hosting</td><td>Your domain, repository and Google accounts stay yours</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wd-own-h">
    <div class="wrap">
      <h2 id="wd-own-h" class="rise"><span>Included in every web build</span></h2>
      <div class="wd-own">
        <article><h3>Mobile-first 375px layout</h3><p>Built for phone screens first, with buttons big enough for a thumb and <a href="ada-accessibility.html">accessible code</a>. <a href="booking-scheduling.html">Online booking</a> and <a href="brand-identity-design.html">logo and brand work</a> can be added.</p></article>
        <article><h3>Clean SEO plumbing</h3><p>The behind-the-scenes labels Google reads: a sitemap, one main address for each page and <a href="schema-markup-small-business.html">schema markup</a>. Ongoing <a href="website-maintenance.html">maintenance</a> is quoted on its own.</p></article>
        <article><h3>Zero lock-in code</h3><p>Plain files and clean exports so you are never trapped on one proprietary builder.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Web design questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("web-design").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
