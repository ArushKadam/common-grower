// Live Lead & Revenue Dashboard service page (seo-dashboard.html)
// Main searches: "seo reporting dashboard for small business", "local seo lead tracking"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const CHANNELS = {
  all: [
    ["Leaking roof", "Nathan M.", "$2,400", "Google", "Booked Tue 2:00 PM", true],
    ["Storm repair", "Alex T.", "$4,500", "Yelp", "Booked Wed 8:30 AM", true],
    ["Chimney leak", "Dan R.", "$850", "ChatGPT", "Replying...", false],
    ["New gutters", "Maria S.", "$3,200", "Yelp", "New 2m ago", false],
    ["Skylight repair", "Jo P.", "$2,100", "ChatGPT", "Booked Fri 1:00 PM", true],
    ["Shingle replacement quote", "Carla V.", "$8,900", "Google", "Booked Thu 10:00 AM", true]
  ],
  Google: [
    ["Leaking roof", "Nathan M.", "$2,400", "Google", "Booked Tue 2:00 PM", true],
    ["Shingle replacement quote", "Carla V.", "$8,900", "Google", "Booked Thu 10:00 AM", true]
  ],
  Yelp: [
    ["Storm repair", "Alex T.", "$4,500", "Yelp", "Booked Wed 8:30 AM", true],
    ["New gutters", "Maria S.", "$3,200", "Yelp", "New 2m ago", false]
  ],
  ChatGPT: [
    ["Chimney leak", "Dan R.", "$850", "ChatGPT", "Replying...", false],
    ["Skylight repair", "Jo P.", "$2,100", "ChatGPT", "Booked Fri 1:00 PM", true]
  ]
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".db-filters button")];
  const rowsEl = document.getElementById("db-rows");
  const kpiEl = document.getElementById("db-kpi-count");
  const valEl = document.getElementById("db-kpi-val");
  if (btns.length && rowsEl && kpiEl && valEl) {
    const data = JSON.parse(rowsEl.dataset.channels);
    const draw = (key) => {
      const list = data[key] || data.all;
      const sum = list.reduce((acc, r) => acc + Number(r[2].replace(/[$,]/g, "")), 0);
      kpiEl.textContent = String(list.length);
      valEl.textContent = "$" + sum.toLocaleString("en-US");
      rowsEl.innerHTML = list.map(([job, who, val, ch, st, ok]) =>
        `<div class="db-row"><div><b>${job}</b><span>${who}</span></div><span>Channel: ${ch}</span><b>${val}</b><em class="db-status${ok ? " db-status--ok" : ""}">${st}</em></div>`
      ).join("");
    };
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      draw(b.dataset.ch);
    }));
  }

  const f = document.getElementById("db-calc-form");
  const outBox = document.getElementById("db-calc-out");
  if (f && outBox) {
    const calc = () => {
      const monthly = Number(f.plan.value);
      const profit = Number(f.profit.value);
      if (profit <= 0) {
        outBox.innerHTML = "<b>Enter a positive profit per job</b><p>Type what you keep from one job to see how many jobs cover the plan.</p>";
        return;
      }
      const jobs = Math.ceil(monthly / profit);
      const cpl = Math.round(monthly / Math.max(1, jobs * 2));
      outBox.innerHTML = `<b>${jobs} booked ${jobs === 1 ? "job" : "jobs"} a month covers the plan</b><p>At $${profit.toLocaleString("en-US")} profit per job, ${jobs} booked jobs pay back $${monthly.toLocaleString("en-US")} a month, not counting setup. If half of qualified inquiries book, that means roughly ${jobs * 2} tracked leads at about $${cpl} of plan fee per lead.</p>`;
    };
    f.addEventListener("input", calc);
    f.addEventListener("submit", (e) => e.preventDefault());
    calc();
  }
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const starter = plan("starter"), growth = plan("growth"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const low = now(starter), mid = now(growth), high = now(dominate);
  if (!starter.list.some((x) => x.includes("simple monthly dashboard"))) throw Error("seo-dashboard.js: Starter missing dashboard line");
  if (!growth.list.some((x) => x.includes("Live dashboard: calls, bookings and revenue"))) throw Error("seo-dashboard.js: Growth missing live dashboard line");

  const FAQ = [
    ["Which plans include the dashboard?", `Starter ($${low} a month) gives you a monthly report of calls, reviews and rankings. Growth ($${mid} a month) and Dominate ($${high} a month) turn on the live channel dashboard tracking calls, bookings and AI search visibility.`],
    ["What data does the dashboard read from Google?", `When you connect them, it reads Search Console queries and pages (${out("https://support.google.com/webmasters/answer/7576553?hl=en", "Performance report")}) plus Google Analytics 4 conversion events (${out("https://support.google.com/analytics/answer/12966437?hl=en", "GA4 key events")}). Read our <a href="privacy.html#fieldwork">Google data privacy details</a>.`],
    ["Are the sample numbers on this page real client results?", `No. Every customer name, job value and channel row on this page is made up to show how the dashboard organizes leads.`],
    ["Do I keep my Google Analytics and Search Console accounts?", `Yes. Everything stays under your own Google login so you never lose historical search or call data.`],
    ["Why do you track ChatGPT separately from Google?", `Because buyers ask AI tools directly without always clicking Google first. Knowing whether inquiries come from Google Maps, Yelp or AI prevents cutting channels that actually pay.`]
  ];

  const url = "https://marcoseo.com/seo-dashboard.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Live Lead & Revenue Dashboard", serviceType: "Local SEO call, booking and revenue attribution dashboard", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const rows0 = CHANNELS.all;
  const sum0 = rows0.reduce((acc, r) => acc + Number(r[2].replace(/[$,]/g, "")), 0);

  return head(
    "Live Lead & Revenue SEO Dashboard | MarcoSEO",
    "Stop reading confusing impression PDFs. Track Google Maps calls, Yelp inquiries, ChatGPT mentions and booked jobs in one plain dashboard.",
    "Live Lead & Revenue Dashboard | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/seo-dashboard.jpg"
  ) + nav("seo-dashboard") + `
<main id="main" class="db">
  <section class="db-hero">
    <div class="wrap">
      <div class="db-hero__head">
        <h1>An SEO dashboard for small businesses: calls, bookings and revenue.</h1>
        <div class="db-hero__side">
          <p>Did that money do anything? MarcoSEO puts your calls, bookings, reviews and AI search checks on one screen, so you can see what paid off. The live version comes with Growth and Dominate. Starter gets a monthly one.</p>
          <div class="db-hero__acts">
            <a class="btn btn--primary btn--big" href="book.html?service=dashboard">${CTA}</a>
            <a href="seo-cost-small-business.html">What SEO should pay back</a>
          </div>
        </div>
      </div>

      <div class="db-board" aria-label="Made-up interactive lead ledger">
        <div class="db-filters" role="group" aria-label="Filter leads by channel">
          <button type="button" aria-pressed="true" data-ch="all">All channels</button>
          <button type="button" aria-pressed="false" data-ch="Google">Google</button>
          <button type="button" aria-pressed="false" data-ch="Yelp">Yelp</button>
          <button type="button" aria-pressed="false" data-ch="ChatGPT">ChatGPT</button>
        </div>
        <div class="db-panel">
          <div class="db-kpis">
            <div><small>Inquiries (made up)</small><b id="db-kpi-count">${rows0.length}</b></div>
            <div><small>Job values (made up)</small><b id="db-kpi-val">$${sum0.toLocaleString("en-US")}</b></div>
            <div><small>Text-back speed (made up)</small><b>14s</b></div>
          </div>
          <div class="db-rows" id="db-rows" data-channels='${escAttr(CHANNELS)}' aria-live="polite">
            ${rows0.map(([job, who, val, ch, st, ok]) => `<div class="db-row"><div><b>${job}</b><span>${who}</span></div><span>Channel: ${ch}</span><b>${val}</b><em class="db-status${ok ? " db-status--ok" : ""}">${st}</em></div>`).join("")}
          </div>
        </div>
        <p class="db-cap">Made-up example rows showing how inquiries from Google, Yelp and ChatGPT sit side by side.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="db-van-h">
    <div class="wrap db-compare">
      <figure class="db-photo">
        <img src="assets/services/seo-dashboard.jpg" width="1200" height="675" alt="Laptop showing analytics charts on a desk" loading="lazy">
        <figcaption>Clear trend checks without wading through 40-page PDFs. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="db-van-h" class="rise"><span>Measure booked jobs, not empty impressions</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">A long report can be full of "impressions" (times a link was shown) to people two states away. A local shop only needs to know which pages brought real calls, how fast missed calls heard back and what those jobs are worth.</p>
      </div>
    </div>

    <div class="wrap db-cards">
      <article class="db-card db-card--bad">
        <h3>What a padded report can hide</h3>
        <ul>
          <li>National blog traffic that never books a local truck</li>
          <li>Combined "clicks" hiding branded searches for your own name</li>
          <li>Monthly screenshots with no way to see which channel paid back</li>
        </ul>
      </article>
      <article class="db-card">
        <h3>What your MarcoSEO dashboard tracks</h3>
        <ul>
          <li>Phone calls, <a href="missed-call-text-back.html">missed-call text threads</a> and <a href="booking-scheduling.html">calendar bookings</a></li>
          <li>Source breakdown across Google Maps, organic pages, Yelp and ChatGPT</li>
          <li>Review counts, top queries and pages losing ground month over month</li>
        </ul>
      </article>
    </div>
  </section>

  <section class="ruled" aria-labelledby="db-calc-h">
    <div class="wrap">
      <h2 id="db-calc-h" class="rise"><span>Check what one extra job is worth against your plan</span></h2>
      <p class="lead">Use your own job profit to see how many booked jobs cover the monthly fee.</p>
      <div class="db-calc">
        <form id="db-calc-form" novalidate>
          <label for="db-plan">MarcoSEO plan</label>
          <select id="db-plan" name="plan">
            <option value="${starter.price - SALE}">Starter ($${low}/mo today)</option>
            <option value="${growth.price - SALE}" selected>Growth ($${mid}/mo today)</option>
            <option value="${dominate.price - SALE}">Dominate ($${high}/mo today)</option>
          </select>
          <label for="db-profit">What you keep from one job, after parts and labor ($)</label>
          <input id="db-profit" name="profit" type="number" min="50" value="650">
        </form>
        <div id="db-calc-out" class="db-calc-out" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="db-own-h">
    <div class="wrap">
      <h2 id="db-own-h" class="rise"><span>You keep your accounts and data</span></h2>
      <div class="db-own">
        <article><h3>Your Google login</h3><p>Search Console and Google Analytics stay owned by your business email from day one.</p></article>
        <article><h3>Your history stays yours</h3><p>If you leave, your Google accounts and their history stay with you.</p></article>
        <article><h3>Read-only data respect</h3><p>Authorized Google data is never sold or shared with advertisers, per our <a href="privacy.html#fieldwork">privacy policy</a>.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Dashboard questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("seo-dashboard").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
