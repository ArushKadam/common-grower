// Spanish & Bilingual Marketing service page (bilingual-marketing.html)
// Main searches: "spanish and bilingual local marketing", "bilingual seo agency"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const COPY = {
  en: {
    url: "/water-heater-repair",
    head: "Same-Day Water Heater Repair & Tank Replacement",
    body: "Clear flat-rate diagnosis before we pull a wrench. Call or text us in English or Spanish for open morning slots.",
    cta: "Book water heater visit"
  },
  es: {
    url: "/es/reparacion-de-calentadores",
    head: "Reparaci\u00f3n de Calentadores de Agua el Mismo D\u00eda",
    body: "Precio claro antes de empezar el trabajo. Llame o env\u00ede un mensaje de texto en espa\u00f1ol o ingl\u00e9s para citas hoy.",
    cta: "Reservar visita hoy"
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".bl-tabs button")];
  const card = document.getElementById("bl-card");
  if (!btns.length || !card) return;
  const copy = JSON.parse(card.dataset.copy);
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const c = copy[b.dataset.lang];
    card.innerHTML = `<small>${c.url}</small><h2>${c.head}</h2><p>${c.body}</p><span class="bl-pill">${c.cta}</span>`;
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Why do automatic website translation widgets fail for Spanish SEO?", `Client-side translation bars do not give Google real Spanish URLs, Spanish page titles or natural trade wording. Dedicated <code>/es/</code> pages with proper <code>hreflang</code> tags follow ${out("https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites", "Google's multilingual site guidelines")}.`],
    ["Should we build a bilingual site if our team does not speak Spanish?", `No. Only promise Spanish service if someone answering your phone or text-back line actually speaks Spanish comfortably.`],
    ["Can Spanish searches show up on Google Maps too?", `Yes. Customers searching in Spanish see local profiles whose website pages, posts, services and reviews match real Spanish search phrasing.`],
    ["Do you write direct machine translations or natural US Spanish?", `We write natural, clear Spanish using the everyday trade terms local homeowners actually type in the United States, confirmed against ${out("https://www.census.gov/data/tables/2013/demo/2009-2013-lang-tables.html", "US Census language data")}.`],
    ["How is bilingual marketing priced?", `Spanish page builds, bilingual missed-call text flows and parallel SEO campaigns are scoped based on page count and whether your team handles phone intake in both languages.`]
  ];

  const url = "https://marcoseo.com/bilingual-marketing.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Spanish & Bilingual Marketing", serviceType: "Dedicated Spanish local SEO pages, hreflang architecture and bilingual follow-up", url, areaServed: "US", provider: { "@type": "Organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const c0 = COPY.en;

  return head(
    "Spanish & Bilingual Local Marketing | MarcoSEO",
    "Serve English and Spanish-speaking homeowners with dedicated /es/ SEO pages, clean hreflang tags and bilingual missed-call text follow-up.",
    "Spanish & Bilingual Marketing | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/bilingual-marketing.jpg"
  ) + nav("bilingual-marketing") + `
<main id="main" class="bl">
  <section class="bl-hero">
    <div class="wrap bl-hero__grid">
      <div>
        <h1>Spanish and bilingual marketing built for real local searches.</h1>
        <p class="bl-hero__sub">A floating "Translate" widget cannot rank for Spanish Google searches. MarcoSEO builds dedicated <code>/es/</code> service pages, clean hreflang links and bilingual text follow-up.</p>
        <div class="bl-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=bilingual">${CTA}</a>
          <a href="missed-call-text-back.html">See bilingual text-back</a>
        </div>
      </div>
      <div class="bl-demo">
        <div class="bl-tabs" role="group" aria-label="Switch page language preview">
          <button type="button" aria-pressed="true" data-lang="en">English page</button>
          <button type="button" aria-pressed="false" data-lang="es">Spanish (/es/) page</button>
        </div>
        <div class="bl-card" id="bl-card" data-copy='${escAttr(COPY)}' aria-live="polite">
          <small>${c0.url}</small>
          <h2>${c0.head}</h2>
          <p>${c0.body}</p>
          <span class="bl-pill">${c0.cta}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bl-how-h">
    <div class="wrap bl-media">
      <figure class="bl-photo">
        <img src="assets/services/bilingual-marketing.jpg" width="1200" height="675" alt="Local shop owner working behind a counter" loading="eager">
        <figcaption>Clear communication in your customer's preferred language builds immediate trust. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="bl-how-h" class="rise"><span>Real URLs and real phone support, never fake widgets</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">When your crew already speaks Spanish on the job, your website and Google profile should show it clearly. Dedicated pages let Google index your Spanish service terms separately while keeping English and Spanish visitors in the same booking calendar.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bl-three-h">
    <div class="wrap">
      <h2 id="bl-three-h" class="rise"><span>Three pieces of a real bilingual setup</span></h2>
      <div class="bl-cols">
        <article class="bl-box"><h3>Dedicated /es/ URLs</h3><p>Separate Spanish page addresses with matching titles, headings and <code>hreflang</code> tags so Google indexes both languages cleanly.</p></article>
        <article class="bl-box"><h3>Natural trade vocabulary</h3><p>Write the exact phrases families type ("plomero de emergencia", "reparaci\u00f3n de techo") rather than stiff word-for-word translation.</p></article>
        <article class="bl-box"><h3>Matched call &amp; SMS flow</h3><p>Missed-call text replies and booking confirmations in Spanish when someone enters from your <code>/es/</code> pages.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Bilingual marketing questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("bilingual-marketing").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
