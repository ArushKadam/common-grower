// Shopify Development service page (shopify-development.html)
// Main searches: "shopify development for small business", "shopify store setup and speed"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const boxes = [...document.querySelectorAll(".sh-opt input")];
  const outBox = document.getElementById("sh-res");
  if (!boxes.length || !outBox) return;
  const draw = () => {
    const picked = boxes.filter((b) => b.checked);
    const lines = [];
    if (picked.some((b) => b.value === "pickup")) lines.push("Use Shopify's native Local Pickup and Local Delivery settings per location instead of third-party locator scripts.");
    if (picked.some((b) => b.value === "bundles")) lines.push("Build clean product bundles in theme Liquid or Shopify Bundles so checkout stays fast and inventory syncs.");
    if (picked.some((b) => b.value === "reviews")) lines.push("Load product reviews lazily below the fold and map Product schema cleanly for Google Shopping.");
    if (picked.some((b) => b.value === "booking")) lines.push("Connect service bookings on separate service pages so product carts and local appointments stay clear.");
    if (!lines.length) lines.push("Pick at least one store feature on the left to see how to keep apps lean and page speed high.");
    outBox.innerHTML = `<h3>Storefront architecture plan (${picked.length} selected)</h3><ul>${lines.map((l) => `<li>${l}</li>`).join("")}</ul>`;
  };
  boxes.forEach((b) => b.addEventListener("change", draw));
  draw();
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Who is Shopify development for at MarcoSEO?", `Local shops, detailers, salons, bakeries or supply stores that ship retail products alongside local services, plus small brands selling online.`],
    ["Why do most Shopify stores slow down after six months?", `Store owners stack ten or fifteen marketing pop-ups and review apps that inject heavy JavaScript on every page load. We trim theme code following ${out("https://shopify.dev/docs/storefronts/themes/best-practices/performance", "Shopify's theme performance guide")}.`],
    ["Can Shopify handle both local pickup and shipping?", `Yes. We configure local pickup availability, store hours, shipping zones and Google Merchant Center product feeds together.`],
    ["Do you set up Product structured data for Google?", `Yes. Matching visible price, stock availability and review markup follows ${out("https://developers.google.com/search/docs/appearance/structured-data/product", "Google's Product schema rules")}.`],
    ["How is a Shopify store build priced?", `Store builds and speed cleanups are quoted based on SKU count, custom Liquid sections and migration needs after a free review call.`]
  ];

  const url = "https://marcoseo.com/shopify-development.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Shopify Development", serviceType: "Fast Shopify theme development, local pickup setup and SEO optimization", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Shopify Development for Local & Retail Stores | MarcoSEO",
    "Fast Shopify stores built without heavy app bloat. Connect local pickup, clean collection SEO and Product schema.",
    "Shopify Development | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/shopify-development.jpg"
  ) + nav("shopify-development") + `
<main id="main" class="sh">
  <section class="sh-hero">
    <div class="wrap sh-hero__grid">
      <div>
        <h1>Shopify storefronts built fast for shipping and local pickup.</h1>
        <p class="sh-hero__sub">Whether you ship nationwide or offer in-store pickup across the United States, MarcoSEO delivers Shopify development for small business owners covering clean Shopify store setup and speed so product collections rank on Google.</p>
        <div class="sh-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=shopify">${CTA}</a>
          <a href="website-speed-optimization.html">Check store speed rules</a>
        </div>
      </div>
      <figure class="sh-photo">
        <img src="assets/services/shopify-development.jpg" width="1200" height="675" alt="Open white shipping box with warm kraft interior on a clean retail table" loading="eager">
        <figcaption>Clean fulfillment and clear product pages turn browsers into orders. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sh-diag-h">
    <div class="wrap">
      <h2 id="sh-diag-h" class="rise"><span>Build features natively before paying for heavy apps</span></h2>
      <p class="lead">Select what your store needs to see how we avoid monthly app bloat.</p>
      <div class="sh-diag">
        <div class="sh-opts">
          <label class="sh-opt"><input type="checkbox" value="pickup" checked><span>Local storefront pickup &amp; delivery</span></label>
          <label class="sh-opt"><input type="checkbox" value="bundles" checked><span>Product kits or quantity bundles</span></label>
          <label class="sh-opt"><input type="checkbox" value="reviews"><span>Verified product reviews &amp; stars</span></label>
          <label class="sh-opt"><input type="checkbox" value="booking"><span>In-shop installation or service booking</span></label>
        </div>
        <div id="sh-res" class="sh-res" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="sh-col-h">
    <div class="wrap">
      <h2 id="sh-col-h" class="rise"><span>Three parts every local Shopify store needs right</span></h2>
      <div class="sh-cols">
        <article class="sh-col"><h3>Clean collection taxonomy</h3><p>Group products by how shoppers actually search instead of fifty overlapping filter tags that dilute Google indexing.</p></article>
        <article class="sh-col"><h3>Lean Liquid templates</h3><p>Keep hero images sized properly, pair clean <a href="brand-identity-design.html">brand identity assets</a> with <a href="website-maintenance.html">monthly theme backups</a>, and drop leftover scripts from uninstalled apps.</p></article>
        <article class="sh-col"><h3>Matched schema &amp; pickup</h3><p>Show accurate in-stock status, local pickup availability and clean shipping rules before checkout.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Shopify development questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("shopify-development").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
