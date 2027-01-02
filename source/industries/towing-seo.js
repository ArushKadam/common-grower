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
 ["emergency towing near me","On the shoulder","They tap the first listing that looks real and open.",["24 hours shown only if the night line is answered","An honest arrival range","Cash and card, said plainly"]],
 ["flatbed tow near me","A car that cannot be dragged","All-wheel drive, lowered, or something broken underneath.",["That you send a flatbed for these","How far along which highways you go","Your dispatch number at the top"]],
 ["car lockout service near me","Keys on the seat","They want to know the price before you leave the yard.",["How you open it without damage","What the call-out costs and what adds to it","The same business name as on your truck doors"]],
 ["winch out and recovery near me","Stuck off the road","Their motor club may not come out there.",["Your winch and four-wheel-drive gear","Photos of recoveries you did","That they can call you directly"]]];

const MONTHS=[
 ["Month 1","A listing that passes Google's rules","Address or service area set the right way, true hours, Yelp matched, and missed-call text-back switched on."],
 ["Month 2","Your trucks and your roads","We work on five services, such as flatbed, lockout and winch-out, naming the highways you cover."],
 ["Month 3","Cash calls, counted","We check the dashboard with you and ask which calls were cash and which were club, then lean on the first kind."]];

const FIRST=[
 ["Search from the shoulder","On a phone, run our <a href=\"index.html#free-check\">free check</a> for towing and roadside help in your town. Note listings with no real yard or truck behind them."],
 ["Get the address rule right","If drivers never come to you, show a service area. If your lot handles impound pickup, signs and paperwork should match the listing."],
 ["Tell the truth about 3 a.m.","Open 24 hours means someone answers. Rings that go nowhere earn one-star reviews."],
 ["Name trucks and exits","Flatbed, wheel-lift, low-clearance, and the interstate numbers. Concrete words help a driver and a search engine."],
 ["Ask once the car is dropped",`No discount for it. The ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC review guidance")} covers fake reviews and hiding bad ones.`],
 ["Text back for a mile marker","Ask where they are and what they drive, before they tap the next name."]];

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
  ["What does towing SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}, with profile cleanup, five service pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Plan details</a>.`],
  ["Have you worked with a tow company?","No. You would be our first. Oakridge Towing & Recovery and every screen message are made up."],
  ["Will this replace motor-club work?",`Do not count on it. It can add calls from drivers who find you themselves. Keep your contracts until those calls are real.`],
  ["Must my yard address be public?",`Not if customers never visit. Google asks you to hide it and list a service area. Towing is watched closely for spam.`],
  ["Trucks are parked this week. What now?","Ads, and someone on the phone. Pages take months."],
  ["Can you promise the top of Maps?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Do you work for the other tow company in town?","City exclusivity is part of Dominate only."],
  ["What is still mine if I stop?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/towing-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Towing SEO",serviceType:"Search engine optimization and dispatch call follow-up for towing and roadside assistance companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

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

 return head("Towing SEO for Towing & Roadside Companies | MarcoSEO","Towing SEO for cash calls: what a stranded driver sees on a phone, how few direct tows cover the fee and six free fixes.","Towing SEO for drivers who call you directly",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("towing")+`
<main id="main" class="towing">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Towing SEO for drivers who call you directly.</h1>
        <p>MarcoSEO helps stranded drivers find your company on Google Maps, and text back the calls you miss during a hookup.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="tw-from">Plans from $${low} a month. <a href="#tw-cost">Set cash calls against club rates</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="tw-sim ruled" aria-labelledby="tw-sim-h">
    <div class="wrap tw-sim__in">
      <div>
        <h2 id="tw-sim-h" class="rise"><span>Ten seconds on the side of the road</span></h2>
        <p class="lead">A stranded driver will not read much. Pick a breakdown and see what they would see.</p>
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

  <section class="tw-cost ruled" id="tw-cost" aria-labelledby="tw-cost-h">
    <div class="wrap">
      <h2 id="tw-cost-h" class="rise"><span>A club tow and a cash tow are not equal</span></h2>
      <p class="lead">Put in your profit on each. Then see what covers a plan of $${low} to $${high} a month, plus setup.</p>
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

  <section class="tw-calls ruled" aria-labelledby="tw-calls-h">
    <div class="wrap">
      <h2 id="tw-calls-h" class="rise"><span>The four calls worth a page</span></h2>
      <p class="lead">Each has its own truck, price and worry.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="tw-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="tw-first ruled" aria-labelledby="tw-first-h">
    <div class="wrap tw-split">
      <div><h2 id="tw-first-h" class="rise"><span>Six fixes between calls</span></h2><p class="lead">Free. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="tw-what ruled" aria-labelledby="tw-what-h">
    <div class="wrap">
      <h2 id="tw-what-h" class="rise"><span>Would more direct calls help you?</span></h2>
      <p class="tw-big">Towing SEO is the work of showing up on a driver's phone when they search for help near where they stopped.</p>
      <div class="tw-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more cash tows in your mix","Someone answers, or texts back fast","You cover towns and highways you can name"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="tw-wait">
            <li>The line rings out during hookups. Fix that first</li>
            <li>You only run police rotation. This will not help</li>
            <li>Drivers you helped were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="tw-months ruled" aria-labelledby="tw-months-h">
    <div class="wrap">
      <h2 id="tw-months-h" class="rise"><span>Three months of work</span></h2>
      <p class="lead">Starting with a free 30-minute call.</p>
      <div class="tw-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="tw-cardbox"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Tow operators ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("towing").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
