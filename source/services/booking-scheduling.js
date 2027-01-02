// Booking & Scheduling service page (booking-scheduling.html)
// Main searches: "online booking system for service businesses", "appointment scheduling with deposits"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const PAGE_JS = () => {
  const btns = [...document.querySelectorAll(".bk2-slots button")];
  const msg = document.getElementById("bk2-slot-out");
  if (btns.length && msg) {
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      msg.innerHTML = `<b>Held: ${b.textContent}</b><span>Calendar synced &middot; $75 diagnostic deposit optional</span>`;
    }));
  }

  const f = document.getElementById("bk2-form");
  const res = document.getElementById("bk2-out");
  if (f && res) {
    const calc = () => {
      const visits = Math.max(0, Number(f.visits.value) || 0);
      const ticket = Math.max(0, Number(f.ticket.value) || 0);
      const noshow = Math.max(0, Math.min(80, Number(f.noshow.value) || 0));
      const lostPerMonth = Math.round(visits * noshow / 10) / 10;
      const lostDollars = Math.round(visits * noshow / 100 * ticket);
      const savedDollars = Math.round(lostDollars * 0.5);
      res.innerHTML = `<h3>About ${lostPerMonth} missed slots a month</h3><p>At $${ticket.toLocaleString("en-US")} per job, ${noshow}% no-shows or drop-offs cost roughly $${lostDollars.toLocaleString("en-US")} a month. Reminders and deposits can win some of that back. If you saved half, that would be about $${savedDollars.toLocaleString("en-US")}. Half is only an example, not a promise.</p>`;
    };
    f.addEventListener("input", calc);
    f.addEventListener("submit", (e) => e.preventDefault());
    calc();
  }
};

module.exports = ({ head, nav, foot, end, ask, CTA, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const growth = plan("growth"), dominate = plan("dominate");
  const now = (p) => usd(p.price - SALE);
  const mid = now(growth), high = now(dominate);
  if (!growth.list.some((x) => x.includes("Online booking with deposits"))) throw Error("booking-scheduling.js: Growth missing Online booking with deposits");
  if (!growth.list.some((x) => x.includes("Maintenance reminders"))) throw Error("booking-scheduling.js: Growth missing Maintenance reminders");

  const FAQ = [
    ["Which MarcoSEO plans include online booking and reminders?", `Our Growth ($${mid} a month) and Dominate ($${high} a month) plans include online booking with optional deposits, automated confirmations, maintenance reminders and win-back texts.`],
    ["Can visitors see only open calendar times?", `Yes. Like the live booking card on our own <a href="book.html">consultation page</a>, busy slots in your Google Calendar are hidden automatically so two customers never double-book.`],
    ["Should we take a deposit on every job?", `No. Emergency repairs often book faster with a phone hold and clear dispatch fee, while planned installs or detailed shop work benefit from a refundable diagnostic deposit.`],
    ["Can our booking link appear right on Google Maps?", `Often, yes. Google lets you ${out("https://support.google.com/business/answer/6218037", "add booking links")} to many Business Profiles, so people can tap through to your calendar. Whether you see the option depends on your business type.`],
    ["What happens if a customer needs to reschedule?", `Every confirmation email and reminder text includes a clean move-or-cancel link so customers adjust times without calling your office twice.`]
  ];

  const url = "https://marcoseo.com/booking-scheduling.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Online Booking & Scheduling Systems", serviceType: "Online appointment scheduling, calendar sync, deposits and automated reminders", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  return head(
    "Online Booking & Scheduling for Service Businesses | MarcoSEO",
    "Let customers book open calendar slots with optional deposits, cut no-shows with automated reminders and bring past buyers back with maintenance texts.",
    "Online Booking & Scheduling | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/booking-scheduling.jpg"
  ) + nav("booking-scheduling") + `
<main id="main" class="bk2">
  <section class="bk2-hero">
    <div class="wrap bk2-hero__grid">
      <div>
        <h1>Online booking and scheduling that keeps trucks and chairs full.</h1>
        <p class="bk2-hero__sub">You should not need three days of phone tag to set a 30-minute estimate. MarcoSEO puts online booking on your site. Customers pick a time and get reminders, and you can ask for a deposit.</p>
        <div class="bk2-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html?service=booking">${CTA}</a>
          <a href="missed-call-text-back.html">Pair with 24/7 text-back</a>
        </div>
      </div>
      <div class="bk2-card" aria-label="Made-up interactive appointment slot selector">
        <div class="bk2-box">
          <h2>Pick an open estimate window (example)</h2>
          <div class="bk2-slots" role="group" aria-label="Select time slot">
            <button type="button" aria-pressed="true">Tue 9:00 AM</button>
            <button type="button" aria-pressed="false">Tue 1:30 PM</button>
            <button type="button" aria-pressed="false">Wed 8:30 AM</button>
            <button type="button" aria-pressed="false">Wed 2:00 PM</button>
            <button type="button" aria-pressed="false">Thu 10:00 AM</button>
            <button type="button" aria-pressed="false">Fri 11:30 AM</button>
          </div>
          <div class="bk2-dep" id="bk2-slot-out" aria-live="polite">
            <b>Held: Tue 9:00 AM</b>
            <span>Calendar synced &middot; $75 diagnostic deposit optional</span>
          </div>
        </div>
        <p class="bk2-cap">Busy calendar blocks stay hidden automatically so customers never double-book.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bk2-what-h">
    <div class="wrap bk2-media">
      <figure class="bk2-photo">
        <img src="assets/services/booking-scheduling.jpg" width="1200" height="675" alt="Open weekly calendar planner with pen on a desk" loading="eager">
        <figcaption>Clean scheduling turns website visitors into confirmed calendar jobs. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="bk2-what-h" class="rise"><span>Where scheduling breaks for local crews</span></h2>
        <p style="margin-top:1rem;color:var(--muted);">Most contact forms only send an email into your inbox. By the time you reply after hours, the homeowner already called two other companies.</p>
        <p style="margin-top:.85rem;color:var(--muted);">Real scheduling ties your <a href="web-design.html">website design</a> straight to your live calendar, confirms the appointment immediately, collects a deposit when appropriate, feeds your <a href="seo-dashboard.html">lead dashboard</a>, and sends polite reminders before you roll a truck. If you take a deposit, say in plain words next to the button when it is refunded.</p>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bk2-cad-h">
    <div class="wrap">
      <h2 id="bk2-cad-h" class="rise"><span>Four touchpoints that cut no-shows</span></h2>
      <div class="bk2-cadence">
        <article class="bk2-step"><small>Instant</small><h3>Calendar confirm</h3><p>Customer gets a confirmation email with reschedule and cancel links so nothing goes stale.</p></article>
        <article class="bk2-step"><small>24 hrs prior</small><h3>Day-before reminder</h3><p>Short text confirms someone will be home or unlocks a quick time change before your truck leaves.</p></article>
        <article class="bk2-step"><small>On the way</small><h3>Arrival window</h3><p>Clear two-hour arrival note keeps homeowners off the phone asking when you arrive.</p></article>
        <article class="bk2-step"><small>6 to 12 mos</small><h3>Maintenance win-back</h3><p>Gentle reminder texts bring past customers back for seasonal tune-ups, recalls or coatings.</p></article>
      </div>
    </div>
  </section>

  <section class="ruled" aria-labelledby="bk2-calc-h">
    <div class="wrap">
      <h2 id="bk2-calc-h" class="rise"><span>Estimate what missed slots and no-shows cost you</span></h2>
      <p class="lead">Adjust the numbers below with your real shop volume.</p>
      <div class="bk2-calc">
        <form id="bk2-form" class="bk2-form" novalidate>
          <label for="bk2-v">Scheduled visits per month</label>
          <input id="bk2-v" name="visits" type="number" min="1" value="40">
          <label for="bk2-t">Average job value ($)</label>
          <input id="bk2-t" name="ticket" type="number" min="50" value="450">
          <label for="bk2-n">No-show or unconfirmed drop rate (%)</label>
          <input id="bk2-n" name="noshow" type="number" min="0" max="80" value="10">
        </form>
        <div id="bk2-out" class="bk2-out" aria-live="polite"></div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Booking and scheduling questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("booking-scheduling").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
