// The words and layout of towing-seo.html. build.js passes in the shared parts of the site.
// Main searches: "towing seo", "seo for towing companies", "local seo for towing", "roadside assistance seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SCENARIOS=[
 {id:"flatbed",label:"Flatbed tow",query:"flatbed tow truck near me",eta:"22 min",
  driver:"2022 Subaru Outback with shredded sidewall on Route 40 near Exit 12.",
  reply:"Got it. Since it is AWD, we are sending a flatbed. Stay inside with hazards on. Can you share your exit or drop a pin?",
  driver2:"Dropped pin by the mile 12 sign. Thank you.",
  booked:"Dispatched: Flatbed ETA 22 min"},
 {id:"lockout",label:"Car lockout",query:"car lockout service near me",eta:"18 min",
  driver:"Locked keys in my pickup outside Oakridge Park grocery lot.",
  reply:"We have a light-duty truck 4 miles away. Cash or card at arrival. Send your plate and parking row so our driver spots you.",
  driver2:"White F-150, row 3 by the garden aisle.",
  booked:"Dispatched: Lockout ETA 18 min"},
 {id:"jump",label:"Battery jump",query:"jump start roadside help near me",eta:"20 min",
  driver:"Dead battery in a parking garage on Elm St. Need a jump or tow.",
  reply:"Can our truck fit under a 7-foot clearance, or are you on street level? We carry commercial jump packs and wheel-lifts.",
  driver2:"Ground level near the Elm St entrance.",
  booked:"Dispatched: Service ETA 20 min"}
];

const CALLS=[
 ["flatbed tow near me","AWD, lowered or broken axle","They need the right truck the first time.",["Whether you run flatbeds for AWD and low-clearance cars","Your service radius along major highways and exits","Direct dispatch phone number at the very top"]],
 ["emergency towing near me","Stranded on the shoulder","They will tap the first clear Maps listing.",["Real 24-hour dispatch hours if someone answers overnight","Average local ETA range without fake 10-minute promises","Cash and card payment options shown clearly"]],
 ["car lockout service near me","Keys locked inside","They want a fast arrival and honest price range.",["Damage-free air-wedge and tool approach","Hookup or call-out pricing factors explained plainly","Clear local business name matching your truck doors"]],
 ["winch out and recovery near me","Stuck in mud, ditch or snow","A motor club often declines off-road pulls.",["Winch capacity and 4x4 recovery equipment","Photos of real local recoveries you handled","How direct dispatch works without waiting on a call center"]]];

const MONTHS=[
 ["Month 1","Google profile accuracy and dispatch text-back","We clean up your Google Business Profile, verify your address or service-area rules, confirm real 24-hour staffing, and turn on missed-call text-back so callers get an immediate reply while you are on a hookup."],
 ["Month 2","Equipment, highway and town pages","We build separate pages for flatbed towing, roadside lockouts and winch recovery, plus pages for the specific corridors and towns your trucks actually cover."],
 ["Month 3","Direct call tracking and compliant reviews","We separate cash-call leads from motor-club traffic, set up clean post-drop review links, and adjust pages sitting below the local Maps pack."]];

const FIRST=[
 ["Test your listing from the highway corridor",`Use our <a href="index.html#free-check">free check</a> for towing and roadside help in your town. Check whether spam listings or lead brokers sit above your real local yard.`],
 ["Follow FTC rules on every driver review",`Send a direct review link after the car is safely dropped off. The ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC review guidance")} forbids buying fake reviews, trading discounts for ratings or suppressing negative feedback.`],
 ["Separate your yard from pure service-area rules","If drivers cannot visit your tow yard, set your service area properly in Google Business Profile. If your lot is staffed for impound pickup, match your signage and paperwork."],
 ["Keep your 24-hour badge honest","Only mark Open 24 hours on Google if a live person or dispatch line answers at 3 AM. Unanswered 24-hour calls hurt conversion and invite angry 1-star reviews."],
 ["Name your trucks and highway exits","Mentioning flatbeds, wheel-lifts, low-clearance garage trucks and the actual interstates or routes you patrol gives drivers and AI tools concrete facts."],
 ["Text missed callers for a pin right away","When a driver calls while you are strapping down chains, an instant text asking for their mile marker and vehicle saves the direct cash tow before they dial the next pin."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".tw-simtabs button")];
 const qEl=document.getElementById("tw-sim-q"),d1=document.getElementById("tw-sim-d1"),r1=document.getElementById("tw-sim-r1"),d2=document.getElementById("tw-sim-d2"),bk=document.getElementById("tw-sim-bk"),eta=document.getElementById("tw-sim-eta");
 if(tabs.length&&qEl){
  const pick=btn=>{
   const d=btn.dataset;
   tabs.forEach(b=>b.setAttribute("aria-pressed",b===btn?"true":"false"));
   qEl.textContent=d.query;d1.textContent=d.driver;r1.textContent=d.reply;d2.textContent=d.driver2;bk.textContent=d.booked;eta.textContent=d.eta;
  };
  tabs.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("tw-sum"),say=document.getElementById("tw-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,cash=+f.cash.value,club=+f.club.value,rate=+f.rate.value;
  if(!(cash>0)||!(club>0)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter positive profits for cash and motor-club tows, and a dispatch rate from 1 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12,cashTows=Math.ceil(cost/cash),clubTows=Math.ceil(cost/club),calls=Math.ceil(cost/cash/(rate/100));
  say.innerHTML="<p><b>"+cashTows.toLocaleString("en-US")+(cashTows==1?" direct cash tow":" direct cash tows")+" a month</b> to break even.</p><p>That same net profit would take "+clubTows.toLocaleString("en-US")+" motor-club tows, and needs about "+calls.toLocaleString("en-US")+(calls==1?" cash call":" cash calls")+" a month at your dispatch rate.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("towing-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does towing SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Can SEO bring direct cash calls instead of motor-club dispatches?",`Yes. Motor-club calls come through fixed-rate contracts, while drivers searching Google Maps on a phone call the nearest trusted local company directly.`],
  ["How fast does towing SEO work?",`Plan on months, not days. Cleaning up Google Business Profile categories, hours and verification can help Maps visibility earlier, while corridor and town pages take longer in busy cities.`],
  ["Does my tow yard address need to be public?",`If you only dispatch trucks to stranded drivers and never receive customers at a yard, Google asks you to hide the street address and list your service area. Follow Google's rules closely because towing is heavily checked for spam.`],
  ["Should a towing company run ads or SEO first?",`If trucks are sitting parked this week, start with Google Ads alongside fast dispatch pickup. Build SEO at the same time so you earn organic Maps calls without paying per click on every breakdown.`],
  ["Can you guarantee first place on Google Maps?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your bill, not a claim about controlling Google.`]];

 const url="https://marcoseo.com/towing-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Towing SEO",serviceType:"Search engine optimization and dispatch call follow-up for towing and roadside assistance companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which towing companies have you done this for?","None yet. You would be our first towing client. Oakridge Towing &amp; Recovery and every phone screen on this page are made-up examples. On our call, we check your live Maps spots and show what to fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central warns business owners against promises of #1 rankings. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another tow company in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out a nearby yard, so check before choosing a plan."],
  ["What stays mine if I cancel?",`Your website, your domain, your pages and primary ownership of your Google Business Profile remain yours.`]];

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("towing-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M7 21h18M9 17h11l3 4H9z" fill="none" stroke="#FF9254" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M9 19h14l-3-6H12z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","tow truck near me"],["roofer+near+me","tow+truck+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","24/7 Towing &amp; Flatbed Service | Oakridge Towing &amp; Recovery"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Flatbed, wheel-lift, lockouts and jump starts. Local trucks on patrol, direct dispatch. Call a <b>tow truck near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Towing &amp; Recovery"],["oakridgeroofing.com","oakridgetowing.com"],["Roofing contractor","Towing service"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Loaded our AWD wagon onto a flatbed without scraping the bumper."],
  ["How do I know if my roof needs a repair?","How fast can a flatbed tow truck arrive?"],["Can a roof leak be fixed in the rain?","Do I need a flatbed for an AWD car?"],["Who do I call for a leaking roof?","How much does a local tow cost?"],["How long does a roof repair take?","Can you tow out of a parking garage?"],
  ["Summit Ridge Roofing","Summit Ridge Roadside"],["summitridgeroofing.com/emergency","summitridgeroadside.com/tow"],
  ["Emergency Roof Leak Repair &amp; Tarping","Local Towing &amp; Winch-Out Service"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Direct cash calls, roadside lockouts and light-duty recovery across Oakridge and Route 40."],
  ["Free Leak Estimate","Call Dispatch"],["Storm Repair","Flatbed Tow"]]);

 const topBar=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","tw-phone").replace("9:48","10:14").replace(">NM<",">OT<").replace("Nathan Miller","Oakridge Towing");
 const bottomBar=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text dispatch");
 const first=SCENARIOS[0];
 const simPhone=`${topBar}<p class="i-when">Mobile search &middot; <b id="tw-sim-q">${first.query}</b></p><div class="tw-card"><p><b>Oakridge Towing &amp; Recovery</b></p><small>4.9 &middot; 142 Google reviews &middot; Open 24 hours &middot; Avg arrival <span id="tw-sim-eta">${first.eta}</span></small></div><p class="bub-in" id="tw-sim-d1">${first.driver}</p><p class="bub-out" id="tw-sim-r1">${first.reply}</p><p class="bub-in" id="tw-sim-d2">${first.driver2}</p><p class="booked">${I("check")}<span id="tw-sim-bk">${first.booked}</span></p>${bottomBar}`;

 return head("Towing SEO for Towing & Roadside Companies | MarcoSEO","Towing SEO that brings direct cash calls instead of low-margin motor-club queues. Try the stranded-driver call simulator and cash-call break-even math.","Towing SEO that wins cash calls on the shoulder",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("towing")+`
<main id="main" class="towing">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Towing SEO that wins cash calls on the shoulder.</h1>
        <p>MarcoSEO helps towing and roadside companies show up on Google Maps and AI search when a driver breaks down nearby, then catches missed dispatch calls by text while your hands are on the winch.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="tw-from">Plans from $${low} a month. <a href="#tw-cost">Compare cash calls vs motor clubs</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="tw-what ruled" aria-labelledby="tw-what-h">
    <div class="wrap">
      <h2 id="tw-what-h" class="rise"><span>What is towing SEO?</span></h2>
      <p class="tw-big">Towing SEO puts your company in front of drivers standing next to a disabled car on a phone, so they tap your dispatch number directly instead of calling a national roadside club or a lead broker.</p>
      <div class="tw-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more retail cash calls instead of fixed-rate motor-club tows","Someone answers your dispatch line or follows up on texts quickly","You serve clear towns and highway corridors with real local trucks"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="tw-wait">
            <li>Calls already ring out when drivers are on a hookup. Fix dispatch pickup first</li>
            <li>You only want police rotation work and do not take retail roadside calls</li>
            <li>Your Google profile has fewer than 10 reviews. Ask dropped-off drivers first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="tw-sim ruled" aria-labelledby="tw-sim-h">
    <div class="wrap tw-sim__in">
      <div>
        <h2 id="tw-sim-h" class="rise"><span>What a stranded driver sees on their phone</span></h2>
        <p class="lead">On the side of the road, drivers tap the first clear truck on Google Maps and move on in ten seconds if nobody replies. Pick a breakdown to preview the screen flow.</p>
        <div class="tw-simtabs" role="group" aria-label="Stranded driver scenarios">
          ${SCENARIOS.map((sc,i)=>`<button type="button" aria-pressed="${!i}" data-query="${sc.query}" data-driver="${sc.driver}" data-reply="${sc.reply}" data-driver2="${sc.driver2}" data-booked="${sc.booked}" data-eta="${sc.eta}">${sc.label}</button>`).join("")}
        </div>
        <dl class="tw-simlist">
          <div><dt>1. Local Map Pack</dt><dd>Correct categories, 24-hour accuracy and truck details get your pin tapped first.</dd></div>
          <div><dt>2. Missed-call pin text</dt><dd>If dispatch is on another line, an automatic text asks for their exit or dropped pin right away.</dd></div>
          <div><dt>3. Direct cash job</dt><dd>You confirm the flatbed or wheel-lift ETA and keep the full retail ticket.</dd></div>
        </dl>
        <p class="tw-src">Oakridge Towing &amp; Recovery and every screen message shown here are made-up examples.</p>
      </div>
      <div class="tw-stage" aria-hidden="true">${simPhone}</div>
    </div>
  </section>

  <section class="tw-calls ruled" aria-labelledby="tw-calls-h">
    <div class="wrap">
      <h2 id="tw-calls-h" class="rise"><span>Four emergencies, four dedicated pages</span></h2>
      <p class="lead">Do not lump heavy recovery, lockouts and AWD flatbeds onto one paragraph. Give each call its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="tw-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="tw-months ruled" aria-labelledby="tw-months-h">
    <div class="wrap">
      <h2 id="tw-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague retainers. Here is the exact sequence we run once your trucks come on board.</p>
      <div class="tw-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="tw-cardbox"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="tw-first ruled" aria-labelledby="tw-first-h">
    <div class="wrap tw-split">
      <div><h2 id="tw-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="tw-cost ruled" id="tw-cost" aria-labelledby="tw-cost-h">
    <div class="wrap">
      <h2 id="tw-cost-h" class="rise"><span>Motor-club vs direct cash-call break-even</span></h2>
      <p class="lead">Plans run from $${low} to $${high} a month, plus setup. See how few direct cash calls cover the plan compared to motor-club dispatches.</p>
      <div class="tw-cost__in">
        <form id="tw-sum" class="tw-sum" novalidate>
          <h3>Would direct cash calls pay for it?</h3>
          <label for="tw-p">Plan</label>
          <select id="tw-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="tw-pair">
            <div><label for="tw-c">Net profit per direct cash tow</label><span class="tw-in"><i>$</i><input id="tw-c" name="cash" type="number" inputmode="numeric" min="1" value="165"></span></div>
            <div><label for="tw-m">Net profit per motor-club tow</label><span class="tw-in"><i>$</i><input id="tw-m" name="club" type="number" inputmode="numeric" min="1" value="55"></span></div>
          </div>
          <label for="tw-r">Cash calls answered and dispatched</label>
          <span class="tw-in"><input id="tw-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="75"><i>%</i></span>
          <div class="tw-out" id="tw-out" aria-live="polite"></div>
          <p class="tw-src">$165 cash profit, $55 motor-club profit and 75% dispatch rate are made-up examples. Replace them with your real truck numbers. Today's price spreads setup over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="tw-price" aria-labelledby="tw-price-h">
          <h3 id="tw-price-h">Starter plan</h3>
          <p class="tw-price__n"><b>$${low}</b> a month</p>
          <p class="tw-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="tw-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="tw-ask ruled" aria-labelledby="tw-ask-h">
    <div class="wrap">
      <h2 id="tw-ask-h" class="rise"><span>Ask every towing SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from tow company owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("towing").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
