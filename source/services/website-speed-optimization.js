// Website Speed Optimization service page (website-speed-optimization.html)
// Main searches: "website speed optimization service", "core web vitals optimization"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const escAttr = (v) => JSON.stringify(v).replace(/&/g, "&amp;").replace(/'/g, "&#39;");

const STATES = {
  before: {
    lcp: ["5.8s", "Poor: over 4.0s (a 4 MB top photo and style files that block the page)"],
    inp: ["390ms", "Needs work: over 200ms, from chat and pop-up scripts"],
    cls: ["0.28", "Poor: over 0.25, the page jumps as banners load late"]
  },
  after: {
    lcp: ["1.4s", "Good (2.5s or less): smaller photos, top photo loaded first"],
    inp: ["65ms", "Good (200ms or less): unused outside scripts removed"],
    cls: ["0.01", "Good (0.1 or less): space held for every image"]
  }
};

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".ws-tabs button")];
  const box = document.getElementById("ws-metrics");
  if (!btns.length || !box) return;
  const states = JSON.parse(box.dataset.states);
  const render = (k) => {
    const s = states[k];
    box.innerHTML = [
      ["LCP (Load)", s.lcp[0], s.lcp[1]],
      ["INP (Response)", s.inp[0], s.inp[1]],
      ["CLS (Stability)", s.cls[0], s.cls[1]]
    ].map(([t, v, d]) => `<div class="ws-metric"><small>${t}</small><b>${v}</b><span>${d}</span></div>`).join("");
  };
  btns.forEach((b) => b.addEventListener("click", () => {
    btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(b.dataset.state);
  }));
};

module.exports = ({ head, nav, foot, end, ask, CTA, END_FONTS }) => {
  const FAQ = [
    ["What speed targets actually matter to Google?", `Google evaluates Core Web Vitals using three real-user thresholds defined on ${out("https://web.dev/articles/vitals", "web.dev")}: Largest Contentful Paint (how fast the main content shows) of 2.5 seconds or less, Interaction to Next Paint (how fast a tap responds) of 200 milliseconds or less and Cumulative Layout Shift (how much the page jumps) of 0.1 or less. Google looks at 75 out of every 100 real visits.`],
    ["How can I check my own site for free?", `Put your address into ${out("https://pagespeed.web.dev/", "PageSpeed Insights")} and read the mobile tab first. Check your main service page too, not only your home page.`],
    ["Why does my site score 95 on desktop and 42 on mobile?", `The mobile test acts like a slower phone on a slower connection. Big images and tracking tags hurt much more there than on a desktop computer.`],
    ["Can you speed up a slow site without changing its design?", `Usually yes. Compressing images, setting dimensions, cutting unused plugins and deferring heavy chat widgets often fixes speed without touching how the page looks.`],
    ["Do speed plugins fix Core Web Vitals by themselves?", `Caching plugins help server response, yet they cannot fix bloated DOM trees, unoptimized hero images or slow third-party marketing scripts.`],
    ["How is speed optimization priced?", `Speed cleanups are scoped after inspecting your site's PageSpeed / Core Web Vitals bottlenecks and theme setup.`]
  ];

  const url = "https://marcoseo.com/website-speed-optimization.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Website Speed Optimization", serviceType: "Core Web Vitals tuning, image compression and script cleanup", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const s0 = STATES.after;

  return head(
    "Website Speed & Core Web Vitals Optimization | MarcoSEO",
    "Fix slow mobile loading, pass Core Web Vitals (LCP, INP, CLS) and strip bloated scripts so callers never hit back before your number loads.",
    "Website Speed Optimization | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/website-speed-optimization.jpg"
  ) + nav("website-speed-optimization") + `
<main id="main" class="ws">
  <section class="ws-hero">
    <div class="wrap ws-hero__grid">
      <div>
        <h1>Website speed tuning built for impatient phone callers.</h1>
        <p class="ws-hero__sub">A pipe is leaking and your site is still loading. That caller may not wait. MarcoSEO makes your pages faster on a phone and works to pass Google's Core Web Vitals, its speed checks.</p>
        <div class="ws-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=speed">${CTA}</a>
          <a href="website-maintenance.html">Pair with monthly care</a>
        </div>
      </div>
      <div class="ws-sim">
        <div class="ws-tabs" role="group" aria-label="Compare site speed states">
          <button type="button" aria-pressed="true" data-state="after">After cleanup</button>
          <button type="button" aria-pressed="false" data-state="before">Typical bloated site</button>
        </div>
        <div class="ws-metrics" id="ws-metrics" data-states='${escAttr(STATES)}' aria-live="polite">
          <div class="ws-metric"><small>LCP (Load)</small><b>${s0.lcp[0]}</b><span>${s0.lcp[1]}</span></div>
          <div class="ws-metric"><small>INP (Response)</small><b>${s0.inp[0]}</b><span>${s0.inp[1]}</span></div>
          <div class="ws-metric"><small>CLS (Stability)</small><b>${s0.cls[0]}</b><span>${s0.cls[1]}</span></div>
        </div>
        <p class="ws-note">Made-up comparison illustrating official ${out("https://web.dev/articles/lcp", "LCP")}, ${out("https://web.dev/articles/inp", "INP")} and ${out("https://web.dev/articles/cls", "CLS")} good thresholds.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ws-why-h">
    <div class="wrap ws-media">
      <div>
        <h2 id="ws-why-h" class="rise"><span>Where slow mobile sites lose real jobs</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">Most small business sites, <a href="landing-page-design.html">campaign landing pages</a> and <a href="shopify-development.html">Shopify storefronts</a> are slow for three boring reasons: oversized 4 MB photos uploaded straight from a phone, five stacked analytics or chat widgets, and custom fonts blocking text from painting.</p>
      </div>
      <figure class="ws-photo">
        <img src="assets/services/website-speed-optimization.jpg" width="1200" height="675" alt="Mechanical visual timer sitting on a wooden desk" loading="lazy">
        <figcaption>Every extra second on mobile costs callers before they read your phone number. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
    </div>
  </section>

  <section class="ruled" aria-labelledby="ws-ord-h">
    <div class="wrap">
      <h2 id="ws-ord-h" class="rise"><span>Four fixes in the order we run them</span></h2>
      <ol class="ws-steps">
        <li><h3>Resize and compress every photo</h3><p>Convert multi-megabyte camera uploads into modern WebP or compressed JPEG files sized cleanly under 250 KB.</p></li>
        <li><h3>Remove unused scripts and pop-ups</h3><p>Strip leftover tracking tags, heavy sliders and redundant chat bubbles that freeze phone taps.</p></li>
        <li><h3>Lock width and height attributes</h3><p>Reserve exact space for every image and embed so buttons never jump right under a customer's thumb.</p></li>
        <li><h3>Tune caching and font loading</h3><p>Trim unused font weights, add browser cache headers and serve assets from edge locations close to visitors.</p></li>
      </ol>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Speed optimization questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("website-speed-optimization").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
