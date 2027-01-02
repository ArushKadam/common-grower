// Brand Identity & Logo Design service page (brand-identity-design.html)
// Main searches: "brand identity and logo design for small business", "logo design for contractors"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const SIZES = {
  fav: { px: 20, title: "16px browser favicon & Google icon", note: "Thin strokes and tiny taglines turn to gray mud at 16px. A clean geometric mark stays sharp inside search tabs." },
  shirt: { px: 44, title: "Embroidered crew polo & cap patch", note: "Two solid ink colors embroider cleanly without gradients or fine hairlines." },
  van: { px: 76, title: "Truck door, wrap & storefront sign", note: "Vector SVG, EPS and PDF masters scale cleanly to 10-foot vans without blurring." }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".bi-tabs button")];
  const svg = document.getElementById("bi-svg");
  const title = document.getElementById("bi-title");
  const note = document.getElementById("bi-note");
  if (!btns.length || !svg || !title || !note) return;
  const sizes = JSON.parse(svg.dataset.sizes);
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const s = sizes[b.dataset.sz];
    svg.style.width = s.px + "px";
    svg.style.height = s.px + "px";
    title.textContent = s.title;
    note.textContent = s.note;
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["What files do I get with a logo and brand identity?", `Full vector masters (SVG, PDF), high-resolution transparent PNGs, app/favicon icons, hex and print color tokens, Google Font pairings and a plain one-page brand guide.`],
    ["Why do you test logos at 16 pixels as well as on trucks?", `Most owners see their logo full screen during approval, then realize it vanishes inside a Google search snippet or browser tab.`],
    ["Do you check USPTO trademarks before picking a name or mark?", `We encourage owners to review ${out("https://www.uspto.gov/trademarks/basics", "USPTO trademark basics")} and search active marks in their class before printing trucks or signs. Legal clearance sits with a trademark attorney.`],
    ["Can you refresh an existing logo without losing recognition?", `Yes. Many local businesses keep their familiar colors or initials while tightening geometry, removing dated gradients and generating clean vector files.`],
    ["How is brand identity design priced?", `Logo and brand-kit work is scoped by whether you need a clean mark and palette refresh or a complete multi-asset identity system.`]
  ];

  const url = "https://marcoseo.com/brand-identity-design.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Brand Identity & Logo Design", serviceType: "Vector logo design, color systems, typography and brand guidelines", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Brand Identity & Logo Design for Local Businesses | MarcoSEO",
    "Logos and color systems built on clean geometry so they stay sharp from a 16px Google favicon up to truck wraps and storefront signs.",
    "Brand Identity & Logo Design | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/brand-identity-design.jpg"
  ) + nav("brand-identity-design") + `
<main id="main" class="bi">
  <section class="bi-hero">
    <div class="wrap">
      <h1>Brand identity built to hold up on a favicon and a work truck.</h1>
      <p class="bi-hero__sub">A good local logo does not rely on gradients or tiny slogans. MarcoSEO provides brand identity and logo design for small business owners and logo design for contractors across the United States, with vector marks that read cleanly on phones, shirts and trucks.</p>
      <div class="bi-hero__acts">
        <a class="btn btn--primary btn--big" href="book.html?service=brand">${CTA}</a>
        <a href="print-signage-design.html">See print and signage design</a>
      </div>

      <div class="bi-scale">
        <div class="bi-tabs" role="group" aria-label="Test mark scale">
          <button type="button" aria-pressed="true" data-sz="fav">16px Favicon</button>
          <button type="button" aria-pressed="false" data-sz="shirt">Crew Shirt Patch</button>
          <button type="button" aria-pressed="false" data-sz="van">Truck Door &amp; Sign</button>
        </div>
        <div class="bi-stage" aria-live="polite">
          <div class="bi-markbox">
            <svg id="bi-svg" data-sizes='${escAttr(SIZES)}' viewBox="4 2 44 42" style="width:20px;height:20px" aria-hidden="true">
              <path d="M4 44V14H12L22 30L32 16V14H43V44H35V28L25 42H19L12 30V44z" fill="#1B1E22"/>
              <path d="M27 14L38 2L48 14z" fill="#FF6829"/>
            </svg>
          </div>
          <div>
            <h2 id="bi-title">${SIZES.fav.title}</h2>
            <p id="bi-note">${SIZES.fav.note}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bi-why-h">
    <div class="wrap bi-media">
      <figure class="bi-photo">
        <img src="assets/services/brand-identity-design.jpg" width="1200" height="675" alt="Rolled warm orange and coral color paper sheets" loading="eager">
        <figcaption>Disciplined color rules keep your website, trucks and uniforms looking like one company. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="bi-why-h" class="rise"><span>Why solid colors beat gradients for real businesses</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">A crisp two-color system prints cleanly on invoices, embroideries and yard signs, passes web contrast rules on your <a href="web-design.html">service website</a> or <a href="shopify-development.html">Shopify store</a>, and matches ${out("https://developer.mozilla.org/en-US/docs/Web/Manifest", "web app icon manifests")} automatically.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bi-kit-h">
    <div class="wrap">
      <h2 id="bi-kit-h" class="rise"><span>What your brand kit delivers</span></h2>
      <div class="bi-kit">
        <article class="bi-card"><h3>Grid-drawn vector files</h3><p>Editable SVG, PDF and transparent PNG logos in dark, light and single-color variants.</p></article>
        <article class="bi-card"><h3>Accessible palette &amp; type</h3><p>Exact hex tokens tested for readability plus open-licensed Google Fonts with zero recurring font fees.</p></article>
        <article class="bi-card"><h3>Voice &amp; usage rules</h3><p>A plain one-page guide so anyone building ads, yard signs or social posts stays consistent.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Brand identity questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("brand-identity-design").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
