// Blog & Content Writing service page (seo-content-writing.html)
// Main searches: "blog and content writing for small business", "local seo content writing services"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const SAMPLES = {
  ai: {
    btn: "Strip the vague fluff",
    label: "Generic template draft (before)",
    quote: "Our experienced professionals provide customized heating and cooling care designed around your home comfort priorities across every season.",
    why: "What goes wrong: zero real details about tonnage, ductwork or repair pricing. A homeowner could swap in any company name and not notice."
  },
  human: {
    btn: "Show generic AI draft",
    label: "MarcoSEO owner-voice rewrite (after)",
    quote: "When your AC blows warm air in July, we check the capacitor, refrigerant charge and static pressure first, then show you the repair price before turning a wrench.",
    why: "Why it converts: real parts, exact troubleshooting order, plain words and zero empty buzzwords."
  }
};

const PAGE_JS = () => {
  const btn = document.getElementById("cw-flip");
  const lbl = document.getElementById("cw-lbl");
  const q = document.getElementById("cw-quote");
  const why = document.getElementById("cw-why");
  if (btn && lbl && q && why) {
    let clean = false;
    const data = JSON.parse(btn.dataset.samples);
    btn.addEventListener("click", () => {
      clean = !clean;
      const s = clean ? data.human : data.ai;
      btn.setAttribute("aria-pressed", String(clean));
      btn.textContent = s.btn;
      lbl.textContent = s.label;
      q.textContent = s.quote;
      why.textContent = s.why;
    });
  }

  const tiers = [...document.querySelectorAll(".cw-tier")];
  const outBox = document.getElementById("cw-tier-out");
  if (tiers.length && outBox) {
    tiers.forEach((t) => t.addEventListener("click", () => {
      tiers.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
      outBox.innerHTML = `<b>${t.dataset.head}</b><p>${t.dataset.detail}</p>`;
    }));
  }
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const starter = plan("starter"), growth = plan("growth"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const low = now(starter), mid = now(growth), high = now(dominate);
  for (const [id, w] of [["starter", "2 articles a month"], ["growth", "6 articles a month"], ["dominate", "12 articles a month"]]) {
    if (!plan(id).list.some((x) => x.includes(w))) throw Error(`seo-content-writing.js: ${id} plan missing ${w}`);
  }

  const TIERS = [
    {
      name: "Starter",
      badge: `$${low}/mo`,
      summary: "5 service pages + 2 articles a month",
      head: "Starter keeps your five core job pages fresh and answers two buyer questions a month.",
      detail: "Best for smaller crews who need their main services written clearly and two plain-spoken guides a month without extra social posts."
    },
    {
      name: "Growth",
      badge: `$${mid}/mo`,
      summary: "City & service pages + 6 articles + 4 social posts/wk",
      head: "Growth builds out your service library and keeps four weekly social updates running.",
      detail: "Adds answer-first AEO rewrites, city-specific pages where rules differ, six monthly articles and four weekly social posts drawn from your real work."
    },
    {
      name: "Dominate",
      badge: `$${high}/mo`,
      summary: "12 articles + 4 short videos a month",
      head: "Dominate turns your job photos into twelve articles and four short videos every month.",
      detail: "Built for multi-truck shops competing in crowded metros that need steady guides, before-and-after short videos and link-worthy local resources."
    }
  ];

  const FAQ = [
    ["Does Google punish content drafted with AI?", `No, when it is genuinely helpful and checked for accuracy. ${out("https://developers.google.com/search/blog/2023/02/google-search-and-ai-content", "Google's guidance on AI content")} states it rewards quality regardless of how it is produced, while penalizing scaled low-effort pages.`],
    ["How do you stop my pages from sounding like a robot?", `We build a voice profile from how you actually explain jobs to customers, include real parts and permit rules, cite primary sources and strip AI filler phrases before anything goes live.`],
    ["Will you make up client stories or fake savings numbers?", `Never. Any example scenario is labelled as an example, and outside facts link directly to primary agencies, code books or manufacturers.`],
    ["Do I review pages before they publish?", `Yes. Drafts sit ready for your look over, and we only publish pages once facts about your hours, pricing and process are confirmed.`],
    ["What if I already have twenty old blog posts?", `We audit what brings impressions first, rewrite pages that earn clicks and merge thin overlapping posts before writing new ones.`]
  ];

  const url = "https://marcoseo.com/seo-content-writing.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Blog & Content Writing", serviceType: "Local service pages, guides and blog writing", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Blog & Content Writing for Local Businesses | MarcoSEO",
    "Local service pages, blog posts and buyer guides written in plain owner language, fact-checked against primary sources and scrubbed of generic filler.",
    "Blog & Content Writing | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/seo-content-writing.jpg"
  ) + nav("seo-content-writing") + `
<main id="main" class="cw">
  <section class="cw-hero">
    <div class="wrap">
      <div class="cw-hero__top">
        <h1>Blog posts and service pages written in your voice.</h1>
        <p class="cw-hero__sub">MarcoSEO provides blog and content writing for small business owners across the United States, turning your trade's real tools, prices and rules into pages built around <a href="local-seo.html">local SEO</a> and <a href="aeo-services.html">AI search clarity</a> instead of generic filler.</p>
        <div class="cw-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=content">${CTA}</a>
          <a href="guides.html">Read our live owner guides</a>
        </div>
      </div>

      <div class="cw-strip">
        <div class="cw-editor">
          <div class="cw-editor__bar">
            <span id="cw-lbl">${SAMPLES.ai.label}</span>
            <button id="cw-flip" class="cw-editor__btn" type="button" aria-pressed="false" data-samples='${escAttr(SAMPLES)}'>${SAMPLES.ai.btn}</button>
          </div>
          <p class="cw-editor__quote" id="cw-quote">${SAMPLES.ai.quote}</p>
          <p class="cw-editor__why" id="cw-why">${SAMPLES.ai.why}</p>
        </div>
        <figure class="cw-photo">
          <img src="assets/services/seo-content-writing.jpg" width="1200" height="675" alt="Open lined notebook and pen on a wooden desk" loading="eager">
          <figcaption>Good local pages start with real job notes. Editorial photo, not a MarcoSEO client.</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cw-cad-h">
    <div class="wrap">
      <h2 id="cw-cad-h" class="rise"><span>SEO content writing for small business teams at your pace</span></h2>
      <p class="lead">Our local SEO content writing services scale from five core pages to full monthly guides. Click a plan to see how many pages, articles and updates you get each month.</p>
      <div class="cw-cadence">
        ${TIERS.map((t, i) => `<button type="button" class="cw-tier" aria-pressed="${i === 0 ? "true" : "false"}" data-head="${t.head}" data-detail="${t.detail}"><small>${t.badge}</small><h3>${t.name}</h3><p>${t.summary}</p></button>`).join("")}
      </div>
      <div class="cw-tier-out" id="cw-tier-out" aria-live="polite">
        <b>${TIERS[0].head}</b>
        <p>${TIERS[0].detail}</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cw-pipe-h">
    <div class="wrap">
      <h2 id="cw-pipe-h" class="rise"><span>How every page gets built and checked</span></h2>
      <div class="cw-pipe">
        <article class="cw-step"><small>Step 1</small><h3>Find real buyer searches</h3><p>Check what customers actually type before hiring, using Search Console and Google results.</p></article>
        <article class="cw-step"><small>Step 2</small><h3>Pull real trade details</h3><p>Gather your pricing factors, dispatch window, state license and what makes a job tricky.</p></article>
        <article class="cw-step"><small>Step 3</small><h3>Draft answer-first copy</h3><p>Write short, clear sentences in plain English so visitors know what to do in five seconds.</p></article>
        <article class="cw-step"><small>Step 4</small><h3>Run the clean-text gate</h3><p>Verify every external link, remove hidden AI characters and check that no two pages read alike.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="cw-rule-h">
    <div class="wrap cw-rules">
      <div>
        <h2 id="cw-rule-h" class="rise"><span>Why Google skips generic mass posts</span></h2>
        <p class="lead">Publishing fifty thin template posts in an afternoon backfires. Here is what Google's ${out("https://developers.google.com/search/docs/fundamentals/creating-helpful-content", "people-first content guide")} rewards instead.</p>
      </div>
      <ul>
        <li><b>Real first-hand detail:</b> Explain what goes wrong on the job, what tools or permits apply and what a buyer should check before calling.</li>
        <li><b>Verified sources:</b> Link code, safety or tax-credit numbers to the agency that wrote them, opened on the day the page is drafted.</li>
        <li><b>Zero duplicate templates:</b> Never clone one skeleton across twenty trades or towns with only the noun swapped.</li>
        <li><b>Clear next steps:</b> Put your service area, honest fit rules and consultation link where a busy owner finds them fast.</li>
      </ul>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Content writing questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("seo-content-writing").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
