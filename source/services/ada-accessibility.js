// ADA Website Accessibility service page (ada-accessibility.html)
// Main searches: "ada website accessibility remediation", "wcag 2.1 aa small business website"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const PAIRS = {
  good: {
    bg: "#1B1E22",
    fg: "#FFFFFF",
    sample: "Book a free consultation (16.7:1 contrast)",
    verdict: "Pass (WCAG AA requires 4.5:1 for normal text). Crisp graphite and white stays readable in bright sunlight and on low-vision screens."
  },
  tangerine: {
    bg: "#FF9254",
    fg: "#1B1E22",
    sample: "Book a free consultation (7.6:1 contrast)",
    verdict: "Pass (WCAG AA). Dark graphite text on warm tangerine clears contrast rules, while white text on the same tangerine fails."
  },
  fail: {
    bg: "#FF9254",
    fg: "#FFFFFF",
    sample: "Book a free consultation (2.2:1 contrast)",
    verdict: "Fail. White text on tangerine is far below 4.5:1. It is hard to read for people with low vision, and for anyone on a phone in the sun."
  }
};

const PAGE_JS = () => {
  const sel = document.getElementById("ada-pair");
  const sample = document.getElementById("ada-sample");
  const verdict = document.getElementById("ada-verdict");
  if (!sel || !sample || !verdict) return;
  const pairs = JSON.parse(sel.dataset.pairs);
  const draw = () => {
    const p = pairs[sel.value];
    sample.style.background = p.bg;
    sample.style.color = p.fg;
    sample.textContent = p.sample;
    verdict.textContent = p.verdict;
  };
  sel.addEventListener("change", draw);
  draw();
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Do one-line accessibility overlay widgets make a site compliant?", `No. Automated toolbar overlays leave missing form labels, keyboard traps and broken heading order untouched in your underlying HTML.`],
    ["What standard should a business website follow?", `${out("https://www.w3.org/TR/WCAG21/", "WCAG 2.1 Level AA")} is a sound target. The Justice Department made it ${out("https://www.ada.gov/resources/2024-03-08-web-rule/", "the rule for state and local government websites")} in 2024. Its ${out("https://www.ada.gov/resources/web-guidance/", "web guidance")} for businesses sets no detailed technical standard, and points to WCAG as helpful.`],
    ["Is MarcoSEO a law firm giving legal advice?", `No. We fix technical HTML, contrast, keyboard focus and alt text in your website code. Have an attorney review legal compliance questions for your industry.`],
    ["Does fixing accessibility help SEO too?", `Yes. Clean heading order, descriptive link text, labeled inputs and clear alt text make pages easier for both screen readers and search engines to understand, especially during a <a href="website-redesign.html">website redesign</a> or alongside <a href="website-maintenance.html">monthly maintenance</a>.`],
    ["How is accessibility work priced?", `Audits and code remediation are scoped by page count and template complexity after checking your live site.`]
  ];

  const url = "https://marcoseo.com/ada-accessibility.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "ADA Website Accessibility", serviceType: "WCAG 2.1 AA HTML, contrast, keyboard and form accessibility cleanup", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "ADA Website Accessibility & WCAG 2.1 AA Cleanup | MarcoSEO",
    "Fix real HTML, keyboard focus, contrast and form labels instead of adding an overlay widget. See which color pairs pass contrast.",
    "ADA Website Accessibility | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/ada-accessibility.jpg"
  ) + nav("ada-accessibility") + `
<main id="main" class="ada">
  <section class="ada-hero">
    <div class="wrap ada-hero__grid">
      <div>
        <h1>ADA website accessibility fixed in your real code, not with a bolt-on widget.</h1>
        <p class="ada-hero__sub">Some visitors cannot use a mouse. Some cannot read faint text. MarcoSEO fixes your website's code, to the WCAG 2.1 AA standard (the Web Content Accessibility Guidelines), so they can still read your hours and send a booking form.</p>
        <div class="ada-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=accessibility">${CTA}</a>
          <a href="web-design.html">See how we build accessible sites</a>
        </div>
      </div>
      <figure class="ada-photo">
        <img src="assets/services/ada-accessibility.jpg" width="1200" height="675" alt="Eyeglasses, pen and ruled notebook on a clean desk" loading="eager">
        <figcaption>Readable type, real labels and clear contrast help every customer. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ada-chk-h">
    <div class="wrap">
      <h2 id="ada-chk-h" class="rise"><span>See which color pairs pass contrast</span></h2>
      <p class="lead">Pick a button pairing to see why dark ink on tangerine passes while white on orange fails.</p>
      <div class="ada-chk">
        <div class="ada-ctrl">
          <label for="ada-pair">Button foreground and background</label>
          <select id="ada-pair" data-pairs='${escAttr(PAIRS)}'>
            <option value="good">White text on Graphite (#1B1E22)</option>
            <option value="tangerine">Graphite text on Tangerine (#FF9254)</option>
            <option value="fail">White text on Tangerine (#FF9254)</option>
          </select>
        </div>
        <div class="ada-preview" aria-live="polite">
          <div class="ada-sample" id="ada-sample"></div>
          <p id="ada-verdict"></p>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ada-fix-h">
    <div class="wrap">
      <h2 id="ada-fix-h" class="rise"><span>Four code fixes we apply on every audit</span></h2>
      <div class="ada-four">
        <article class="ada-item"><h3>1. Keyboard navigation &amp; focus rings</h3><p>Menus, modals, tabs and date pickers must open, move and close cleanly with Tab, Enter and Escape.</p></article>
        <article class="ada-item"><h3>2. Real labels &amp; error messages</h3><p>Every input gets a paired <code>&lt;label&gt;</code>, clear inline error messages and live status announcements for screen readers.</p></article>
        <article class="ada-item"><h3>3. Heading order &amp; landmarks</h3><p>One logical <code>&lt;h1&gt;</code> followed by ordered <code>&lt;h2&gt;</code> and <code>&lt;h3&gt;</code> sections inside semantic <code>&lt;main&gt;</code> and <code>&lt;nav&gt;</code> landmarks.</p></article>
        <article class="ada-item"><h3>4. Meaningful alt text &amp; tap targets</h3><p>Informative photos describe what they show, decorative icons use <code>aria-hidden="true"</code>, and buttons stay at least 44px tall.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Accessibility questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("ada-accessibility").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
