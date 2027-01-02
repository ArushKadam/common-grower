// The words and layout of restoration-seo.html. build.js passes in the shared parts of the site.
// Main searches: "water damage restoration seo", "restoration seo", "mold remediation seo", "fire damage seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TIMELINE=[
 {
  id:"voicemail",
  label:"Voicemail only",
  at15:"Homeowner reaches voicemail while water runs through the kitchen ceiling.",
  at4:"Caller hangs up and dials the second emergency restoration listing on Google Maps.",
  at18:"Competitor answers live, asks for the shutoff valve status, and dispatches a drying truck.",
  at60:"Competitor van is setting air movers. You see a missed call at 7:00 AM.",
  verdict:"Lost loss-mitigation job"
 },
 {
  id:"textback",
  label:"15-sec text-back (Starter)",
  at15:"Instant SMS goes out: Is the main water valve shut off? Text your address and a photo.",
  at4:"Homeowner replies with photos of the wet drywall and stops dialing other numbers.",
  at18:"On-call project manager sees the photos and texts a firm arrival window.",
  at60:"Crew arrives with extractors and moisture meters while standing water is contained.",
  verdict:"Job held for your crew"
 },
 {
  id:"ai24",
  label:"24/7 AI dispatch (Growth)",
  at15:"AI receptionist answers immediately, walks caller through shutting off the main valve.",
  at4:"Captures street address, room count, insurance carrier, and confirms safety.",
  at18:"Emergency dispatch window is confirmed on your calendar and sent to the on-call tech.",
  at60:"Extraction equipment is unloading on-site within the first hour.",
  verdict:"Booked and dispatched in minutes"
 }
];

const CALLS=[
 ["water damage restoration near me","Water is spreading right now","They tap the first local company with open 24-hour status and fast pickup.",["Tap-to-call button above the fold","Clear 24/7 emergency dispatch coverage only if someone truly answers","Honest explanation of moisture mapping, extraction, and direct billing"]],
 ["burst pipe water extraction","A supply line or heater failed","They want fast dry-out before drywall and subfloors swell.",["Immediate valve shutoff instructions right at the top of the page","How air movers, dehumidifiers, and daily moisture logs work","Whether you coordinate direct documentation with property insurers"]],
 ["mold inspection and remediation","They spotted dark spots or musty air","They want real containment standards, not scare tactics.",["How containment barriers, HEPA filtration, and source moisture repair work","Link to primary EPA guidance on drying damp areas within 24 to 48 hours","Clear difference between testing, moisture repair, and remediation"]],
 ["fire and smoke damage cleanup","Soot, odor, or board-up after a fire","Homeowners or adjusters check certifications and emergency board-up speed.",["Emergency board-up and roof tarping response times","Soot removal, HEPA vacuuming, and odor steps for structure vs contents","Real local project notes and IICRC-trained technician details"]]];

const MONTHS=[
 ["Month 1","Google profile, 24/7 dispatch flow and core loss pages","We verify your Google Business Profile (Water damage restoration service, Fire damage restoration service), connect missed-call text-back, and build five pages around water, fire, mold, sewage, and structural drying."],
 ["Month 2","Insurance workflow, drying science and city pages","We publish clear pages explaining documentation, moisture logs, and mold prevention windows, plus local town pages built around real service territories."],
 ["Month 3","Night-call audit, reviews and map optimization","We review after-hours call and SMS response speed, send review links once final dry-out clears, and tighten pages sitting near the top of Maps."]];

const FIRST=[
 ["Test your midnight Google Maps result","Use our <a href=\"index.html#free-check\">free check</a> for water damage restoration in your city. See whether national lead brokers sit above your local office."],
 ["Cite federal mold drying timelines instead of hype",`Point homeowners to the ${out("https://www.epa.gov/mold","U.S. EPA Mold Guide")}, which explains drying water-damaged areas and items within 24 to 48 hours to help prevent mold growth.`],
 ["Be truthful about 24-hour phone status","Only mark 24 hours on Google Business Profile if a real person or live AI dispatch answers at 2:00 AM. Voicemail at night breaks caller trust fast."],
 ["Separate water, fire, sewage and mold onto distinct pages","Do not cram burst pipes, black-water cleanup, soot removal, and mold remediation onto one short page."],
 ["Send review requests once the drying logs are signed","Send a direct Google review link after equipment pickup and final walkthrough. Never offer gift cards or deductible credits for reviews."],
 ["Never send emergency callers to a generic contact form","When water is pouring through a ceiling, put tap-to-call and instant SMS text-back front and center."]];

const PAGE_JS=()=>{
 const modes=[...document.querySelectorAll(".rs-mbtn")];
 const steps=[...document.querySelectorAll(".rs-step")];
 const s15=document.getElementById("rs-t15"),s4=document.getElementById("rs-t4"),s18=document.getElementById("rs-t18"),s60=document.getElementById("rs-t60"),verd=document.getElementById("rs-verdict"),playBtn=document.getElementById("rs-play");
 let activeStep=3,timer=0;
 const paintStep=idx=>{
  activeStep=idx;
  steps.forEach((el,i)=>{
   el.setAttribute("aria-pressed",i===idx?"true":"false");
   el.classList.toggle("on",i<=idx);
  });
 };
 if(modes.length&&s15){
  const pickMode=b=>{
   modes.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const d=b.dataset;
   s15.textContent=d.at15;s4.textContent=d.at4;s18.textContent=d.at18;s60.textContent=d.at60;verd.textContent=d.verdict;
  };
  modes.forEach(b=>b.addEventListener("click",()=>pickMode(b)));
 }
 steps.forEach((el,i)=>el.addEventListener("click",()=>{clearInterval(timer);paintStep(i)}));
 if(playBtn){
  playBtn.addEventListener("click",()=>{
   clearInterval(timer);
   if(matchMedia("(prefers-reduced-motion: reduce)").matches){paintStep(3);return}
   let i=0;paintStep(0);
   timer=setInterval(()=>{i++;paintStep(i);if(i>=3)clearInterval(timer)},900);
  });
 }
 const f=document.getElementById("rs-sum"),say=document.getElementById("rs-out"),presets=[...document.querySelectorAll(".rs-preset")];
 if(f&&say){
  const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
   if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your profit per mitigation job, and a dispatch rate from 1 to 100.</p>";return}
   const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
   say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra mitigation job":" extra mitigation jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more emergency call":" more emergency calls")+" a month.</p>"};
  presets.forEach(b=>b.addEventListener("click",()=>{
   presets.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   f.profit.value=b.dataset.profit;sum();
  }));
  f.profit.addEventListener("input",()=>presets.forEach(x=>x.setAttribute("aria-pressed","false")));
  f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("restoration-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does restoration SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp optimization, five core pages, two articles a month, and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Can SEO replace third-party administrator (TPA) restoration referrals?",`SEO builds direct homeowner and property-manager calls over months so you depend less on low-margin TPA fee splits. Pair SEO with paid ads if you need trucks dispatched immediately.`],
  ["Why does response speed matter so much in water restoration?",`A homeowner watching water drip through drywall calls down Google Maps until someone answers. Instant text-back or a 24/7 AI receptionist keeps them on your thread while your tech prepares to roll.`],
  ["Should water, fire and mold have separate pages?",`Yes. Insurance adjusters and homeowners search by the exact loss type, and Google needs clear separation for water extraction, fire/smoke cleanup, and mold remediation.`],
  ["Do you give city exclusivity to one restoration company?",`City exclusivity is part of our Dominate plan only. Starter and Growth do not lock out another restorer in your area.`],
  ["Can you guarantee top Google Maps placement?",`No. Nobody controls Google rankings. Our Dominate plan carries a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`]];

 const url="https://marcoseo.com/restoration-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Restoration SEO",serviceType:"Local SEO and 24/7 dispatch lead capture for water, fire and mold restoration companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is posted on our home page.`],
  ["Which restoration companies have you done this for?","None yet. You would be our first restoration client. Every simulation timer, SMS thread, and job figure on this page is a made-up example. On our call, we check your live Maps visibility in your dispatch territory."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central warns business owners away from #1 guarantees. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Do you work with commercial property managers as well as homeowners?",`Yes. We build pages targeting facility managers, HOA boards, and commercial losses alongside residential water and fire emergencies.`],
  ["What do I own if we stop?",`Your website, domain, written pages, and primary ownership of your Google Business Profile remain yours.`]];

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","rs-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const waterSms=phone("11:43","Jordan Vance","11:42 PM",[[1,"Sorry we missed your call. Is water still flowing, and have you located the main shutoff valve?"],[0,"Turned off the main valve. Ceiling over kitchen island is dripping."],[1,"Good job shutting it off. Text your street address and our tech can arrive within 45 minutes."],[0,"742 Oak Ridge Rd, thank you."]],"Dispatched: 11:48 PM");
 const moldSms=phone("9:18","Claire Bennett","9:15 AM",[[1,"Sorry we missed your call. Is this an active leak or a mold concern after a past leak?"],[0,"Past leak behind laundry wall, drywall looks dark."],[1,"Understood. We inspect moisture behind the wall before quoting containment. Is 1:30 PM today open?"],[0,"1:30 PM works."]],"Booked: today 1:30 PM");

 const t0=TIMELINE[1];
 const timerSim=`<aside class="rs-sim" aria-labelledby="rs-sim-h">
        <div class="rs-sim__head">
          <div>
            <h2 id="rs-sim-h">60-Minute Dispatch Speed Timer</h2>
            <p>11:42 PM emergency call. Compare what happens in the first hour.</p>
          </div>
          <button type="button" class="rs-play" id="rs-play">Replay 60 min</button>
        </div>
        <div class="rs-modes" role="group" aria-label="Choose response setup">
          ${TIMELINE.map((m,i)=>`<button type="button" class="rs-mbtn" aria-pressed="${i===1?"true":"false"}" data-at15="${m.at15}" data-at4="${m.at4}" data-at18="${m.at18}" data-at60="${m.at60}" data-verdict="${m.verdict}">${m.label}</button>`).join("")}
        </div>
        <ol class="rs-steps" aria-live="polite">
          <li><button type="button" class="rs-step on" aria-pressed="false"><b>00:15</b><span id="rs-t15">${t0.at15}</span></button></li>
          <li><button type="button" class="rs-step on" aria-pressed="false"><b>04:00</b><span id="rs-t4">${t0.at4}</span></button></li>
          <li><button type="button" class="rs-step on" aria-pressed="false"><b>18:00</b><span id="rs-t18">${t0.at18}</span></button></li>
          <li><button type="button" class="rs-step on" aria-pressed="true"><b>60:00</b><span id="rs-t60">${t0.at60}</span></button></li>
        </ol>
        <p class="rs-verdict">${I("check")}<span id="rs-verdict">${t0.verdict}</span></p>
        <p class="rs-sim__note">Simulated 60-minute emergency timeline using a made-up water loss call.</p>
      </aside>`;

 return head("Restoration SEO for Water, Fire & Mold Companies | MarcoSEO","Restoration SEO built for midnight water losses, mold remediation and fast dispatch. Test our 60-minute response simulator and break-even calculator.","Restoration SEO that catches midnight water and fire losses",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("restoration")+`
<main id="main" class="restoration">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Restoration SEO built for midnight water losses and fast dispatch.</h1>
        <p>MarcoSEO helps water damage, fire cleanup and mold remediation companies rank on Google Maps, local search and ChatGPT, then answers missed calls within seconds so panicked callers never dial the next van.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="rs-from">Plans from $${low} a month. <a href="#rs-cost">Run insurance-job break-even math</a></p>
      </div>
      ${timerSim}
    </div>
  </section>

  <section class="rs-what ruled" aria-labelledby="rs-what-h">
    <div class="wrap">
      <h2 id="rs-what-h" class="rise"><span>What is restoration SEO?</span></h2>
      <p class="rs-big">Restoration SEO puts your local trucks ahead of third-party lead aggregators when a homeowner searches for emergency water extraction, fire board-up, or mold remediation, and captures the call before another company dispatches.</p>
      <div class="rs-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want direct residential and commercial losses instead of paying TPA fee splits","You actually answer emergency dispatch calls or run instant text triage after hours","You have capacity to expand water, fire, and mold routes over coming months"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="rs-wait">
            <li>Emergency lines ring straight to voicemail overnight. Fix dispatch pickup first</li>
            <li>You need water trucks busy tomorrow morning. Pair paid ads with SEO</li>
            <li>Your Google profile has fewer than 10 reviews. Ask past homeowners first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="rs-calls ruled" aria-labelledby="rs-calls-h">
    <div class="wrap">
      <h2 id="rs-calls-h" class="rise"><span>Four losses, four separate pages</span></h2>
      <p class="lead">Water extraction at midnight, mold inspection, and smoke cleanup bring completely different buyers and insurance questions.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="rs-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rs-months ruled" aria-labelledby="rs-months-h">
    <div class="wrap">
      <h2 id="rs-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Structured rollout focused on direct loss calls and fast after-hours capture.</p>
      <div class="rs-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="rs-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="rs-proof ruled" aria-labelledby="rs-proof-h">
    <div class="wrap">
      <h2 id="rs-proof-h" class="rise"><span>First reply wins the drying truck roll</span></h2>
      <p class="lead">A homeowner with water pouring onto kitchen cabinets will not wait until 8:00 AM for a callback.</p>
      <div class="rs-phones">
        <figure><div aria-hidden="true">${waterSms}</div><figcaption><h3>Midnight ceiling leak dispatch</h3><p>Asks for main shutoff status and address right away while alerting the on-call lead.</p></figcaption></figure>
        <figure><div aria-hidden="true">${moldSms}</div><figcaption><h3>Mold moisture assessment</h3><p>Sets realistic inspection expectations and locks in an afternoon slot.</p></figcaption></figure>
      </div>
      <p class="rs-src">Jordan Vance and Claire Bennett are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="rs-first ruled" aria-labelledby="rs-first-h">
    <div class="wrap rs-split">
      <div><h2 id="rs-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rs-cost ruled" id="rs-cost" aria-labelledby="rs-cost-h">
    <div class="wrap">
      <h2 id="rs-cost-h" class="rise"><span>Emergency insurance-job break-even calculator</span></h2>
      <p class="lead">Our restoration SEO plans run from $${low} to $${high} a month, plus setup. Measure against gross profit per mitigation job after labor, equipment days, and disposal.</p>
      <div class="rs-cost__in">
        <form id="rs-sum" class="rs-sum" novalidate>
          <h3>How many mitigation jobs cover it?</h3>
          <p class="rs-presets__lbl">Test an example loss type or enter your own job profit:</p>
          <div class="rs-presets" role="group" aria-label="Example restoration job profit presets">
            <button type="button" class="rs-preset" aria-pressed="true" data-profit="2800">Water Mitigation ($2,800)</button>
            <button type="button" class="rs-preset" aria-pressed="false" data-profit="2200">Mold Remediation ($2,200)</button>
            <button type="button" class="rs-preset" aria-pressed="false" data-profit="4500">Fire &amp; Smoke ($4,500)</button>
          </div>
          <label for="rs-p">Plan</label>
          <select id="rs-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="rs-pair">
            <div><label for="rs-g">Profit per mitigation job</label><span class="rs-in"><i>$</i><input id="rs-g" name="profit" type="number" inputmode="numeric" min="1" value="2800"></span></div>
            <div><label for="rs-r">Emergency calls dispatched</label><span class="rs-in"><input id="rs-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="60"><i>%</i></span></div>
          </div>
          <div class="rs-out" id="rs-out" aria-live="polite"></div>
          <p class="rs-src">$2,800, $2,200, $4,500, and 60% dispatch rate are made-up examples. Replace them with your own crew figures. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="rs-price" aria-labelledby="rs-price-h">
          <h3 id="rs-price-h">Starter plan</h3>
          <p class="rs-price__n"><b>$${low}</b> a month</p>
          <p class="rs-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="rs-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="rs-ask ruled" aria-labelledby="rs-ask-h">
    <div class="wrap">
      <h2 id="rs-ask-h" class="rise"><span>Ask every restoration SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from restoration owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("restoration").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
