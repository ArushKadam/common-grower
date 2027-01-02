// Google Review Management service page (review-management.html)
// Main searches: "google review management service", "review management for local business"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SCENARIOS = {
  ask: {
    tag: "Post-job SMS ask (compliant)",
    text: (biz) => `Hi, thanks for trusting ${biz} with your job today. If you have 30 seconds, would you share an honest Google review here? https://g.page/r/example-review-link`,
    rule: "Ask every customer neutrally without filtering unhappy customers out or offering discounts for stars."
  },
  five: {
    tag: "Calm 5-star reply",
    text: (biz) => `Thank you for the feedback and for having our crew at ${biz} out. We appreciate your trust and are here anytime you need help again.`,
    rule: "Keep medical or sensitive details out of public replies, especially for clinics and home visits."
  },
  mixed: {
    tag: "3-star mixed review reply",
    text: (biz) => `Thank you for letting us know what felt rushed on scheduling. At ${biz}, we want the whole visit to feel straightforward. Please call our shop manager so we can look at your ticket.`,
    rule: "Future buyers read how you handle an imperfect score. Stay polite, specific and brief."
  },
  one: {
    tag: "1-star unfair or upset review",
    text: (biz) => `We take every concern at ${biz} seriously, and we do not have a matching job under this name. Please call our office with your invoice number so we can review what happened.`,
    rule: "Never argue online. Check whether the review violates Google's spam or off-topic rules before flagging."
  }
};

const PAGE_JS = () => {
  const f = document.getElementById("rv-form");
  const tagEl = document.getElementById("rv-tag");
  const txtEl = document.getElementById("rv-txt");
  const ruleEl = document.getElementById("rv-rule");
  const copyBtn = document.getElementById("rv-copy");
  if (!f || !tagEl || !txtEl || !ruleEl || !copyBtn) return;

  const templates = {
    ask: { tag: "Post-job SMS ask (compliant)", tpl: "Hi, thanks for trusting {BIZ} with your job today. If you have 30 seconds, would you share an honest Google review here? https://g.page/r/example-review-link", rule: "Ask every customer neutrally without filtering unhappy customers out or offering discounts for stars." },
    five: { tag: "Calm 5-star reply", tpl: "Thank you for the feedback and for having our crew at {BIZ} out. We appreciate your trust and are here anytime you need help again.", rule: "Keep medical or sensitive details out of public replies, especially for clinics and home visits." },
    mixed: { tag: "3-star mixed review reply", tpl: "Thank you for letting us know what felt rushed on scheduling. At {BIZ}, we want the whole visit to feel straightforward. Please call our shop manager so we can look at your ticket.", rule: "Future buyers read how you handle an imperfect score. Stay polite, specific and brief." },
    one: { tag: "1-star unfair or upset review", tpl: "We take every concern at {BIZ} seriously, and we do not have a matching job under this name. Please call our office with your invoice number so we can review what happened.", rule: "Never argue online. Check whether the review violates Google's spam or off-topic rules before flagging." }
  };

  const render = () => {
    const key = f.kind.value;
    const biz = f.biz.value.trim() || "Oakridge Service Co.";
    const item = templates[key];
    tagEl.textContent = item.tag;
    txtEl.textContent = item.tpl.replace("{BIZ}", biz);
    ruleEl.textContent = item.rule;
    copyBtn.textContent = "Copy wording";
  };

  f.addEventListener("input", render);
  f.addEventListener("submit", (e) => e.preventDefault());
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(txtEl.textContent);
      copyBtn.textContent = "Copied";
    } catch {
      copyBtn.textContent = "Select and copy above";
    }
  });
  render();
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const growth = plan("growth"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const mid = now(growth), high = now(dominate);
  if (!growth.list.some((x) => x.includes("Review engine for Google"))) {
    throw Error("review-management.js: Growth plan missing Review engine line");
  }

  const FAQ = [
    ["What does review management cost at MarcoSEO?", `Our automated Google review engine and Yelp badge tracking come inside our Growth ($${mid} a month) and Dominate ($${high} a month) plans. <a href="index.html#pricing">See full plan features</a>.`],
    ["Can I filter unhappy customers away from Google before asking?", `No. That is called review gating, and both Google's policies and ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms", "FTC review guidance")} prohibit suppressing negative reviews or selectively blocking unhappy buyers.`],
    ["Can I offer a $25 gift card for a five-star review?", `No. ${out("https://support.google.com/business/answer/3474122?hl=en", "Google prohibits offering discounts or gifts for reviews")}, and ${out("https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465", "FTC Rule 16 CFR Part 465")} bans fake or deceptive review incentives.`],
    ["Can you remove an unfair 1-star review for me?", `Only Google removes reviews, and only when they break ${out("https://support.google.com/contributionpolicy/answer/7400114?hl=en", "Google's prohibited content rules")} such as spam, hate speech or fake impersonation. See our <a href="remove-google-review.html">bad review removal guide</a>.`],
    ["Do you write replies for us?", `Yes, we draft calm replies you can approve, or post them under agreed rules without making claims about private client details.`]
  ];

  const url = "https://marcoseo.com/review-management.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Google Review Management Service", serviceType: "Automated review requests, monitoring and policy-safe responses", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Google Review Management for Local Businesses | MarcoSEO",
    "Ask every customer cleanly right after the job, write FTC-safe replies and avoid review-gating traps. Try our free reply generator.",
    "Review Systems & Management | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/review-management.jpg"
  ) + nav("review-management") + `
<main id="main" class="rv">
  <section class="rv-hero">
    <div class="wrap">
      <div class="rv-banner">
        <div>
          <h1>Ask every customer for a review without awkward follow-ups or rule traps.</h1>
          <p>Happy customers often forget to leave a review. MarcoSEO sets up a text that asks after each job, and writes calm replies on <a href="google-business-profile.html">Google and Yelp</a>. Everyone gets the same ask, happy or not.</p>
          <div class="rv-banner__acts">
            <a class="btn btn--primary btn--big" href="book.html?service=reviews">${CTA}</a>
            <a href="google-reviews-not-showing.html">Why are reviews missing?</a>
          </div>
        </div>
        <figure class="rv-photo">
          <img src="assets/services/review-management.jpg" width="1200" height="675" alt="Small shop team member speaking warmly with a customer holding a phone at the counter" loading="eager">
          <figcaption>Asking right while the job is fresh gets more honest reviews. Editorial photo, not a MarcoSEO client.</figcaption>
        </figure>
      </div>

      <div class="rv-flow" aria-label="Three steps after every finished job">
        <article class="rv-node"><span>Step 1</span><h2>Job closes cleanly</h2><p>Pair review texts with <a href="missed-call-text-back.html">fast lead follow-up</a> and send the short review link while the repair or install is still top of mind, not three weeks later.</p></article>
        <article class="rv-node"><span>Step 2</span><h2>One tap straight to Google</h2><p>Your text opens your exact Google review box in one tap with zero login hurdles or gating surveys.</p></article>
        <article class="rv-node"><span>Step 3</span><h2>Calm reply in 48 hours</h2><p>Thank happy customers briefly and answer tough feedback calmly so future callers trust how you run work.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="rv-gen-h">
    <div class="wrap">
      <h2 id="rv-gen-h" class="rise"><span>Write a policy-safe ask or review reply free</span></h2>
      <p class="lead">Pick a situation and type your shop name to get clean wording you can copy today.</p>
      <div class="rv-gen">
        <form id="rv-form" class="rv-ctrl" novalidate>
          <label for="rv-kind">Situation</label>
          <select id="rv-kind" name="kind">
            <option value="ask">Post-job text asking for a review</option>
            <option value="five">Reply to a 5-star review</option>
            <option value="mixed">Reply to a 3-star mixed review</option>
            <option value="one">Reply to an unfair 1-star review</option>
          </select>
          <label for="rv-biz">Your business name</label>
          <input id="rv-biz" name="biz" type="text" maxlength="60" placeholder="Oakridge Service Co.">
        </form>
        <div class="rv-out" aria-live="polite">
          <span class="rv-out__tag" id="rv-tag">${SCENARIOS.ask.tag}</span>
          <p class="rv-out__txt" id="rv-txt">${SCENARIOS.ask.text("Oakridge Service Co.")}</p>
          <p class="rv-out__rule" id="rv-rule">${SCENARIOS.ask.rule}</p>
          <button id="rv-copy" type="button" class="btn btn--primary">Copy wording</button>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="rv-rem-h">
    <div class="wrap">
      <h2 id="rv-rem-h" class="rise"><span>What Google removes vs. what stays</span></h2>
      <p class="lead">Before paying anyone promising guaranteed deletion, check Google's real line.</p>
      <div class="rv-table-wrap" tabindex="0" role="region" aria-label="Which reviews Google removes, and what to do instead">
        <table class="rv-table">
          <thead>
            <tr><th>Situation</th><th>Does Google remove it?</th><th>What to do instead</th></tr>
          </thead>
          <tbody>
            <tr><td><b>Spam, bot blasts or competitor attacks</b></td><td>Often yes, when clearly off-topic or fake</td><td>Flag through Google's review management tool and document evidence</td></tr>
            <tr><td><b>Profanity, slurs or private personal info</b></td><td>Yes, under prohibited content rules</td><td>Report once and escalate with a case ID if rejected</td></tr>
            <tr><td><b>Unhappy price or scheduling dispute</b></td><td>No, Google treats opinion and price disputes as valid</td><td>Post one calm factual reply, then keep earning fresh honest reviews</td></tr>
            <tr><td><b>Former employee or clear conflict of interest</b></td><td>Often yes, when verifiable</td><td>Submit an appeal showing conflict under Google policy</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="rv-safe-h">
    <div class="wrap">
      <h2 id="rv-safe-h" class="rise"><span>Four rules that protect your Google profile</span></h2>
      <div class="rv-rules">
        <article class="rv-rule"><h3>Never buy or swap reviews</h3><p>Bought reviews get swept in batch removals and can suspend your entire listing under ${out("https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465", "FTC 16 CFR Part 465")}.</p></article>
        <article class="rv-rule"><h3>Steady weekly pace beats bursts</h3><p>Asking two customers every week builds natural trust without looking like an overnight campaign.</p></article>
        <article class="rv-rule"><h3>Skip in-shop review kiosks</h3><p>Multiple reviews submitted from your office Wi-Fi often trigger Google's automated spam filters.</p></article>
        <article class="rv-rule"><h3>Leave out incentives</h3><p>No discounts, raffle entries or free upgrades for stars. Ask plainly because honest feedback helps neighbors choose.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Review management questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("review-management").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
