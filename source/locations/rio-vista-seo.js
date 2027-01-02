// Rio Vista SEO location page (rio-vista-seo.html)
// Main searches: "rio vista ca seo", "rio vista local seo", "marketing rio vista california".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const f = document.getElementById("rv-form"), outBox = document.getElementById("rv-out");
  if (!f || !outBox) return;
  const run = () => {
    const min = Math.max(100, Math.min(25000, Number(f.min.value) || 400));
    const bridge = f.bridge.value === "cross";
    outBox.innerHTML = bridge
      ? `<h4>Driving in from outside Rio Vista</h4><p>State your $${min.toLocaleString("en-US")} minimum job size and travel policy up front, including any bridge toll on your route.</p>`
      : `<h4>In-town Rio Vista &amp; Montezuma Hills core</h4><p>List your $${min.toLocaleString("en-US")} minimum on one Rio Vista page. Ask marina customers for their slip or berth number and tell a homeowner which days you serve their street.</p>`;
  };
  f.addEventListener("input", run);
  f.addEventListener("submit", (e) => e.preventDefault());
  run();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/rio-vista-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Rio Vista CA SEO Services", serviceType: "Local SEO and call follow-up in Rio Vista, California", url, areaServed: { "@type": "City", name: "Rio Vista" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Rio Vista CA SEO | MarcoSEO",
    "Rio Vista CA SEO built for eastern Solano County: Highway 12 job minimums, storm calls and marina customers.",
    "Rio Vista CA SEO for riverfront and Highway 12 trades",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("rio-vista-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__split">
      <div class="lc-hero__copy">
        <h1>Rio Vista SEO built for Highway 12 and riverfront trades.</h1>
        <p>${out("https://dot.ca.gov/caltrans-near-me/district-3/d3-projects/d3-rio-vista-bridge-rehab-1h130", "Highway 12 crosses the Sacramento River at Rio Vista")}. Ask which side of the river the job is on before quoting. Give marina customers a berth or gate field so the technician can find the repair.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="the-delta-seo.html">See The Delta SEO</a>
        </div>
      </div>
      <aside class="lc-panel" aria-labelledby="rv-rad-h">
        <div class="lc-panel__head">
          <h2 id="rv-rad-h">Highway 12 travel check</h2>
          <p>See what your service page should say about travel.</p>
        </div>
        <form class="lc-form" id="rv-form">
          <div class="lc-form__row">
            <div><label for="rv-min">Minimum job ($)</label><input id="rv-min" name="min" type="number" min="100" step="50" value="450"></div>
            <div><label for="rv-br">Crew base</label><select id="rv-br" name="bridge"><option value="town">Based in Rio Vista</option><option value="cross">Driving in from outside town</option></select></div>
          </div>
          <div class="lc-out lc-out--next" id="rv-out" aria-live="polite"></div>
        </form>
      </aside>
    </div>
  </section>

  <section class="ruled" aria-labelledby="rv-dl-h">
    <div class="wrap">
      <h2 id="rv-dl-h" class="rise"><span>Storm calls and Highway 12 travel</span></h2>
      <dl class="lc-dl">
        <div>
          <dt>Storm calls</dt>
          <dd>If you take storm calls in Rio Vista, say when the customer will hear back and what photos help you quote a temporary repair.</dd>
        </div>
        <div>
          <dt>Bridge &amp; highway conditions</dt>
          <dd>Check ${out("https://quickmap.dot.ca.gov/", "Caltrans QuickMap")} before quoting a bridge crossing. Say when your crew can group calls on the same side of the river.</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="ruled" aria-labelledby="rv-ex-h">
    <div class="wrap">
      <h2 id="rv-ex-h" class="rise"><span>How a clear Rio Vista page sets expectations</span></h2>
      <blockquote class="lc-quote">
        <p><strong>Sample Rio Vista service note (made-up example):</strong> "Serving Rio Vista homes, marinas, and Montezuma Hills ranches along Highway 12. Standard weekday visits runs Tuesday and Thursday; emergency calls confirm exact arrival time by text."</p>
        <cite>Made-up example. Use your own service days.</cite>
      </blockquote>
      <div class="lc-details">
        <details open>
          <summary>Should Rio Vista businesses buy national SEO packages with dozens of city pages?</summary>
          <p>No. In a small town, put your effort into an accurate Google profile, real reviews, quick replies and <a href="missed-call-text-back.html">missed-call text-back</a>.</p>
        </details>
        <details>
          <summary>How are MarcoSEO fees structured for Rio Vista owners?</summary>
          <p>Starter is $${low} a month (plus ${fee}). Dominate is $${high} a month plus setup and ad spend. Review every deliverable under <a href="local-seo.html">Local SEO</a>.</p>
        </details>
      </div>
    </div>
  </section>
</main>
` + end() + foot("rio-vista-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
