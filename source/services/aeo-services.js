// Answer Engine Optimization (AEO) service page (aeo-services.html)
// Main searches: "answer engine optimization services", "aeo agency", "aeo services"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const FANOUT = [
  {
    id: "emergency",
    label: "Emergency call",
    prompt: "Who can fix a burst pipe tonight in Austin?",
    note: "An AI tool may look up several smaller things before it names anyone. For example:",
    subs: [
      ["24-hour dispatch hours", "Checks your site and Google Business Profile for real after-hours availability."],
      ["Emergency plumber pricing", "Looks for stated trip fees or after-hours rules instead of blank quote forms."],
      ["Verified customer reviews", "Reads recent review text for mentions of fast arrival and clean repairs."],
      ["Exact service match", "Checks for a dedicated page covering burst pipes and shutoff steps."]
    ]
  },
  {
    id: "cost",
    label: "Cost comparison",
    prompt: "How much does ceramic coating cost for an SUV?",
    note: "A page with clear price ranges, and what changes them, gives the tool something to quote:",
    subs: [
      ["Starting price vs. SUV range", "Needs clear dollar ranges in plain text, not buried inside an image or PDF."],
      ["What prep changes the bill", "Explains paint correction, single-stage polish and cure time in simple words."],
      ["Warranty conditions", "Cites real annual inspection terms instead of exaggerated lifetime claims."],
      ["Local shop proof", "Checks address, phone and real vehicle types serviced."]
    ]
  },
  {
    id: "trust",
    label: "Selecting a provider",
    prompt: "Best family dentist accepting Delta Dental near me",
    note: "If insurance and new-patient details are vague, an AI tool has less to go on:",
    subs: [
      ["Accepted insurance plans", "Needs carrier names written as real text on a dedicated page."],
      ["New patient availability", "Looks for clear exam steps, hours and online scheduling."],
      ["Clinic specialization", "Checks whether general cleanings, kids and emergencies are clearly listed."],
      ["Consistent directory signals", "Cross-checks Google, Yelp and site schema before suggesting a clinic."]
    ]
  },
  {
    id: "compare",
    label: "Repair vs. replace",
    prompt: "Should I repair or replace a 14-year-old AC unit?",
    note: "The answer is often advice first, then a local company:",
    subs: [
      ["Age and refrigerant facts", "A realistic lifespan and what the R-410A refrigerant change means are facts a tool can quote."],
      ["Honest repair cutoff", "Shows you tell homeowners when a repair still makes sense."],
      ["Local rebate or tax context", "Links to official federal or utility guidance where applicable."],
      ["Next-step booking clarity", "Clear inspection fee and diagnostic process turn readers into booked calls."]
    ]
  }
];

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".aeo-tabs button")];
  const promptEl = document.getElementById("aeo-f-prompt");
  const noteEl = document.getElementById("aeo-f-note");
  const gridEl = document.getElementById("aeo-f-grid");
  if (!btns.length || !promptEl || !noteEl || !gridEl) return;
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    promptEl.textContent = b.dataset.prompt;
    noteEl.textContent = b.dataset.note;
    const subs = JSON.parse(b.dataset.subs);
    gridEl.innerHTML = subs.map(([t, d]) => `<div class="aeo-fan__item"><b>${t}</b><span>${d}</span></div>`).join("");
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const growth = plan("growth"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const growthPrice = now(growth), high = now(dominate);
  if (!growth.list.some((x) => x.includes("AEO: schema, FAQs, llms.txt"))) {
    throw Error("aeo-services.js: Growth plan missing AEO line");
  }

  const FAQ = [
    ["What does AEO cost at MarcoSEO?", `Answer engine optimization is built into our Growth ($${growthPrice} a month) and Dominate ($${high} a month) plans, alongside local SEO, content and 24/7 follow-up. <a href="index.html#pricing">Compare all plans</a> on the home page.`],
    ["Can anyone guarantee my business shows up in ChatGPT?", `No. Nobody controls what ChatGPT, Perplexity or Google AI Overviews decide to mention. We make your pages, schema and business profiles easy for those tools to read and verify.`],
    ["Does Google need special AI markup for AI Overviews?", `No special AI tag exists. ${out("https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", "Google's AI features guide")} says you need no new AI files or special markup. The usual rules for helpful pages and indexing apply.`],
    ["What is llms.txt and does it help?", `It is a plain text directory file at the root of your site listing your key pages in clean words. Google Search ignores it, and most local businesses do not need one to show up. Our guide explains <a href="do-i-need-llms-txt.html">when an llms.txt file helps</a>.`],
    ["Is AEO separate from SEO?", `They build on the same base. AI tools regularly run web searches behind the scenes before answering, so clear local SEO pages feed both places.`]
  ];

  const url = "https://marcoseo.com/aeo-services.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Answer Engine Optimization (AEO)", serviceType: "AI search and answer engine optimization for local service businesses", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const f0 = FANOUT[0];

  return head(
    "Answer Engine Optimization (AEO) Services | MarcoSEO",
    "Get your local business understood and cited by ChatGPT and Google AI search. See how AI query fan-out works, test buyer prompts, and check your site free.",
    "Answer Engine Optimization (AEO) | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/aeo-services.jpg"
  ) + nav("aeo-services") + `
<main id="main" class="aeo">
  <section class="aeo-hero">
    <div class="wrap">
      <h1>Answer engine optimization for local businesses.</h1>
      <p class="aeo-hero__sub">People now ask ChatGPT and Google's AI who to call. MarcoSEO helps those tools check your facts, so they have a reason to name you. Nobody can promise they will.</p>
      <div class="aeo-hero__acts">
        <a class="btn btn--primary btn--big" href="book.html?service=aeo">${CTA}</a>
        <a href="rank-in-chatgpt.html">Read the free ChatGPT guide</a>
      </div>

      <div class="aeo-dual" aria-label="Made-up comparison of AI answers">
        <article class="aeo-win">
          <div class="aeo-win__top"><span>Site with clear AEO structure</span><span class="aeo-win__badge">Cited</span></div>
          <p class="aeo-win__q">"Who handles emergency roof leaks in San Ramon today?"</p>
          <p class="aeo-win__a"><b>Oakridge Roofing Co.</b> (made-up example) offers same-day leak tarping, posts clear diagnostic pricing on its leak repair page, and lists a verified state license.</p>
          <p class="aeo-win__why">What helps: answer-first headings, open crawler access and matching Service schema.</p>
        </article>
        <article class="aeo-win">
          <div class="aeo-win__top"><span>Typical vague contractor site</span><span class="aeo-win__badge aeo-win__badge--muted">Skipped</span></div>
          <p class="aeo-win__q">"Who handles emergency roof leaks in San Ramon today?"</p>
          <p class="aeo-win__a">Lists general residential slogans with no repair hours, no stated service cities and prices locked inside downloadable brochures.</p>
          <p class="aeo-win__why">What hurts: nothing concrete to quote, and key bots blocked by default firewall rules.</p>
        </article>
      </div>
      <p class="aeo-cap">Made-up comparison. Real AI answers vary, and a clear page does not guarantee a mention.</p>
    </div>
  </section>

  <section class="aeo-body ruled" aria-labelledby="aeo-def-h">
    <div class="wrap aeo-def">
      <div>
        <h2 id="aeo-def-h" class="rise"><span>What AEO services actually do</span></h2>
        <p>Answer engine optimization (AEO) organizes what your business sells, where you work and what it costs into direct passages that AI search tools can lift accurately alongside <a href="seo-content-writing.html">plain-spoken content writing</a>. It is not magic code or secret prompts.</p>
        <p>ChatGPT can search the web and show details about a business, and you can claim a profile through ${out("https://openai.com/business/businesses-in-chatgpt/", "OpenAI's Businesses in ChatGPT")}. If your best facts sit inside PDFs or vague slogans, the tool may quote a competitor who wrote plainly.</p>
        <p class="aeo-def__note">Workspace photo shows a typical desktop and phone research setup, not a MarcoSEO client.</p>
      </div>
      <div class="aeo-def__img">
        <img src="assets/services/aeo-services.jpg" width="1200" height="675" alt="Laptop and smartphone on a clean white studio desk" loading="lazy">
      </div>
    </div>
  </section>

  <section class="aeo-body ruled" aria-labelledby="aeo-fan-h">
    <div class="wrap">
      <h2 id="aeo-fan-h" class="rise"><span>See the hidden searches behind one AI question</span></h2>
      <p class="lead">AI tools can break one question into ${out("https://developers.google.com/search/docs/fundamentals/ai-optimization-guide", "several related searches")} before answering. Pick a made-up example to see what your pages should answer.</p>
      <div class="aeo-fan">
        <div class="aeo-tabs" role="group" aria-label="Pick buyer scenario">
          ${FANOUT.map((item, i) => `<button type="button" aria-pressed="${i === 0 ? "true" : "false"}" data-prompt="${item.prompt}" data-note="${item.note}" data-subs='${escAttr(item.subs)}'>${item.label}</button>`).join("")}
        </div>
        <div class="aeo-fan__panel" aria-live="polite">
          <p class="aeo-fan__prompt" id="aeo-f-prompt">${f0.prompt}</p>
          <p class="aeo-fan__sub" id="aeo-f-note">${f0.note}</p>
          <div class="aeo-fan__grid" id="aeo-f-grid">
            ${f0.subs.map(([t, d]) => `<div class="aeo-fan__item"><b>${t}</b><span>${d}</span></div>`).join("")}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="aeo-body ruled" aria-labelledby="aeo-work-h">
    <div class="wrap">
      <h2 id="aeo-work-h" class="rise"><span>Four layers we build into your site</span></h2>
      <div class="aeo-layers">
        <article class="aeo-layer"><small>Layer 1</small><h3>Answer-first prose</h3><p>Every heading opens with a two-sentence direct answer that makes sense even when lifted out alone.</p></article>
        <article class="aeo-layer"><small>Layer 2</small><h3>Matching JSON-LD</h3><p><a href="schema-markup-small-business.html">Service, Organization and LocalBusiness schema</a> that mirrors visible text without hidden or inflated claims.</p></article>
        <article class="aeo-layer"><small>Layer 3</small><h3>Bot access &amp; llms.txt</h3><p>Verify <a href="robots-txt-ai-crawlers.html">robots.txt welcomes search crawlers</a> like ${out("https://developers.openai.com/api/docs/bots", "OAI-SearchBot")}, plus check <a href="do-i-need-llms-txt.html">when an llms.txt index makes sense</a>.</p></article>
        <article class="aeo-layer"><small>Layer 4</small><h3>Primary-source proof</h3><p>Link claims about licenses, codes and warranties to official pages so your site reads as verifiable.</p></article>
      </div>
    </div>
  </section>

  <section class="aeo-body ruled" aria-labelledby="aeo-lim-h">
    <div class="wrap aeo-limits">
      <div>
        <h2 id="aeo-lim-h" class="rise"><span>Honest limits of AEO</span></h2>
        <p class="lead">Do not pay any agency that promises locked-in ChatGPT rankings. Here is what actually stays out of anyone's hands.</p>
      </div>
      <ul>
        <li><b>AI answers change week to week</b><span>The tools and the pages they search keep changing, so we track mentions over time and do not promise a permanent spot.</span></li>
        <li><b>Zero clicks when a question is simple</b><span>Basic definitions stay inside the chat box. Focus AEO on local hiring questions where the buyer still needs to call or book.</span></li>
        <li><b>Fits Growth and Dominate best</b><span>AEO works best once your core service pages and <a href="google-business-profile.html">Google Business Profile</a> are solid. That is why it sits in our Growth tier.</span></li>
      </ul>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>AEO questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("aeo-services").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
