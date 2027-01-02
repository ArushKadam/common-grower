// Website Maintenance & Hosting service page (website-maintenance.html)
// Main searches: "website maintenance and hosting for small business", "managed small business website hosting"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("wm-form");
  const outBox = document.getElementById("wm-out");
  if (!f || !outBox) return;
  const draw = () => {
    const stack = f.stack.value;
    const backup = f.backup.value;
    const tips = {
      static: "Static HTML/CSS/JS hosting on a global CDN eliminates database hacks and plugin conflicts.",
      wp: "WordPress sites need staged plugin updates, PHP version monitoring and strict login protection.",
      shopify: "Shopify handles server patching, so maintenance focuses on theme backups and pruning unused app scripts."
    };
    const bNote = backup === "none" ? "Priority one: set up automated off-site backups before making any edits." : "Verify a restore test every quarter so backups actually work when needed.";
    outBox.innerHTML = `<h3>Recommended care plan</h3><p>${tips[stack]}</p><p>${bNote}</p>`;
  };
  f.addEventListener("change", draw);
  draw();
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Why does a small business website need maintenance?", `Expired SSL certificates, silently broken contact forms, outdated PHP versions and abandoned plugins knock local sites offline without warning.`],
    ["What kind of hosting do you recommend?", `For brochure and local service sites like marcoseo.com, we prefer fast static/edge hosting (Vercel or Cloudflare) with zero fragile databases to patch.`],
    ["Do you still maintain existing WordPress sites?", `Yes. If you already run WordPress and want clean backups, plugin updates, uptime alerts and form checks without rebuilding yet, we handle that too.`],
    ["Who owns the hosting and domain billing?", `You keep your registrar and hosting accounts under your own email. We stay added as an authorized collaborator so you are never locked out.`],
    ["How is maintenance priced?", `Ongoing hosting care and form/uptime monitoring are quoted based on whether your site is static, WordPress or multi-app.`]
  ];

  const url = "https://marcoseo.com/website-maintenance.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Website Maintenance & Hosting", serviceType: "Website uptime monitoring, SSL, backups, security patching and edge hosting", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Website Maintenance & Hosting for Small Businesses | MarcoSEO",
    "Keep HTTPS, contact forms, backups and fast edge hosting running quietly so leads never hit a broken page.",
    "Website Maintenance & Hosting | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/website-maintenance.jpg"
  ) + nav("website-maintenance") + `
<main id="main" class="wm">
  <section class="wm-hero">
    <div class="wrap">
      <div class="wm-top">
        <h1>Website maintenance and hosting that keeps forms and phones working.</h1>
        <p>An expired certificate or a broken contact form loses customers, and you may not notice for weeks. MarcoSEO looks after your hosting, backs up your site every week and checks that it is online.</p>
        <div class="wm-acts">
          <a class="btn btn--primary btn--big" href="book.html?service=maintenance">${CTA}</a>
          <a href="website-speed-optimization.html">Check speed optimization</a>
        </div>
      </div>

      <div class="wm-bar" aria-label="Core site health items monitored">
        <div class="wm-stat"><small>TLS / HTTPS</small><b>Auto-renewing SSL</b></div>
        <div class="wm-stat"><small>Lead forms</small><b>Monthly test sends</b></div>
        <div class="wm-stat"><small>Recovery</small><b>Versioned backups</b></div>
        <div class="wm-stat"><small>Security</small><b>Zero stale plugins</b></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wm-why-h">
    <div class="wrap wm-media">
      <figure class="wm-photo">
        <img src="assets/services/website-maintenance.jpg" width="1200" height="675" alt="Organized network switch rack with neat grey and orange patch cables" loading="eager">
        <figcaption>Quiet, tidy infrastructure prevents midnight outages. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="wm-why-h" class="rise"><span>Security and backups come before shiny plugins</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">${out("https://www.cisa.gov/cyber-guidance-small-businesses", "CISA's advice for small businesses")} asks for multifactor sign-in (a second step, such as a code on your phone) and for backups that you test. We put sign-ins and backups first, and remove software your site no longer uses.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wm-chk-h">
    <div class="wrap">
      <h2 id="wm-chk-h" class="rise"><span>Check what your current site setup needs</span></h2>
      <div class="wm-risk">
        <form id="wm-form" class="wm-form">
          <label for="wm-stack">What runs your website today</label>
          <select id="wm-stack" name="stack">
            <option value="static">Static HTML / modern edge site</option>
            <option value="wp">WordPress with themes and plugins</option>
            <option value="shopify">Shopify retail storefront</option>
          </select>
          <label for="wm-backup">Current backup routine</label>
          <select id="wm-backup" name="backup">
            <option value="none">Not sure or no off-site backup</option>
            <option value="auto">Automated daily or Git backups</option>
          </select>
        </form>
        <div id="wm-out" class="wm-out" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wm-free-h">
    <div class="wrap">
      <h2 id="wm-free-h" class="rise"><span>Three checks you can run today for free</span></h2>
      <div class="wm-cadence">
        <article class="wm-card"><span>Your form</span><h3>Send yourself a test</h3><p>Fill in your own contact form from your phone. Make sure the message arrives, and look in the spam folder. Then tap your phone number and see that it calls.</p></article>
        <article class="wm-card"><span>Your domain</span><h3>Find out who holds it</h3><p>Sign in where your web address is registered. The account should use your email. Turn on auto-renew and check that the card on file has not expired.</p></article>
        <article class="wm-card"><span>Your way back</span><h3>Ask for the last backup</h3><p>Ask whoever runs your site when the last backup was made, where it is kept and when someone last restored from it. A backup nobody has tried may not work.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="wm-cad-h">
    <div class="wrap">
      <h2 id="wm-cad-h" class="rise"><span>Our maintenance schedule</span></h2>
      <div class="wm-cadence">
        <article class="wm-card"><span>Continuous</span><h3>Uptime &amp; DNS watch</h3><p>Catch SSL renewals, DNS drift and 500 server errors before customers see a warning screen.</p></article>
        <article class="wm-card"><span>Monthly</span><h3>Form &amp; link tests</h3><p>Submit a test inquiry across your <a href="web-design.html">website pages</a> and <a href="booking-scheduling.html">booking calendar</a>, verify tap-to-call buttons on phones and check Search Console crawl errors.</p></article>
        <article class="wm-card"><span>Quarterly</span><h3>Cleanup &amp; restores</h3><p>Remove obsolete tracking pixels, verify backup restores and audit third-party embed load times.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Maintenance and hosting questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("website-maintenance").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
