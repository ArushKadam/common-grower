// North Bay and Solano SEO location page (north-bay-and-solano-seo.html)
// Main searches: "north bay seo", "solano county local seo", "marin sonoma napa marketing".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("nb-form"), outBox = document.getElementById("nb-out");
  if (!f || !outBox) return;
  const run = () => {
    const bridges = Number(f.bridges.value) || 0;
    const ticket = Math.max(100, Math.min(30000, Number(f.ticket.value) || 800));
    if (bridges === 0) {
      outBox.innerHTML = `<h4>One county page is enough to start</h4><p>You cross no toll bridges, so build your home county first. Add a county only when you can send a crew there on a set day.</p>`;
    } else if (bridges >= 2 && ticket < 1200) {
      outBox.innerHTML = `<h4>Keep calls on your side of the bridge</h4><p>At a $${ticket.toLocaleString("en-US")} job size, crossing two or more toll bridges can eat the profit. Focus SEO on your home county plus one adjacent corridor.</p>`;
    } else {
      outBox.innerHTML = `<h4>Cross-county page with clear travel rules</h4><p>At a $${ticket.toLocaleString("en-US")} job size, check drive time and tolls before adding county pages. State the minimum job size and days you can send a crew.</p>`;
    }
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/north-bay-and-solano-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "North Bay and Solano SEO Services", serviceType: "Local SEO and AEO across Marin, Sonoma, Napa, and Solano counties", url, areaServed: { "@type": "Place", name: "North Bay and Solano County" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "North Bay and Solano SEO | MarcoSEO",
    "North Bay and Solano SEO across Marin, Sonoma, Napa, and Solano counties: toll bridge travel rules, storm calls, and US-101 and I-80 routes.",
    "North Bay and Solano SEO built around real county distances",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("north-bay-and-solano-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>North Bay and Solano SEO built around real county miles.</h1>
        <p>A job across a toll bridge costs you more than one down the road. Split your coverage map into the routes you already drive, such as US-101 west of the bay and I-80 through Solano. Quote bridge work on its own terms.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="rio-vista-seo.html">See Rio Vista SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="nb-f-h">
        <div class="lc-panel__head">
          <h2 id="nb-f-h">Bridge and job size check</h2>
          <p>A rough example of when cross-bridge work is worth a page. The $1,200 cutoff is our made-up rule of thumb.</p>
        </div>
        <form class="lc-form" id="nb-form">
          <div class="lc-form__row">
            <div><label for="nb-br">Toll bridges crossed</label><select id="nb-br" name="bridges"><option value="0">0 (stay in home county)</option><option value="1">1 bridge crossing</option><option value="2">2+ crossings</option></select></div>
            <div><label for="nb-tk">Average job invoice ($)</label><input id="nb-tk" name="ticket" type="number" min="100" step="50" value="850"></div>
          </div>
          <div class="lc-out lc-out--next" id="nb-out" aria-live="polite"></div>
        </form>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="nb-dl-h">
    <div class="wrap">
      <h2 id="nb-dl-h" class="rise"><span>Two main routes to plan around</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>Solano I-80 corridor</dt>
          <dd>Write out your Solano route from Vallejo to Fairfield and Vacaville along I-80. Treat Benicia access and visits to <a href="rio-vista-seo.html">Rio Vista</a> as separate dispatch questions.</dd>
        </div>
        <div>
          <dt>Marin and Sonoma on US-101</dt>
          <dd>If you work along US-101 from San Rafael to Santa Rosa, book that corridor together. Give cross-bridge work its own minimum or service day.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="nb-det-h">
    <div class="wrap">
      <h2 id="nb-det-h" class="rise"><span>Storm calls and plan prices</span></h2>
      <div class="lc-details">
        <details open>
          <summary>What should your page say during winter storms?</summary>
          <p>For Sonoma County jobs, check ${out("https://socoemergency.org/", "SoCoEmergency")} when customers ask about storm access. Post which calls your crew can take and when you will reply.</p>
        </details>
        <details>
          <summary>What do MarcoSEO plans cost across North Bay and Solano?</summary>
          <p>Starter is $${low} a month (plus ${fee}). Growth adds AEO (help getting named by tools like ChatGPT) and a 24/7 AI receptionist. Dominate is $${high} a month plus setup and ad spend, with ad management and city exclusivity.</p>
        </details>
      </div>
      <div class="lc-cols2">
        <article class="lc-card">
          <h3>Also serving the rest of the Bay Area?</h3>
          <p>Compare <a href="bay-area-seo.html">Bay Area SEO</a> to decide which areas need their own page.</p>
        </article>
        <article class="lc-card">
          <h3>Calls you miss on the job</h3>
          <p>Use <a href="missed-call-text-back.html">missed-call text-back</a> so a caller gets a reply while you are driving or on a job.</p>
        </article>
      </div>
    </div>
  </section>
</main>
` + end() + foot("north-bay-and-solano-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
