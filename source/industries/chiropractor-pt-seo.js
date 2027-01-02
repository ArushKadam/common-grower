// The words and layout of chiropractor-pt-seo.html. build.js passes in the shared parts of the site.
// Main searches: "chiropractor seo", "physical therapy seo", "chiropractic seo agency", "local seo for physical therapists".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const VISITS=[
 {id:"acute",label:"Acute pain",query:"sciatica chiropractor open today",
  mindset:"They woke up unable to turn their neck or sit at a desk, and they want relief this week.",
  page:"Same-week back and neck pain evaluation",
  points:[
   "Whether same-day or next-morning evaluations are open",
   "What happens on visit one: orthopedic exam, movement screen, and when imaging is needed",
   "Accepted insurance plans alongside transparent cash-pay eval pricing"
  ],
  reply:"Sorry we missed your call while with a patient. Are you dealing with sudden back or neck pain today? Reply with a good callback time and we will check our afternoon eval slots."},
 {id:"rehab",label:"Post-injury rehab",query:"physical therapy after knee surgery near me",
  mindset:"They have a surgical date or sports injury and need structured multi-week progression.",
  page:"Post-op and sports physical therapy",
  points:[
   "Whether your state allows direct access or requires a physician referral",
   "Who runs the sessions: one-on-one PT time versus assistant handoffs",
   "Typical 6 to 12 week milestones and home exercise support"
  ],
  reply:"Thanks for calling Oakridge Spine and PT. Are you starting rehab after surgery or an injury? Let us know if you already have a script or want direct-access booking."},
 {id:"maint",label:"Maintenance care",query:"sports mobility physical therapy near me",
  mindset:"Pain has settled, and they want strength, posture, or recurring athletic tune-ups.",
  page:"Ongoing mobility and wellness visits",
  points:[
   "Clear visit frequency and cash wellness package pricing",
   "Strength and mobility goals rather than open-ended spinal claims",
   "Easy online rebooking or reminder texts between monthly check-ins"
  ],
  reply:"Hi, thanks for checking in. Are you looking to book a follow-up mobility session or join a monthly maintenance schedule?"}
];

const MONTHS=[
 ["Month 1","Google profile, tracking and core pages","We verify Chiropractor and Physical Therapy Clinic categories, enable missed-call text-back while providers are in rooms, and tune your top five condition and evaluation pages."],
 ["Month 2","Condition, rehab and direct-access pages","We build separate pages for sciatica, post-op rehab, sports injuries, and maintenance care, written in plain, evidence-grounded language."],
 ["Month 3","Evaluations, care-plan tracking and reviews","We review which searches turned into completed multi-visit care plans, refine pages near page one, and build compliant review requests."]
];

const FIRST=[
 ["Run the three visit searches yourself",`Use our <a href="index.html#free-check">free check</a> for acute back pain, post-op physical therapy, and sports mobility in your town. See where hospital directories sit above your clinic.`],
 ["Keep clinical claims aligned with NIH evidence",`Avoid promising cures for unrelated systemic diseases. Stick to what clinical evidence supports, as outlined in the ${out("https://www.nccih.nih.gov/health/chiropractic-in-depth","NIH NCCIH overview of chiropractic care")}.`],
 ["Check Google guidance before hiring any agency",`Read ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google Search Central")} so you know how search rankings work and why you should avoid any company promising guaranteed #1 placement.`],
 ["Explain direct access and insurance on every page","Patients often delay booking because they think they need a physician referral first. State your state direct-access rules and accepted plans near the top."],
 ["Separate acute relief from long-term rehab","Put urgent back and neck pain, post-surgical physical therapy, and recurring wellness visits on separate pages with distinct calls to action."],
 ["Send an automatic text when providers are hands-on","You cannot step out of an adjustment or manual therapy session to answer the front desk. A quick text holds the patient until you call back."]
];

const PAGE_JS=()=>{
 const buttons=[...document.querySelectorAll(".ch-tabs button")];
 const qEl=document.getElementById("ch-v-q"),mEl=document.getElementById("ch-v-mind"),pEl=document.getElementById("ch-v-page"),lEl=document.getElementById("ch-v-list"),rEl=document.getElementById("ch-v-reply");
 if(buttons.length&&qEl&&mEl&&pEl&&lEl&&rEl){
  const pick=btn=>{
   buttons.forEach(b=>b.setAttribute("aria-pressed",b===btn?"true":"false"));
   qEl.textContent=btn.dataset.query;
   mEl.textContent=btn.dataset.mind;
   pEl.textContent=btn.dataset.page;
   rEl.textContent=btn.dataset.reply;
   const items=JSON.parse(btn.dataset.list);
   lEl.innerHTML=items.map(x=>`<li>${x}</li>`).join("");
  };
  buttons.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("ch-sum"),say=document.getElementById("ch-out");
 if(f&&say){
  const sum=()=>{
   const p=f.plan.selectedOptions[0].dataset,visit=+f.visit.value,len=+f.visits.value,rate=+f.rate.value;
   if(visit<=0||len<=0||rate<=0||rate>100){
    say.innerHTML="<p>Enter a positive profit per visit, average visits per care plan, and an evaluation booking rate from 1 to 100.</p>";
    return;
   }
   const cost=+p.month+p.setup/12;
   const planProfit=visit*len;
   const plansNeeded=Math.ceil(cost/planProfit);
   const evalsNeeded=Math.ceil(plansNeeded/(rate/100));
   say.innerHTML="<p><b>"+plansNeeded.toLocaleString("en-US")+(plansNeeded==1?" new care plan":" new care plans")+" a month</b> to break even ($"+Math.round(planProfit).toLocaleString("en-US")+" profit per completed plan).</p><p>That takes about "+evalsNeeded.toLocaleString("en-US")+(evalsNeeded==1?" new evaluation call":" new evaluation calls")+" a month.</p>";
  };
  f.addEventListener("input",sum);
  f.addEventListener("submit",e=>e.preventDefault());
  sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),topPlan=plans.at(-1);
 const now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(topPlan),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[
  ["starter","Missed-call text-back"],
  ["starter","On-page SEO for 5 service pages"],
  ["growth","AI receptionist for calls and texts 24/7"],
  ["growth","Maintenance reminders"],
  [topPlan.id,"top 3 on Google Maps in 90 days, or the next month is free"]
 ])if(!plan(id).list.some(x=>x.includes(w)))throw Error("chiropractor-pt-seo.js: the "+id+" plan no longer lists: "+w);

 const swap=(t,list)=>list.reduce((x,[a,b])=>{
  if(!x.includes(a))throw Error("chiropractor-pt-seo.js: the shared screen no longer has: "+a);
  return x.split(a).join(b);
 },t);

 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M16 7v18M12 11h8M11 16h10M12 21h8" stroke="#FF9254" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#51575E"/><path d="M10 16h12M16 10v12" stroke="#FAFBFB" stroke-width="2.6" stroke-linecap="round"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","chiropractor near me"],["roofer+near+me","chiropractor+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Spine Care &amp; Physical Therapy | Oakridge Spine &amp; PT"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Same-week back pain relief, post-op rehab and sports PT. Direct access available from a <b>chiropractor near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Spine &amp; PT"],["oakridgeroofing.com","oakridgespinept.com"],["Roofing contractor","Chiropractor"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Clear first-visit exam, explained my recovery timeline, and did not lock me into a year-long contract."],
  ["How do I know if my roof needs a repair?","Do I need a doctor referral for physical therapy?"],
  ["Can a roof leak be fixed in the rain?","How long is a first chiropractic evaluation?"],
  ["Who do I call for a leaking roof?","Does insurance cover spinal and PT care plans?"],
  ["How long does a roof repair take?","When should I switch from acute care to rehab?"],
  ["Summit Ridge Roofing","Summit Ridge Rehab &amp; PT"],["summitridgeroofing.com/emergency","summitridgerehab.com/back-pain"],
  ["Emergency Roof Leak Repair &amp; Tarping","Sciatica &amp; Sports Physical Therapy"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","One-on-one orthopedic evaluations, manual therapy, and guided strength plans with transparent pricing."],
  ["Free Leak Estimate","Book Eval"],["Storm Repair","Insurance"]
 ]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","ch-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  if(!t.includes(clock)||!t.includes(who))throw Error("chiropractor-pt-seo.js: the shared phone screen has changed");
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const acuteSms=phone("8:16","Devon Brooks","8:14 AM",[[1,"Sorry we missed your call while with a patient at Oakridge Spine and PT. Are you calling for acute pain or post-op rehab?"],[0,"Pulled my lower back lifting boxes this morning."],[1,"We have a 1:30 PM evaluation open today. Would you like us to hold it and send your intake link?"],[0,"Yes, 1:30 PM works."]], "Booked: Today 1:30 PM");
 const rehabSms=phone("3:05","Nadia Cruz","3:02 PM",[[1,"Hi Nadia, checking in after week 3 of shoulder rehab. Ready to lock in next week's two sessions?"],[0,"Yes, Tuesday and Friday mornings work best."],[1,"Both 9:00 AM spots are saved for you. See you Tuesday."],[0,"Thank you."]], "Confirmed: Tue &amp; Fri 9 AM");

 const FAQ=[
  ["How much does chiropractor and physical therapy SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} for Google and Yelp profile cleanup, five core service pages, two articles a month, and missed-call text-back. Ad spend on our top tier is extra.`],
  ["How long does chiro and PT SEO take to bring new evaluations?",`Plan on months, not days. Google Business Profile fixes can lift Map visibility sooner, while condition and post-op rehab pages often take several months in crowded metro areas.`],
  ["Should chiropractic care and physical therapy share one page or have separate pages?",`Give each condition and service track its own page. A patient searching for sciatica relief today and a patient searching for post-ACL physical therapy want very different answers.`],
  ["Does my clinic need a blog full of generic posture tips?",`No. One clear page explaining your first-visit exam, direct-access rules, insurance acceptance, and condition roadmap outperforms dozens of thin blog posts.`],
  ["Should we run Google Ads or SEO first?",`If treatment rooms have open hours next week, run targeted search ads alongside fast missed-call text-back. Build SEO alongside ads so organic Map and search calls reduce your cost per care plan.`],
  ["Can you guarantee first place on Google for chiropractor or PT searches?",`No. Nobody controls Google rankings. Our top plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]
 ];

 const url="https://marcoseo.com/chiropractor-pt-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Chiropractor and Physical Therapy SEO",serviceType:"Search engine optimization and patient follow-up for chiropractic clinics and physical therapists",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Paid ad spend on our top plan is extra. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which chiropractic or PT clinics have you done this for?","None yet. You would be our first chiropractic or physical therapy client. Oakridge Spine and PT and every screen on this page are made-up examples. On the call, we review your live rankings and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of anyone promising #1 rankings")}. Our top plan covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another chiro or PT clinic in my town?","City exclusivity comes with our top plan only. Starter and Growth do not exclude nearby clinics, so ask before selecting a plan."],
  ["What do I own if I leave?",`Your website, your domain, your condition pages, and primary ownership of your Google Business Profile remain yours.`]
 ];

 return head("Chiropractor & Physical Therapy SEO | MarcoSEO","Chiropractor and physical therapy SEO that turns acute pain, post-op rehab and mobility searches into booked care plans. See visit toggles, care-plan math and free checks.","Chiropractor and PT SEO for booked care plans",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="chiro">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Chiropractor and PT SEO for clinics that want booked care plans.</h1>
        <p>MarcoSEO helps chiropractic clinics and physical therapy practices show up on Google Maps, local search and ChatGPT when someone wakes up with back pain, starts post-op rehab or wants ongoing mobility care, then answers missed calls while providers are with patients.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ch-from">Plans from $${low} a month. <a href="#ch-cost">See what it has to earn</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ch-what ruled" aria-labelledby="ch-what-h">
    <div class="wrap">
      <h2 id="ch-what-h" class="rise"><span>What is chiropractor and PT SEO?</span></h2>
      <p class="ch-big">It is the work that puts your clinic in front of local patients searching for acute pain relief, post-surgical rehab, and ongoing mobility care, without relying solely on physician referrals or ad clicks.</p>
      <div class="ch-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have evaluation slots open each week for new care plans","Your clinic clearly states insurance, cash rates, and referral rules","You can build momentum over months rather than expecting instant clicks"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ch-wait">
            <li>Front-desk voicemails wait until the next morning. Fix phone follow-up first</li>
            <li>You need new patients on the table this Thursday. Use paid ads, not SEO alone</li>
            <li>Your Google profile has fewer than 15 patient reviews. Collect those first, they are free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ch-toggle ruled" aria-labelledby="ch-toggle-h">
    <div class="wrap">
      <h2 id="ch-toggle-h" class="rise"><span>Acute pain vs rehab vs maintenance visits</span></h2>
      <p class="lead">Switch between the three visit types below to see what patients search, what belongs on that page, and how to reply when your team misses their call.</p>
      <div class="ch-tabs" role="group" aria-label="Visit type toggle">
        ${VISITS.map((v,i)=>`<button type="button" aria-pressed="${i==0?"true":"false"}" data-query="${v.query}" data-mind="${v.mindset}" data-page="${v.page}" data-reply="${v.reply}" data-list='${JSON.stringify(v.points)}'>${v.label}</button>`).join("")}
      </div>
      <div class="ch-panel" aria-live="polite">
        <div class="ch-panel__head">
          <p class="ch-q">${I("search")}<span id="ch-v-q">${VISITS[0].query}</span></p>
          <div>
            <h3 id="ch-v-page">${VISITS[0].page}</h3>
            <p id="ch-v-mind">${VISITS[0].mindset}</p>
          </div>
        </div>
        <div class="ch-panel__body">
          <div>
            <h4>Must-have details on this page</h4>
            <ul class="ch-list" id="ch-v-list">${VISITS[0].points.map(x=>`<li>${x}</li>`).join("")}</ul>
          </div>
          <div class="ch-reply-box">
            <h4>First missed-call text</h4>
            <p id="ch-v-reply">${VISITS[0].reply}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="ch-months ruled" aria-labelledby="ch-months-h">
    <div class="wrap">
      <h2 id="ch-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">A plain sequence designed around clinic evaluations and multi-week patient recovery.</p>
      <div class="ch-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ch-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ch-proof ruled" aria-labelledby="ch-proof-h">
    <div class="wrap">
      <h2 id="ch-proof-h" class="rise"><span>Hands-on providers cannot answer the desk phone</span></h2>
      <p class="lead">Whether a patient has sudden lower-back pain or is booking week four of shoulder rehab, a quick text keeps them on your schedule instead of calling the clinic down the street.</p>
      <div class="ch-screens">
        <figure><div aria-hidden="true">${acuteSms}</div><figcaption><h3>Acute back pain caught between visits</h3><p>Holds a same-day evaluation slot and sends the intake form link right away.</p></figcaption></figure>
        <figure><div aria-hidden="true">${rehabSms}</div><figcaption><h3>Rehab care-plan check-in</h3><p>Keeps multi-week physical therapy patients from dropping off mid-plan.</p></figcaption></figure>
      </div>
      <p class="ch-src">Oakridge Spine and PT, Devon Brooks, and Nadia Cruz are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="ch-first ruled" aria-labelledby="ch-first-h">
    <div class="wrap ch-split">
      <div><h2 id="ch-first-h" class="rise"><span>Six free things before you pay anyone</span></h2><p class="lead">All free. External NIH and Google Search Central links verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ch-cost ruled" id="ch-cost" aria-labelledby="ch-cost-h">
    <div class="wrap">
      <h2 id="ch-cost-h" class="rise"><span>Care-plan break-even calculator</span></h2>
      <p class="lead">Our chiropractor and PT SEO plans run from $${low} to $${high} a month, plus setup. Measure against your profit across a full care plan, not a single copay.</p>
      <div class="ch-cost__in">
        <form id="ch-sum" class="ch-sum" novalidate>
          <h3>Would it pay for your clinic?</h3>
          <label for="ch-p">Plan</label>
          <select id="ch-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="ch-pair">
            <div><label for="ch-v">Profit per visit</label><span class="ch-in"><i>$</i><input id="ch-v" name="visit" type="number" inputmode="numeric" min="1" value="75"></span></div>
            <div><label for="ch-len">Visits per care plan</label><span class="ch-in"><input id="ch-len" name="visits" type="number" inputmode="numeric" min="1" value="8"></span></div>
          </div>
          <label for="ch-r">Evaluation calls that start a care plan</label>
          <span class="ch-in"><input id="ch-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="60"><i>%</i></span>
          <div class="ch-out" id="ch-out" aria-live="polite"></div>
          <p class="ch-src">$75 profit per visit, 8 visits per plan, and 60% start rate are made-up examples. Enter your own clinic numbers. Setup is spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="ch-price" aria-labelledby="ch-price-h">
          <h3 id="ch-price-h">Starter plan</h3>
          <p class="ch-price__n"><b>$${low}</b> a month</p>
          <p class="ch-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="ch-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="ch-ask ruled" aria-labelledby="ch-ask-h">
    <div class="wrap">
      <h2 id="ch-ask-h" class="rise"><span>Ask every chiro and PT SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from clinic owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
