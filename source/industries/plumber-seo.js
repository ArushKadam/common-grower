// The words and layout of plumber-seo.html. build.js passes in the shared parts of the site.
// Main searches: "plumber seo", "plumbing seo agency", "local seo for plumbers", "seo for drain cleaning".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRIAGE=[
 {
  id:"burst",
  label:"Burst pipe",
  time:"7:14 AM",
  caller:"Water pouring under kitchen sink. Shutoff stuck.",
  reply:"Got it. Try turning the main house shutoff clockwise near the meter or basement wall. A truck can arrive between 8:00 and 9:30 AM. Reply YES to hold that window.",
  load:"Load: 1/2-inch copper and PEX couplings, ball valve, wet vac",
  slot:"Priority dispatch: 8:00 to 9:30 AM"
 },
 {
  id:"heater",
  label:"Water heater leak",
  time:"12:28 PM",
  caller:"Garage tank is 11 years old and dripping onto the pan.",
  reply:"Shut off the cold supply valve above the tank and turn the gas control or breaker off. Share a photo of the label so we can price a tank or tankless swap before arriving.",
  load:"Load: 50-gallon gas/electric quote sheet, expansion tank, pan",
  slot:"Same-day quote window: 2:30 to 4:00 PM"
 },
 {
  id:"sewer",
  label:"Sewer backup",
  time:"6:42 PM",
  caller:"Both downstairs toilets gurgled and tub backed up.",
  reply:"Hold off on running laundry or showers for now. Do you see a white or black cleanout cap outside near the foundation? We have an evening camera truck open at 7:30 PM.",
  load:"Load: Drain cable machine, sewer camera, hydro-jetting rig",
  slot:"Evening camera dispatch: 7:30 PM"
 },
 {
  id:"slow",
  label:"Slow sink drain",
  time:"3:05 PM",
  caller:"Guest bathroom sink drains slowly, no overflow.",
  reply:"Thanks for letting us know. Since water is not backing up, we can keep your cost at our standard weekday rate tomorrow between 10:00 AM and noon. Does that work?",
  load:"Load: Standard hand snake, P-trap kit",
  slot:"Fill-in route: tomorrow 10:00 AM to 12:00 PM"
 }
];

const CALLS=[
 ["emergency plumber near me","Active water leak","They want a truck rolling today, not a history of copper piping.",["A tap-to-call button at the top of the screen","Clear emergency dispatch hours and service radius","Your trip fee and how after-hours billing works"]],
 ["water heater replacement cost","The tank is leaking or cold","They are comparing tank versus tankless and checking total installed price.",["What is included: permit, haul-away, pan, expansion tank and haul-out","Gas, electric and heat-pump recovery differences","Photos of real garage and closet installs you completed"]],
 ["main sewer line cleaning","Multiple drains are backing up","They are worried about root intrusion or a collapsed line.",["When a camera inspection comes before hydro-jetting","Cleanout access and clear pricing for locate work","How you document pipe condition before quoting a dig"]],
 ["slab leak detection","A warm spot on the floor or spike on the meter","Homeowners want proof before anyone breaks concrete.",["How electronic acoustic or thermal locating works","Direct spot repair versus partial PEX repipe options","What EPA WaterSense notes about household leaks wasting water"]]];

const MONTHS=[
 ["Month 1","Google profile, dispatch text-back and core pages","We clean up your Google Business Profile categories (Plumber, Drainage service, Water heater installation), turn on missed-call text-back, and tune five core service pages."],
 ["Month 2","Water heater, sewer and city proof pages","We publish clear pages for tank vs tankless swaps, camera/hydro-jetting work, and city pages built around local plumbing permit steps and home ages you serve."],
 ["Month 3","Call audits, reviews and map tightening","We review recorded calls and booked truck rolls, expand post-job review texts sent when water is back on, and push pages sitting just off page one."]];

const FIRST=[
 ["Run two searches from a phone","Use our <a href=\"index.html#free-check\">free check</a> for emergency plumber and water heater installation in your town. Notice whether you show on Maps for one and miss the other."],
 ["Check your WaterSense leak facts",`Do not invent leak numbers on your website. Cite primary data, such as the ${out("https://www.epa.gov/watersense/fix-leak-week","EPA WaterSense Fix a Leak Week")} report noting that household leaks waste nearly 1 trillion gallons of water annually nationwide.`],
 ["Show your state plumbing license and permit steps",`Put your contractor license number (such as California's ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","CSLB C-36 Plumbing Contractor")} classification) in plain text and explain when water heater or sewer permits apply locally.`],
 ["Keep drain clearing separate from sewer replacement","Give hydro-jetting, camera inspections, and trenchless or excavation replacement their own pages so homeowners find the right crew."],
 ["Text the review link before the truck pulls away","Send your direct Google review link once the pressure test holds and the workspace is clean. Never trade a discount for a review."],
 ["Answer missed calls by text while under a sink","You cannot grab a ringing phone with solder or a wrench in hand. Set an instant text asking whether water is shut off and asking for a photo."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".pl-tbtn")];
 const tm=document.getElementById("pl-t-time"),cal=document.getElementById("pl-t-call"),rep=document.getElementById("pl-t-reply"),ld=document.getElementById("pl-t-load"),sl=document.getElementById("pl-t-slot");
 if(tabs.length&&tm){
  const pick=b=>{
   tabs.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const d=b.dataset;
   tm.textContent=d.time;cal.textContent=d.caller;rep.textContent=d.reply;ld.textContent=d.load;sl.textContent=d.slot;
  };
  tabs.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("pl-sum"),say=document.getElementById("pl-out");
 if(f&&say){
  const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
   if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your gross profit per truck roll, and a booking rate from 1 to 100.</p>";return}
   const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
   say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra truck job":" extra truck jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more qualified call":" more qualified calls")+" a month.</p>"};
  f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("plumber-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does plumbing SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers profile optimization, five core service pages, two articles a month, and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How fast can SEO bring emergency drain and leak calls?",`Plan on months for organic pages, while Google Business Profile improvements can lift Map visibility earlier. If a slow week means you need trucks rolling Monday, pair SEO with Local Services or search ads.`],
  ["Should water heaters, drains and slab leaks have separate pages?",`Yes. A homeowner looking up a leaking garage tank and a homeowner with a backed-up sewer line type different searches and check different qualifications.`],
  ["How do you stop low-margin nuisance calls from filling the schedule?",`Clear service pages state trip fees, service boundaries, and minimum scopes upfront, while text triage separates urgent shutoffs from routine weekday visits.`],
  ["Do you work with another plumber in my city?",`City exclusivity is part of our Dominate plan only. Starter and Growth do not lock out competitors in your service area.`],
  ["Can you guarantee first place on Google Maps?",`No. Nobody controls Google's algorithm. Our Dominate plan carries a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`]];

 const url="https://marcoseo.com/plumber-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Plumber SEO",serviceType:"Local SEO and missed-call text triage for plumbers, drain and water heater contractors",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is visible on our home page.`],
  ["Which plumbing companies have you done this for?","None yet. You would be our first plumbing client. The triage conversations, phone threads, and break-even numbers on this page are made-up examples. On our call, we check your live rankings and Maps presence."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central advises avoiding agencies that promise #1 rankings. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Do you help with both residential service and repipe or sewer jobs?","Yes. We build pages around the jobs with real margin for your trucks, from water heater installs and hydro-jetting to whole-house repipes."],
  ["What do I own if I leave?",`Your website, domain, written pages, and primary ownership of your Google Business Profile remain yours.`]];

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","pl-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const burstSms=phone("7:16","Caleb Ortiz","7:14 AM",[[1,"Sorry we missed your call. Is water still running, or is the main shutoff closed?"],[0,"Turned off the main valve. Puddle under the kitchen sink."],[1,"Good move. We have an 8:30 AM slot open for a copper repair. Should we put you down?"],[0,"Yes please, thank you."]],"Booked: today 8:30 AM");
 const heaterSms=phone("1:12","Hannah Cho","1:09 PM",[[1,"Sorry we missed your call. Is your water heater leaking from the tank, or just no hot water?"],[0,"Leaking from the bottom, unit is 12 years old, gas."],[1,"Got it. Can you text a quick photo of the rating sticker so we bring the right 50-gal tank?"],[0,"Just sent it. Can someone come today?"]],"Booked: today 3:00 PM");

 const t0=TRIAGE[0];
 const simulator=`<aside class="pl-sim" aria-labelledby="pl-sim-h">
        <div class="pl-sim__head">
          <h2 id="pl-sim-h">Emergency Dispatch Triage Simulator</h2>
          <p>Tap a missed call to see how automated text triage sorts urgent shutoffs from routine jobs.</p>
        </div>
        <div class="pl-tabs" role="group" aria-label="Pick a plumbing call scenario">
          ${TRIAGE.map((t,i)=>`<button type="button" class="pl-tbtn" aria-pressed="${i===0?"true":"false"}" data-time="${t.time}" data-caller="${t.caller}" data-reply="${t.reply}" data-load="${t.load}" data-slot="${t.slot}">${t.label}</button>`).join("")}
        </div>
        <div class="pl-sim__card" aria-live="polite">
          <p class="pl-sim__meta"><span>Missed call</span><b id="pl-t-time">${t0.time}</b></p>
          <p class="pl-sim__in" id="pl-t-call">${t0.caller}</p>
          <p class="pl-sim__out" id="pl-t-reply">${t0.reply}</p>
          <div class="pl-sim__foot">
            <p id="pl-t-load">${t0.load}</p>
            <p class="pl-sim__slot">${I("check")}<span id="pl-t-slot">${t0.slot}</span></p>
          </div>
        </div>
        <p class="pl-sim__note">All four dispatch scenarios are made-up examples showing how missed-call triage works.</p>
      </aside>`;

 return head("Plumber SEO for Plumbing, Drain & Water Heater Contractors | MarcoSEO","Plumbing SEO built around burst pipes, sewer backups and water heater replacements. See dispatch triage, truck-margin math and free checks.","Plumber SEO that fills trucks with the right jobs",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("plumber")+`
<main id="main" class="plumber">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Plumbing SEO that turns leaks and swaps into booked trucks.</h1>
        <p>MarcoSEO helps plumbers, drain cleaners and water heater contractors show up on Google Maps, local search and ChatGPT, then answers missed calls by text while you are under a sink or pulling a sewer cable.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="pl-from">Plans from $${low} a month. <a href="#pl-cost">See truck break-even math</a></p>
      </div>
      ${simulator}
    </div>
  </section>

  <section class="pl-what ruled" aria-labelledby="pl-what-h">
    <div class="wrap">
      <h2 id="pl-what-h" class="rise"><span>What is plumbing SEO?</span></h2>
      <p class="pl-big">Plumbing SEO puts your business at the top of local search and Google Maps when a homeowner searches for a burst pipe, backed-up main line, or failing water heater, without paying per shared lead.</p>
      <div class="pl-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want direct calls for drains, water heaters, and repipes instead of shared lead lists","You have real photos of clean copper, PEX, or tank installs from your service area","You have open truck slots over the coming months"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="pl-wait">
            <li>Calls already hit voicemail during weekday hours. Fix pickup first</li>
            <li>You need trucks busy next Monday. Run search or Local Services ads first</li>
            <li>Your Google profile has fewer than 10 reviews. Ask recent customers first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="pl-calls ruled" aria-labelledby="pl-calls-h">
    <div class="wrap">
      <h2 id="pl-calls-h" class="rise"><span>Four plumbing searches, four separate pages</span></h2>
      <p class="lead">One catch-all "Plumbing Services" page misses the specific details homeowners check before they dial.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="pl-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="pl-months ruled" aria-labelledby="pl-months-h">
    <div class="wrap">
      <h2 id="pl-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Clear steps in order, built around the jobs that pay your plumbers well.</p>
      <div class="pl-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="pl-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="pl-proof ruled" aria-labelledby="pl-proof-h">
    <div class="wrap">
      <h2 id="pl-proof-h" class="rise"><span>Keep the caller while your hands are on the wrench</span></h2>
      <p class="lead">A homeowner with water on the floor calls the next name on Google Maps if nobody replies within minutes.</p>
      <div class="pl-phones">
        <figure><div aria-hidden="true">${burstSms}</div><figcaption><h3>Active leak triage</h3><p>First text confirms the main shutoff is closed and locks in the morning dispatch window.</p></figcaption></figure>
        <figure><div aria-hidden="true">${heaterSms}</div><figcaption><h3>Water heater photo check</h3><p>Asking for the tank rating sticker lets your truck load the right replacement before rolling.</p></figcaption></figure>
      </div>
      <p class="pl-src">Caleb Ortiz and Hannah Cho are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="pl-first ruled" aria-labelledby="pl-first-h">
    <div class="wrap pl-split">
      <div><h2 id="pl-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="pl-cost ruled" id="pl-cost" aria-labelledby="pl-cost-h">
    <div class="wrap">
      <h2 id="pl-cost-h" class="rise"><span>Truck-margin break-even calculator</span></h2>
      <p class="lead">Our plumbing SEO plans run from $${low} to $${high} a month, plus setup. Measure against truck gross profit after materials and plumber pay.</p>
      <div class="pl-cost__in">
        <form id="pl-sum" class="pl-sum" novalidate>
          <h3>How many extra truck rolls pay for it?</h3>
          <label for="pl-p">Plan</label>
          <select id="pl-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="pl-pair">
            <div><label for="pl-g">Gross profit per average plumbing job</label><span class="pl-in"><i>$</i><input id="pl-g" name="profit" type="number" inputmode="numeric" min="1" value="420"></span></div>
            <div><label for="pl-r">Inbound calls you book</label><span class="pl-in"><input id="pl-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="65"><i>%</i></span></div>
          </div>
          <div class="pl-out" id="pl-out" aria-live="polite"></div>
          <p class="pl-src">$420 truck profit and 65% booking rate are made-up examples. Enter your own dispatch numbers. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="pl-price" aria-labelledby="pl-price-h">
          <h3 id="pl-price-h">Starter plan</h3>
          <p class="pl-price__n"><b>$${low}</b> a month</p>
          <p class="pl-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="pl-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="pl-ask ruled" aria-labelledby="pl-ask-h">
    <div class="wrap">
      <h2 id="pl-ask-h" class="rise"><span>Ask every plumbing SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from plumbing owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("plumber").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
