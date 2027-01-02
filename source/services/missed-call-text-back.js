// Missed-Call Text-Back & 24/7 Lead Follow-Up service page (missed-call-text-back.html)
// Main searches: "missed call text back for contractors", "missed call text back", "24/7 lead follow up"

const out = (url, words) => `<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const THREADS = [
  ["Roofer", "4:21", "Dana Reyes", "Hi, this is Hill Roofing. Sorry we missed your call, we are on a job. Is water coming in now?", "Yes, by the kitchen light", "Turn that light off and put a bucket under it. I can be there at 5:30.", "Today, 5:30 PM"],
  ["Plumber", "11:08", "Lee Park", "Hi, this is Hill Plumbing. Sorry we missed your call, we are on a job. Is something leaking right now?", "Water heater. It is all over the garage", "Shut the cold valve on top of it. I can be there by 1.", "Today, 1:00 PM"],
  ["Electrician", "2:36", "Sam Ortiz", "Hi, this is Hill Electric. Sorry we missed your call. Sparks or a burning smell? Call 911. What is wrong?", "No smell. Half the kitchen is dead", "OK. Leave that breaker off. I can look at it at 8 tomorrow.", "Tomorrow, 8:00 AM"],
  ["Remodeler", "10:14", "Ana Cole", "Hi, this is Hill Remodeling. Sorry we missed your call, we are on a job. What are you hoping to have done?", "New bathroom, the tub is coming out", "Good timing. Can I come measure Thursday at 4?", "Thursday, 4:00 PM"]
];

const TRADES = [
  ["Roofing", "Hill Roofing", "Is water coming in now?", "A leak and a quote for next spring need different replies. This sorts them in one question."],
  ["Plumbing", "Hill Plumbing", "Is something leaking right now?", "If the answer is yes, your next text can tell them how to shut the water off."],
  ["Heating and cooling", "Hill Heating and Air", "Is your heat or AC out right now?", "No heat goes to the front of the line. A tune-up can wait until you are off the job."],
  ["Electrical", "Hill Electric", "Sparks or a burning smell? Call 911. What is wrong?", "Safety goes first, because you may not see their answer for an hour."],
  ["Remodeling", "Hill Remodeling", "What are you hoping to have done?", "Nobody is in a rush here. An open question gets you the size of the job."],
  ["Landscaping", "Hill Landscaping", "What do you need done, and in which town?", "The town tells you if the drive is worth it."]
];

const WHEN = ["within the hour", "by 6 tonight", "tomorrow morning"];

const FAILS = [
  ["Your voicemail answers first", "The phone system sees an answered call, so nothing is sent.", "Turn voicemail off, or make it wait longer than the forwarding does."],
  ["Your number is not registered", `US phone companies want a business registered before software can text for it. Twilio ${out("https://www.twilio.com/docs/api/errors/30034", "blocks texts from unregistered numbers")}.`, `Register before you need it. Twilio says the review takes ${out("https://www.twilio.com/docs/messaging/compliance/a2p-10dlc/quickstart", "up to 5 business days")} for standard uses.`],
  ["They called from a landline", `A text to a landline ${out("https://www.twilio.com/docs/api/errors/30006", "does not arrive")}, and the caller never knows you tried.`, "Look at your missed calls at lunch and at the end of the day. Call those people."],
  ["Your supplier gets it too", "So does your crew, and your mother.", "Keep the words plain enough that nobody minds. Ask if the tool can skip people you know."],
  ["They call three times and get three texts", "Now you look like a robot.", "One text is enough. Ask how long the tool waits before it texts the same person again."],
  ["They answer, and nobody writes back", "This is worse than no text, because you promised one.", "Pick one person who reads replies. Only promise a time you can keep."]
];

const TEST = [
  "Call your business from a phone it does not know. Do not pick up.",
  "Count the seconds until the text lands. If a minute goes by, find out why.",
  "Answer the text. See who gets it, and how loud their phone is.",
  "Call again right away. You should not get a second text.",
  "Reply STOP. Then call once more. Nothing should come."
];

const PAGE_JS = () => {
  const tabs = [...document.querySelectorAll(".mc-tabs button")];
  const threads = [...document.querySelectorAll(".mc-thread")];
  tabs.forEach((b, i) => b.addEventListener("click", () => {
    tabs.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    threads.forEach((t, n) => t.classList.toggle("is-on", n === i));
  }));

  const f = document.getElementById("mc-form");
  const msg = document.getElementById("mc-msg");
  const len = document.getElementById("mc-len");
  const why = document.getElementById("mc-why");
  const copy = document.getElementById("mc-copy");
  if (!f || !msg || !len || !why || !copy) return;

  const write = () => {
    const t = f.trade.selectedOptions[0].dataset;
    const name = f.biz.value.trim() || t.name;
    const text = "Hi, this is " + name + ". Sorry we missed your call. " + t.ask + " We will reply " + f.when.value + "." + (f.stop.checked ? " Reply STOP to opt out." : "");
    const plain = /^[\x20-\x5A\x5F\x61-\x7A\n]*$/.test(text);
    const n = text.length;
    const parts = n <= (plain ? 160 : 70) ? 1 : Math.ceil(n / (plain ? 153 : 67));
    msg.textContent = text;
    why.textContent = t.why;
    f.biz.placeholder = t.name;
    len.textContent = n + " characters. " + (parts === 1 ? "Fits in one text." : "Counts as " + parts + " texts." + (plain ? "" : " A special character in the name makes it longer."));
    copy.textContent = "Copy this text";
  };

  f.addEventListener("input", write);
  f.addEventListener("submit", (e) => e.preventDefault());
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(msg.textContent);
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Select and copy above";
    }
  });
  write();
};

module.exports = ({ head, nav, foot, end, ask, shots, CTA, I, plans, SALE, usd, END_FONTS }) => {
  const plan = (id) => plans.find((p) => p.id === id);
  const starter = plan("starter"), growth = plan("growth");
  const now = (p) => usd(p.price - SALE);
  const low = now(starter), mid = now(growth), fee = starter.fee.replace(/^Plus /, "");
  if (!starter.list.includes("Missed-call text-back")) throw Error("missed-call-text-back.js: Starter missing Missed-call text-back");
  if (!growth.list.some((x) => x.includes("AI receptionist for calls and texts 24/7"))) throw Error("missed-call-text-back.js: Growth missing 24/7 AI receptionist");

  const FAQ = [
    ["Do I need a new phone number?", `Usually not. You keep your number and forward the calls you do not answer. On a Verizon cell phone, ${out("https://www.verizon.com/support/call-forwarding-faqs/", "*71 plus a number")} forwards only unanswered calls, and *73 stops it. Other carriers do it their own way.`],
    ["Is missed call text back legal?", `Keep the text about their call, say who you are, and leave out coupons. When someone replies STOP, stop. Federal rules under ${out("https://www.law.cornell.edu/cfr/text/47/64.1200", "47 CFR 64.1200")} give no more than 10 business days, though automated tools stop immediately. Ask a lawyer about your state.`],
    ["What is the difference between missed-call text-back and 24/7 follow-up?", `Missed-call text-back (included in Starter at $${low} a month plus ${fee}) sends the opening text when you miss a call. Our Growth plan ($${mid} a month) adds a 24/7 AI receptionist that answers questions, gives estimates and books onto your calendar.`],
    ["Will it work if I have no office staff?", `Yes, if you read your texts between jobs. The opening text buys you breathing room while your hands are full.`],
    ["How many missed calls will turn into jobs?", `We do not have a client conversion number to quote, so count your missed calls for two weeks first. If you miss two, you may not need software. If you miss twenty, you do.`]
  ];

  const url = "https://marcoseo.com/missed-call-text-back.html";
  const plain = (t) => t.replace(/<span class="vh">.*?<\/span>/g, "").replace(/<[^>]+>/g, "");
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Missed Call Text Back & 24/7 Lead Follow-Up", serviceType: "Automatic text reply to missed calls and 24/7 booking follow-up", url, areaServed: "US", provider: { "@type": "Organization", "@id": "https://marcoseo.com/#organization", name: "MarcoSEO", url: "https://marcoseo.com/" } },
      { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) }
    ]
  });

  const top = shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night", "mc-phone");
  const bottom = shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage", "Text message");
  const phone = ([, clock, who, a, b, c, done], i) => {
    const t = top.replace("9:48", clock).replace(">NM<", `>${who.split(" ").map((w) => w[0]).join("")}<`).replace("Nathan Miller", who);
    return `<div class="mc-thread${i ? "" : " is-on"}">${t}<p class="i-when"><b>Missed call</b> from ${who}</p><p class="mc-tag">Sent for you</p><p class="bub-out">${a}</p><p class="bub-in">${b}</p><p class="mc-tag">You, when your hands are free</p><p class="bub-out">${c}</p><p class="booked">${I("check")}${done}</p>${bottom}</div>`;
  };

  return head(
    "Missed Call Text Back & 24/7 Lead Follow-Up | MarcoSEO",
    "Text back calls you miss on a job and book leads around the clock. Write your text free, see six reasons texts fail and test yours in five minutes.",
    "Missed Call Text Back | MarcoSEO",
    `<script type="application/ld+json">${ld}</script>\n` + END_FONTS,
    "services/missed-call-text-back.jpg"
  ) + nav("missed-call-text-back") + `
<main id="main" class="mcall">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Missed call text back and 24/7 lead follow-up.</h1>
        <p>You are on a ladder or under a sink and the phone rings out. MarcoSEO sets up missed call text back for contractors across the United States with 24/7 lead follow up, keeping callers off your competitor's line.</p>
        <a class="btn btn--primary btn--big" href="book.html?service=follow-up">${CTA}</a>
        <p class="mc-from">Or <a href="#mc-write">write your own text free</a></p>
      </div>
      <figure class="mc-show">
        <div class="mc-tabs" role="group" aria-label="Pick a trade">${THREADS.map(([t], i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join("")}</div>
        <div class="mc-threads">${THREADS.map(phone).join("")}</div>
        <figcaption>Made-up text examples across four local trades.</figcaption>
      </figure>
    </div>
  </section>

  <section class="mc-what ruled" aria-labelledby="mc-what-h">
    <div class="wrap mc-photo-row">
      <figure class="mc-photo">
        <img src="assets/services/missed-call-text-back.jpg" width="1200" height="675" alt="Electrician in hard hat and work gloves repairing panel wiring" loading="lazy">
        <figcaption>You cannot answer a phone with live wires or tools in both hands. Editorial photo, not a MarcoSEO client.</figcaption>
      </figure>
      <div>
        <h2 id="mc-what-h" class="rise"><span>What it does, and when to skip it</span></h2>
        <p class="mc-big" style="margin-top:1rem;">When an inbound call goes unanswered, software sends the caller a short text in seconds. They reply in the same thread, and you or our 24/7 receptionist send them to <a href="booking-scheduling.html">online booking</a>. After the job wraps, follow up cleanly with <a href="review-management.html">review requests</a> or track results against your <a href="local-seo.html">local SEO</a>.</p>
        <div class="mc-fit">
          <p><b>It fits you if</b> you lose calls because you are driving, climbing or with a customer, and you can check replies or want 24/7 booking.</p>
          <p><b>Skip it if</b> an office dispatcher already answers every ring live, or if nobody reads replies within the hour.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="mc-write ruled" id="mc-write" aria-labelledby="mc-write-h">
    <div class="wrap">
      <h2 id="mc-write-h" class="rise"><span>Write your missed-call text free</span></h2>
      <p class="lead">No sign-up. Pick your trade, enter your business name and check the SMS length.</p>
      <div class="mc-tool">
        <form id="mc-form" novalidate>
          <label for="mc-t">Your trade</label>
          <select id="mc-t" name="trade">${TRADES.map(([t, n, q, w]) => `<option data-name="${n}" data-ask="${q}" data-why="${w}">${t}</option>`).join("")}</select>
          <label for="mc-b">Business name</label>
          <input id="mc-b" name="biz" type="text" maxlength="60" autocomplete="organization" placeholder="${TRADES[0][1]}">
          <label for="mc-w">When you can really reply</label>
          <select id="mc-w" name="when">${WHEN.map((w) => `<option>${w}</option>`).join("")}</select>
          <label class="mc-check"><input type="checkbox" name="stop" checked> <span>Include STOP opt-out line</span></label>
        </form>
        <div class="mc-out">
          <p id="mc-msg" class="mc-msg" aria-live="polite"></p>
          <p id="mc-len" class="mc-len"></p>
          <button id="mc-copy" type="button" class="btn btn--primary">Copy this text</button>
          <p class="mc-why"><b>Why this question:</b> <span id="mc-why">${TRADES[0][3]}</span></p>
        </div>
      </div>
      <p class="mc-src">A plain text holds ${out("https://www.twilio.com/docs/glossary/what-sms-character-limit", "160 characters, or 70 with an emoji in it")}. Longer ones send as multiple segments.</p>
    </div>
  </section>

  <section class="mc-fail ruled" aria-labelledby="mc-fail-h">
    <div class="wrap">
      <h2 id="mc-fail-h" class="rise"><span>Six ways missed-call texts quietly fail</span></h2>
      <div class="mc-fails">
        ${FAILS.map(([h, p1, p2]) => `<article class="mc-fail-card"><h3>${h}</h3><p>${p1}</p><p>${p2}</p></article>`).join("")}
      </div>
      <h3 style="margin-top:2.4rem;font-size:1.45rem;">Five-minute test after turning it on</h3>
      <ol class="mc-test">
        ${TEST.map((t) => `<li>${t}</li>`).join("")}
      </ol>
    </div>
  </section>

  <section class="mc-opt ruled" aria-labelledby="mc-way-h">
    <div class="wrap">
      <h2 id="mc-way-h" class="rise"><span>Three ways to get it running</span></h2>
      <div class="mc-ways">
        <article class="mc-way"><small>Free</small><h3>Your phone's built-in decline text</h3><p>Tap "Reply with message" when a call rings. Works free if you see the screen ring, does nothing when your hands are busy.</p></article>
        <article class="mc-way mc-way--pick"><small>$${low}/mo + setup</small><h3>MarcoSEO Starter plan</h3><p>Includes registered missed-call text-back alongside Google and Yelp profiles, SEO for five service pages and two articles a month.</p></article>
        <article class="mc-way"><small>$${mid}/mo + setup</small><h3>MarcoSEO Growth 24/7</h3><p>Adds an AI receptionist for calls and texts around the clock, online booking with deposits and your live lead dashboard.</p></article>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Missed-call questions</span></h2>
      <div class="asks">
        ${FAQ.map((x) => ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
` + end() + foot("missed-call-text-back").replace("</body>", `<script>(${PAGE_JS.toString()})()</script>\n</body>`);
};
