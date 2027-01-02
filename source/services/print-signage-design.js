// Print & Signage Design service page (print-signage-design.html)
// Main searches: "print and signage design for local businesses", "truck wrap and yard sign design"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const SPECS = {
  yard: {
    title: "Yard sign (18x24 in) read from a passing car",
    spec: "Keep it to three lines: your trade, your name and a phone number or short web address, in large bold letters. A driver only gets a glance.",
    tip: "Skip QR codes on roadside yard signs. A driver should not be scanning anything."
  },
  truck: {
    title: "Service truck door or box wrap",
    spec: "Main trade and large phone number or short domain high on the doors so parked cars do not block them.",
    tip: "Put a QR code only where someone on foot can reach it while the truck is parked."
  },
  eddm: {
    title: "USPS neighborhood postcard & door hanger",
    spec: "One clear local offer, photo of your real crew or truck, and a QR code linking straight to a dedicated landing page.",
    tip: "Check USPS Every Door Direct Mail size specs before exporting print-ready bleed PDFs."
  }
};

const PAGE_JS = () => {
  const sel = document.getElementById("ps-kind");
  const outBox = document.getElementById("ps-out");
  if (!sel || !outBox) return;
  const specs = JSON.parse(sel.dataset.specs);
  const draw = () => {
    const s = specs[sel.value];
    outBox.innerHTML = `<h3>${s.title}</h3><p>${s.spec}</p><p><b>Field rule:</b> ${s.tip}</p>`;
  };
  sel.addEventListener("change", draw);
  draw();
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["Do you handle printing or deliver print-ready artwork?", `We deliver press-ready CMYK PDFs with proper bleed, trim marks and outlined fonts so any local print shop or wrap installer can produce them cleanly.`],
    ["Can you design USPS Every Door Direct Mail postcards?", `Yes, sized to official ${out("https://www.usps.com/business/every-door-direct-mail.htm", "USPS Every Door Direct Mail")} flats and linked to a tracked landing page.`],
    ["How do print pieces connect to our SEO?", `Consistent business names, clear short web addresses and dedicated QR landing pages turn curb appeal and neighborhood flyers into tracked website visits and Google name searches.`],
    ["What print pieces do you design?", `Truck magnets and wraps, yard signs, door hangers, leave-behind warranty folders, estimates and business cards.`],
    ["How is print and signage design priced?", `Print layouts are quoted per piece or bundled when building out a full brand kit or local launch.`]
  ];

  const url = "https://marcoseo.com/print-signage-design.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Print & Signage Design", serviceType: "Truck lettering, yard signs, door hangers and direct-mail print design", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Print & Signage Design for Local Crews | MarcoSEO",
    "Yard signs, truck lettering, door hangers and direct-mail postcards designed to read cleanly from the street and drive local searches.",
    "Print & Signage Design | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/print-signage-design.jpg"
  ) + nav("print-signage-design") + `
<main id="main" class="ps">
  <section class="ps-hero">
    <div class="wrap ps-hero__grid">
      <figure class="ps-photo">
        <img src="assets/services/print-signage-design.jpg" width="1200" height="675" alt="Commercial printing press rollers feeding crisp printed sheets" loading="eager">
        <figcaption>Press-ready files mean zero fuzzy logos when your printer runs signs or wraps. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h1>Print and signage designed to be read from across the street.</h1>
        <p class="ps-hero__sub">Nobody reads a brochure on a truck door. MarcoSEO designs yard signs, truck graphics and postcards with a few big words people can catch in passing, matched to your <a href="brand-identity-design.html">brand</a>.</p>
        <div class="ps-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=print">${CTA}</a>
          <a href="landing-page-design.html">Pair with a QR landing page</a>
        </div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ps-dist-h">
    <div class="wrap">
      <h2 id="ps-dist-h" class="rise"><span>Check layout rules by print piece</span></h2>
      <div class="ps-dist">
        <div class="ps-ctrl">
          <label for="ps-kind">Pick what you are printing</label>
          <select id="ps-kind" data-specs='${escAttr(SPECS)}'>
            <option value="yard">18x24 Jobsite Yard Sign</option>
            <option value="truck">Truck Door / Van Wrap</option>
            <option value="eddm">USPS EDDM Postcard / Door Hanger</option>
          </select>
        </div>
        <div id="ps-out" class="ps-out" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ps-bridge-h">
    <div class="wrap">
      <h2 id="ps-bridge-h" class="rise"><span>Bridge neighborhood print into online bookings</span></h2>
      <div class="ps-three">
        <article class="ps-item"><h3>Short memorable URLs</h3><p>Use clean paths like <code>/check</code> or <code>/quote</code> instead of long tracking parameters nobody can type.</p></article>
        <article class="ps-item"><h3>Tracked QR codes</h3><p>Route door hangers and postcards to a dedicated landing page so you know which zip code replied.</p></article>
        <article class="ps-item"><h3>Leave-behind review cards</h3><p>Hand every happy homeowner a card with your direct Google review QR code right at handoff, synced with <a href="review-management.html">review management</a> and <a href="local-seo.html">local SEO</a>.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ps-free-h">
    <div class="wrap">
      <h2 id="ps-free-h" class="rise"><span>Check these before you pay the printer</span></h2>
      <div class="ps-three">
        <article class="ps-item"><h3>Test it at real size</h3><p>Print one copy full size, or tape pages together. Stand across the street. If you cannot read the trade and the number, cut words.</p></article>
        <article class="ps-item"><h3>Scan and dial the proof</h3><p>Scan the QR code from the printed proof with two phones. Call the number. Type the web address. A wrong digit means a reprint.</p></article>
        <article class="ps-item"><h3>Ask before you post or hand out</h3><p>Check your city's sign rules and ask the homeowner before leaving a yard sign. Never offer a discount or gift for a review: ${out("https://support.google.com/business/answer/7035772", "Google does not allow it")}.</p></article>
      </div>
      <p style="margin-top:1.5rem;color:var(--muted);">Planning more than one piece? The SBA has a free ${out("https://www.sba.gov/business-guide/manage-your-business/marketing-sales", "guide to writing a marketing plan")}.</p>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Print and signage questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("print-signage-design").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
