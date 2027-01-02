// Pleasanton SEO location page (pleasanton-seo.html)
// Main searches: "pleasanton seo", "pleasanton local seo", "digital marketing pleasanton ca".

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const slider = document.getElementById("pl-min");
  const minOut = document.getElementById("pl-min-v");
  const tierOut = document.getElementById("pl-tier");
  if (!slider || !minOut || !tierOut) return;
  const update = () => {
    const val = Number(slider.value) || 500;
    minOut.textContent = "$" + val.toLocaleString("en-US");
    if (val >= 5000) {
      tierOut.innerHTML = "<h4>Filter small repairs off your planned-project page</h4><p>List your $" + val.toLocaleString("en-US") + " minimum on Pleasanton remodel, solar, or commercial pages while routing quick fixes to a separate repair form.</p>";
    } else if (val >= 1500) {
      tierOut.innerHTML = "<h4>Split diagnostic calls from mid-size replacements</h4><p>For $" + val.toLocaleString("en-US") + " jobs, show your trip fee and the inspection times you can offer.</p>";
    } else {
      tierOut.innerHTML = "<h4>Lead with speed, parking, and online booking</h4><p>For $" + val.toLocaleString("en-US") + " routine visits near downtown Main Street or Hacienda, put text-back and online booking up front.</p>";
    }
  };
  slider.addEventListener("input", update);
  update();
};

module.exports = ({ head, nav, foot, end, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const low = usd(plan("starter").price - SALE), high = usd(plan("dominate").price - SALE), fee = plan("starter").fee.replace(/^Plus /, "");
  const url = "https://marcoseo.com/pleasanton-seo.html";

  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Pleasanton SEO Services", serviceType: "Local SEO and AEO for Pleasanton businesses", url, areaServed: { "@type": "City", name: "Pleasanton" }, provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } }
    ]
  });

  return head(
    "Pleasanton SEO & Amador Valley Local Marketing | MarcoSEO",
    "Pleasanton SEO for contractors, clinics and firms that serve Hacienda business park, with page ideas and plan prices.",
    "Pleasanton SEO for Amador Valley trades and commercial offices",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS
  ) + nav("pleasanton-seo") + `
<main id="main" class="loc">
  <section class="lc-hero">
    <div class="wrap lc-hero__asym">
      <aside class="lc-panel" aria-labelledby="pl-calc-h">
        <div class="lc-panel__head">
          <h2 id="pl-calc-h">Job size check</h2>
          <p>Slide to your usual job size to see what your page could lead with.</p>
        </div>
        <div class="lc-form">
          <div>
            <label for="pl-min">Typical job size: <strong id="pl-min-v">$2,500</strong></label>
            <input id="pl-min" type="range" min="300" max="15000" step="200" value="2500">
          </div>
          <div class="lc-out lc-out--next" id="pl-tier" aria-live="polite"></div>
        </div>
      </aside>
      <div class="lc-hero__copy">
        <h1>Pleasanton SEO that matches Amador Valley buyers.</h1>
        <p>${out("https://www.cityofpleasantonca.gov/news/hacienda-business-park/", "Pleasanton identifies Hacienda as its largest business park")}. Give Hacienda facilities buyers a commercial estimate form with site access and insurance fields. Use a shorter form for residential jobs near Pleasanton Ridge.</p>
        <div class="lc-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="lc-hero__sublink" href="industries.html">Browse industry playbooks</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="pl-tbl-h">
    <div class="wrap">
      <h2 id="pl-tbl-h" class="rise"><span>Office buyers and homeowners</span></h2>
      <p class="lead">Start with the buyer at Hacienda who needs a written scope. Give them a different form from the one you use for a homeowner choosing a time.</p>
      <div class="lc-table-wrap">
        <table class="lc-table">
          <thead><tr><th>Buyer group</th><th>Example services</th><th>What to show on the page</th></tr></thead>
          <tbody>
            <tr><td>Hacienda &amp; Bernal office parks</td><td>Commercial janitorial, IT support, fleet maintenance</td><td>Response times, insurance papers, a billing contact</td></tr>
            <tr><td>Pleasanton Ridge &amp; Ruby Hill homes</td><td>Custom remodeling, HVAC replacement, solar battery</td><td>CSLB license number, minimum budget, who handles permits</td></tr>
            <tr><td>Main Street retail &amp; healthcare</td><td>Family dentist, physical therapy, auto detailing</td><td>Verified Google reviews, parking access, online scheduling</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="pl-cli-h">
    <div class="wrap">
      <h2 id="pl-cli-h" class="rise"><span>Summer heat and winter storms</span></h2>
      <p class="lead">For heating, cooling or drainage work in the Amador Valley, give each job a clear response window. Update it when your crew fills up.</p>
      <ol class="lc-steps">
        <li><h3>Give cooling and drainage their own pages</h3><p>Link to ${out("https://www.zone7waterca.gov/", "Zone 7 Water Agency")} where customers can check local conditions. On your own page, say how to request a roof-leak or drainage visit and what you can cover.</p></li>
        <li><h3>Say whether the City or County inspects</h3><p>Some addresses near Pleasanton are outside city limits. Ask for the address, then say which office handles the permit.</p></li>
        <li><h3>Text back missed calls</h3><p>When estimators are driving back from Bernal Avenue or Stoneridge Drive, <a href="missed-call-text-back.html">missed-call text-back</a> tells the caller you saw the call.</p></li>
      </ol>
    </div>
  </section>

  <section class="ruled" aria-labelledby="pl-fit-h">
    <div class="wrap">
      <h2 id="pl-fit-h" class="rise"><span>Pleasanton SEO plans and nearby markets</span></h2>
      <div class="lc-cols3">
        <article class="lc-card">
          <h3>Starter ($${low}/mo)</h3>
          <p>Plus ${fee}. Covers Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back.</p>
        </article>
        <article class="lc-card">
          <h3>Growth &amp; Dominate</h3>
          <p>Growth adds AI search work, a 24/7 AI receptionist and city pages. Dominate is $${high}/mo plus setup and ad spend: if you are not in the top 3 on Google Maps in 90 days, the next month is free.</p>
        </article>
        <article class="lc-card">
          <h3>Nearby cities</h3>
          <p>Do not copy one page for every city. Compare <a href="livermore-seo.html">Livermore SEO</a> and <a href="dublin-seo.html">Dublin SEO</a>.</p>
        </article>
      </div>
    </div>
  </section>
</main>
` + end() + foot("pleasanton-seo").replace("</body>", () => `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
