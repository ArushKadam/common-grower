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
 ["Month 1","Both categories, one phone","Chiropractor and physical therapy clinic categories where they are true, Yelp matched, missed-call text-back on, and five services agreed."],
 ["Month 2","A page per complaint","We work pages such as sciatica, post-surgical rehab and sports injuries, checked by your clinicians, plus two articles."],
 ["Month 3","Did they finish the plan?","We go through the dashboard with you, ask which callers started and kept a care plan, and shift the pages toward those."]
];

const FIRST=[
 ["Answer the referral question out loud","Many people wait because they think a doctor must send them. State your state's direct-access rule and the plans you take, near the top."],
 ["Claim only what the evidence supports",`No cures for unrelated disease. The ${out("https://www.nccih.nih.gov/health/chiropractic-in-depth","NIH's overview of chiropractic care")} is a sober place to check.`],
 ["Write down the first visit","What you examine, how long it takes, what to wear and what it costs."],
 ["Split today's pain from eight weeks of rehab","They are different searches and different buttons."],
 ["Search your town three ways","Use our <a href=\"index.html#free-check\">free check</a> for back pain, post-surgery physical therapy and sports mobility."],
 ["Read before you hire",`${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google's page on hiring an SEO")} warns you off anyone promising first place.`]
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
  ["What does chiropractor and physical therapy SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five service pages, two articles a month and missed-call text-back. Ad spend on the top tier is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Which clinics have you worked with?","None yet. You would be our first. Oakridge Spine and PT, Devon Brooks and Nadia Cruz are made up."],
  ["When will new evaluations arrive?",`Plan on months. Profile fixes can show before condition pages do.`],
  ["One page for both disciplines?",`Give each complaint and service its own. A sciatica searcher and an ACL rehab patient want different things.`],
  ["Do we need a blog of posture tips?",`One clear page on the first visit, referrals and insurance is worth more than dozens of thin posts.`],
  ["Open hours next week. Ads or SEO?","Ads for next week, with a text on missed calls. SEO for later months."],
  ["Can you promise first place?","No. Nobody controls Google. The top plan has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free."],
  ["Will you help the clinic across town too?","City exclusivity comes only with Dominate."],
  ["What do we keep?","Your website, domain, pages and primary ownership of your Google Business Profile."]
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

 return head("Chiropractor & Physical Therapy SEO | MarcoSEO","Chiropractor and physical therapy SEO: pages for pain, rehab and maintenance visits, clear referral rules and what a full care plan is worth.","Chiropractor and PT SEO for pain and rehab",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="chiro">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Chiropractor and physical therapy SEO for pain, rehab and upkeep visits.</h1>
        <p>MarcoSEO helps people with a sore back or a new knee find your clinic on Google, and text back calls that ring while you are with a patient.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ch-from">Plans from $${low} a month. <a href="#ch-cost">Work out what a care plan is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ch-toggle ruled" aria-labelledby="ch-toggle-h">
    <div class="wrap">
      <h2 id="ch-toggle-h" class="rise"><span>Which patient is on the other end?</span></h2>
      <p class="lead">Pick a visit type: the search, the page and the first text.</p>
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

  <section class="ch-cost ruled" id="ch-cost" aria-labelledby="ch-cost-h">
    <div class="wrap">
      <h2 id="ch-cost-h" class="rise"><span>Count the whole plan, not one copay</span></h2>
      <p class="lead">Use profit per visit and visits per plan. Our plans are $${low} to $${high} a month, plus setup.</p>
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

  <section class="ch-first ruled" aria-labelledby="ch-first-h">
    <div class="wrap ch-split">
      <div><h2 id="ch-first-h" class="rise"><span>Fix what stops a patient from booking</span></h2><p class="lead">Free. NIH and Google pages opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ch-proof ruled" aria-labelledby="ch-proof-h">
    <div class="wrap">
      <h2 id="ch-proof-h" class="rise"><span>Your hands are on a patient</span></h2>
      <p class="lead">Starter sends a text when a call is missed. Care-plan reminders come with Growth.</p>
      <div class="ch-screens">
        <figure><div aria-hidden="true">${acuteSms}</div><figcaption><h3>Acute back pain caught between visits</h3><p>Offers a time. Booking links come with Growth.</p></figcaption></figure>
        <figure><div aria-hidden="true">${rehabSms}</div><figcaption><h3>Rehab care-plan check-in</h3><p>A nudge for a patient partway through. Comes with Growth.</p></figcaption></figure>
      </div>
      <p class="ch-src">Oakridge Spine and PT, Devon Brooks, and Nadia Cruz are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="ch-months ruled" aria-labelledby="ch-months-h">
    <div class="wrap">
      <h2 id="ch-months-h" class="rise"><span>What we do first, second, third</span></h2>
      <p class="lead">After a free 30-minute call.</p>
      <div class="ch-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ch-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ch-what ruled" aria-labelledby="ch-what-h">
    <div class="wrap">
      <h2 id="ch-what-h" class="rise"><span>Should your clinic do this now?</span></h2>
      <p class="ch-big">Chiropractor and PT SEO is the work of being found by people searching about their own pain or recovery, not only those a doctor sends.</p>
      <div class="ch-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have evaluation slots open","You can state insurance, cash rates and referral rules","You can wait months"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ch-wait">
            <li>Voicemails wait overnight. Fix that first</li>
            <li>You need patients by Thursday. Use ads</li>
            <li>Patients who got better were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Clinic owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
