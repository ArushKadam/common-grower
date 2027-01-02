// SaaS & App Development service page (saas-app-development.html)
// Main searches: "custom app development for service businesses", "instant quote calculator and saas build"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const SCOPES = {
  quote: {
    title: "Instant quote & job estimator tool",
    summary: "Interactive pricing calculator embedded directly on your service pages so homeowners self-qualify before calling.",
    stack: ["Your sizes, tiers and prices built into the page", "Leads go straight into your booking calendar", "No monthly fee for each person who uses it"]
  },
  portal: {
    title: "Customer portal & job status app",
    summary: "Simple web app where repeat clients check invoices, warranty history, service photos and upcoming maintenance dates.",
    stack: ["Authenticated login with strict access rules", "A real database behind it", "Works on phones and can be added to the home screen"]
  },
  internal: {
    title: "Internal crew dispatch or SEO workflow tool",
    summary: "Custom internal software built when off-the-shelf CRMs force your crew through ten extra clicks.",
    stack: ["Each person sees only what their job needs, and changes are logged", "Connects to your calendar and text messages", "Full source code repository owned by you"]
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".sa-tabs button")];
  const box = document.getElementById("sa-panel");
  if (!btns.length || !box) return;
  const scopes = JSON.parse(box.dataset.scopes);
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const s = scopes[b.dataset.sc];
    box.innerHTML = `<h2>${s.title}</h2><p>${s.summary}</p><ul>${s.stack.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Should we buy existing software or build a custom app?", `Always buy an off-the-shelf calendar or CRM when one fits 80% of your workflow. Build custom software only for unique quote calculators, customer portals or tools that save real crew hours.`],
    ["What security practices do you follow for web apps?", `Authentication, input validation, least-privilege tokens and server-side checks follow the ${out("https://owasp.org/www-project-top-ten/", "OWASP Top 10")} baseline, with secrets kept off client code.`],
    ["Do we own the Git repository and source code?", `Yes. Everything lives in your GitHub organization or private repo with clear documentation so any developer can maintain it later.`],
    ["Can you build interactive instant-quote tools for our website?", `Yes. Instant quote tools are included on Dominate plans or scoped standalone for trades like roofing, detailing, solar and remodeling.`],
    ["How is custom app or SaaS development priced?", `After a scoping call, we break the build into small milestones with fixed deliverables before writing code.`]
  ];

  const url = "https://marcoseo.com/saas-app-development.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "SaaS & App Development", serviceType: "Custom web applications, instant quote tools and small-business portals", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const s0 = SCOPES.quote;

  return head(
    "SaaS & Custom Web App Development | MarcoSEO",
    "Practical custom web apps, instant quote tools and client portals built cleanly with full source ownership and no bloat.",
    "SaaS & App Development | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/saas-app-development.jpg"
  ) + nav("saas-app-development") + `
<main id="main" class="sa">
  <section class="sa-hero">
    <div class="wrap sa-hero__grid">
      <div>
        <h1>Custom web apps and quote tools built for real daily workflows.</h1>
        <p class="sa-hero__sub">Your spreadsheet keeps breaking, or an app charges you per person for things you never open. MarcoSEO builds the tool you need, such as an instant quote calculator. You own it.</p>
        <div class="sa-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=saas">${CTA}</a>
          <a href="seo-dashboard.html">See our lead dashboard</a>
        </div>
      </div>
      <div class="sa-scope">
        <div class="sa-tabs" role="group" aria-label="Select app type">
          <button type="button" aria-pressed="true" data-sc="quote">Quote tool</button>
          <button type="button" aria-pressed="false" data-sc="portal">Client portal</button>
          <button type="button" aria-pressed="false" data-sc="internal">Internal CRM tool</button>
        </div>
        <div class="sa-panel" id="sa-panel" data-scopes='${escAttr(SCOPES)}' aria-live="polite">
          <h2>${s0.title}</h2>
          <p>${s0.summary}</p>
          <ul>${s0.stack.map((x) => `<li>${x}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sa-how-h">
    <div class="wrap sa-media">
      <figure class="sa-photo">
        <img src="assets/services/saas-app-development.jpg" width="1200" height="675" alt="Laptop displaying clean application code on a dark table" loading="eager">
        <figcaption>Ship the smallest tool that solves the real bottleneck first. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="sa-how-h" class="rise"><span>When to build custom vs. buy off the shelf</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">A CRM is the list that tracks each customer and job. SaaS means software people use online, often for a monthly fee. Never rebuild Google Calendar or QuickBooks from scratch. Custom code pays off when it links your field data, pricing math or ${out("https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps", "installable web workflows")} directly to <a href="booking-scheduling.html">online booking</a> and <a href="landing-page-design.html">conversion landing pages</a>.</p>
      </div>
    </div>

    <div class="wrap sa-two">
      <div class="sa-box">
        <h3>Good fits for custom build</h3>
        <ul>
          <li>Trade-specific instant quote estimators (square footage, linear feet, tiers)</li>
          <li>Lightweight customer portals for warranty and inspection records</li>
          <li>Internal lead routing or keyword planning tools built around your process</li>
        </ul>
      </div>
      <div class="sa-box">
        <h3>Better handled by existing software</h3>
        <ul>
          <li>Accounting, payroll and state tax filings</li>
          <li>Raw credit card vaulting (handled via Stripe Checkout, never custom forms)</li>
          <li>Standard email hosting or team chat</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>App development questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("saas-app-development").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
