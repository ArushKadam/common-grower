// The words and layout of home-service-seo.html. build.js passes in the shared parts of the site.
// Main searches: "home service seo", "home service seo agency", "local seo for home services", "contractor seo services".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const INTENTS={
 emergency:{
  label:"Emergency",
  query:"burst pipe plumber open now",
  state:"Water is on the floor or the house is 88 degrees.",
  summary:"Callers tap the first Google Maps profile that looks open, answers the phone, and shows real local reviews.",
  page:"Tap-to-call button at the top, dispatch hours, trip-fee policy, and instant missed-call text-back.",
  trades:[["Plumbing","plumber-seo.html"],["Restoration","restoration-seo.html"],["HVAC","hvac-seo.html"],["Electrical repair","electrician-seo.html"],["Roof leaks","roofing-seo.html"]],
  win:"Speed and pickup rate win the job before a homeowner reads past the map pack."
 },
 planned:{
  label:"Planned",
  query:"200 amp panel upgrade cost",
  state:"They are comparing three quotes for a multi-thousand-dollar project.",
  summary:"Homeowners read service pages, check your state license, inspect real job photos, and ask how permits work.",
  page:"Scope breakdown, cost drivers, license and permit proof, real install photos, and warranty terms.",
  trades:[["Roofing","roofing-seo.html"],["Electrical panels","electrician-seo.html"],["Solar and battery","solar-seo.html"],["Remodeling","remodeling-seo.html"],["Landscaping","landscaping-seo.html"]],
  win:"Clear scope, honest pricing factors, and local proof win the estimate request."
 },
 recurring:{
  label:"Recurring",
  query:"biweekly house cleaning near me",
  state:"They want a dependable crew they can trust at their home every week or month.",
  summary:"Buyers check pricing clarity, background or insurance trust, and how easy it is to book and reschedule.",
  page:"Visit checklist, frequency options, service area boundaries, automated reminders, and steady review requests.",
  trades:[["Cleaning","cleaning-seo.html"],["Pest control","pest-control-seo.html"],["Landscaping","landscaping-seo.html"],["HVAC maintenance","hvac-seo.html"]],
  win:"Consistent reviews and automated follow-up turn one visit into a standing route."
 }
};

const TRADES=[
 ["HVAC","hvac-seo.html","emergency","Emergency + Seasonal","AC repair, furnace repair, tune-up plans","14s text-back in peak heat and cold"],
 ["Roofing","roofing-seo.html","planned","Planned + Storm","Leak repair, full replacement, metal vs shingle","Inspection booking before storm chasers"],
 ["Plumbing","plumber-seo.html","emergency","Emergency + Swap","Burst pipes, drain clearing, water heaters","Immediate dispatch triage by text"],
 ["Electrician","electrician-seo.html","planned","Planned + Repair","200A panels, EV chargers, generators, breakers","Scope and permit clarity for big jobs"],
 ["Solar and battery","solar-seo.html","planned","Planned","Solar PV, battery backup, utility rate guides","Direct inquiries without shared lead fees"],
 ["Restoration","restoration-seo.html","emergency","Emergency","Water extraction, fire board-up, mold dry-out","First-minute response when water runs"],
 ["Landscaping","landscaping-seo.html","recurring","Recurring + Planned","Lawn routes, irrigation, patios, grading","Separate pages for weekly care vs design"],
 ["Cleaning","cleaning-seo.html","recurring","Recurring","Recurring home cleaning, move-out, deep clean","Clear checklists and repeat booking"],
 ["Pest control","pest-control-seo.html","recurring","Recurring + Urgent","Quarterly barrier plans, termites, rodents","Fast inspection slots and plan sign-ups"],
 ["Remodeling","remodeling-seo.html","planned","Planned","Kitchens, baths, additions, permit workflow","Portfolio proof and budget filtering"]
];

const CALLS=[
 ["Emergency","Water, smoke or no power","They call first and read later. Put your hours, area and a call button at the top, and text back what you miss."],
 ["Planned work","A replacement or an install","They read several companies before asking two to visit. Explain scope, permits, materials and what moves the price."],
 ["Repeat visits","Routes, plans and cleaning","They want someone who turns up. Give upkeep its own page and say what each visit covers."]];

const FIRST=[
 ["Sort your jobs into those three piles","Urgent, planned and repeat. Your site needs at least a page for each pile you sell."],
 ["Check what your profile calls you","The main Google category should be the trade that earns most. Add the others after it, with photos from towns you serve."],
 ["Find the hole in your phone","Count the calls missed in one week. More traffic into voicemail is money lost."],
 ["Put your license in words","Text, not a picture of a badge, with the towns you work in."],
 ["Ask all your customers for reviews",`No filtering and no discounts. The ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC review guidance")} says what to avoid.`],
 ["Learn what to ask an agency",`${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google's page on hiring an SEO")} warns against anyone who promises first place.`]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".hsx-tab")];
 const q=document.getElementById("hsx-ex-q"),st=document.getElementById("hsx-ex-state"),sum=document.getElementById("hsx-ex-sum"),pg=document.getElementById("hsx-ex-page"),tr=document.getElementById("hsx-ex-trades"),win=document.getElementById("hsx-ex-win");
 if(tabs.length&&q){
  const show=b=>{
   tabs.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const d=b.dataset;
   q.textContent=d.query;st.textContent=d.state;sum.textContent=d.summary;pg.textContent=d.page;win.textContent=d.win;
   const items=JSON.parse(d.trades);
   tr.innerHTML=items.map(([name,href])=>`<a href="${href}">${name}</a>`).join("");
  };
  tabs.forEach(b=>b.addEventListener("click",()=>show(b)));
 }
 const filt=[...document.querySelectorAll(".hsx-fbtn")],rows=[...document.querySelectorAll(".hsx-trow")];
 if(filt.length&&rows.length){
  filt.forEach(b=>b.addEventListener("click",()=>{
   filt.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const k=b.dataset.filter;
   rows.forEach(r=>{r.hidden=k!=="all"&&r.dataset.kind!==k});
  }));
 }
 const f=document.getElementById("hsx-sum"),say=document.getElementById("hsx-out");
 if(f&&say){
  const sumCalc=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
   if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your profit per job, and a booking rate from 1 to 100.</p>";return}
   const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
   say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra job":" extra jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more booked inquiry":" more booked inquiries")+" a month.</p>"};
  f.addEventListener("input",sumCalc);f.addEventListener("submit",e=>e.preventDefault());sumCalc();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("home-service-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does home service SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}, for your profiles, five service pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Full plan lists</a>.`],
  ["Have you done this for trades like mine?","Check your trade's page, which says so plainly. Oakridge Roofing Co. and Nathan Miller here are made up."],
  ["Is it the same work for every trade?",`The tools are. What the pages say, and how fast the phone has to be answered, are not.`],
  ["How long before it shows?",`Plan on months. Profile fixes can move sooner than new pages.`],
  ["Why not one services page?",`A person searches for the problem in front of them. A list of twenty services answers none of them.`],
  ["Will you take another company in my town?",`City exclusivity comes with Dominate only.`],
  ["Can you promise first place?","No. Nobody controls Google. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free."],
  ["What do I keep if I leave?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/home-service-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Home Service SEO",serviceType:"Local search engine optimization and missed-call follow-up for home service trades",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const e0=INTENTS.emergency;
 const explorer=`<aside class="hsx-exp" aria-labelledby="hsx-exp-h">
        <div class="hsx-exp__top">
          <h2 id="hsx-exp-h">Trade Intent Explorer</h2>
          <p>Pick how a customer buys your work to see what your site and phone have to do.</p>
        </div>
        <div class="hsx-tabs" role="group" aria-label="Pick buyer intent">
          ${Object.entries(INTENTS).map(([k,v],i)=>`<button type="button" class="hsx-tab" aria-pressed="${i===0?"true":"false"}" data-query="${v.query}" data-state="${v.state}" data-summary="${v.summary}" data-page="${v.page}" data-win="${v.win}" data-trades='${JSON.stringify(v.trades)}'>${v.label}</button>`).join("")}
        </div>
        <div class="hsx-exp__body" aria-live="polite">
          <p class="hsx-q">${I("search")}<span id="hsx-ex-q">${e0.query}</span></p>
          <p class="hsx-exp__st" id="hsx-ex-state">${e0.state}</p>
          <dl class="hsx-exp__dl">
            <div><dt>How buyers choose</dt><dd id="hsx-ex-sum">${e0.summary}</dd></div>
            <div><dt>What your page needs</dt><dd id="hsx-ex-page">${e0.page}</dd></div>
            <div><dt>What wins the job</dt><dd id="hsx-ex-win">${e0.win}</dd></div>
          </dl>
          <div class="hsx-exp__tr">
            <span>Trade playbooks:</span>
            <div id="hsx-ex-trades">${e0.trades.map(([name,href])=>`<a href="${href}">${name}</a>`).join("")}</div>
          </div>
        </div>
        <p class="hsx-exp__note">Example search phrases are made-up samples to illustrate buyer urgency.</p>
      </aside>`;

 return head("Home Service SEO for Local Trades | MarcoSEO","Home service SEO compared across ten trades: urgent, planned and repeat work need different pages. Find yours and see what to fix free.","Home service SEO for local contractors",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("home-service")+`
<main id="main" class="homesvc">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Home service SEO, sorted by how your customers book.</h1>
        <p>MarcoSEO helps contractors get found on Google and answer missed calls by text. Find your trade below.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="hsx-from">Plans from $${low} a month. <a href="#hsx-cost">See what it has to earn</a></p>
      </div>
      ${explorer}
    </div>
  </section>

  <section class="hsx-trades ruled" aria-labelledby="hsx-trades-h">
    <div class="wrap">
      <div class="hsx-trades__head">
        <div>
          <h2 id="hsx-trades-h" class="rise"><span>Find your trade</span></h2>
          <p class="lead">Ten trades, side by side. Each has its own page.</p>
        </div>
        <div class="hsx-filters" role="group" aria-label="Filter trades by buyer intent">
          <button type="button" class="hsx-fbtn" aria-pressed="true" data-filter="all">All 10 trades</button>
          <button type="button" class="hsx-fbtn" aria-pressed="false" data-filter="emergency">Emergency</button>
          <button type="button" class="hsx-fbtn" aria-pressed="false" data-filter="planned">Planned</button>
          <button type="button" class="hsx-fbtn" aria-pressed="false" data-filter="recurring">Recurring</button>
        </div>
      </div>
      <div class="hsx-table" role="region" aria-label="Multi-trade SEO comparison">
        <div class="hsx-trow hsx-trow--head" aria-hidden="true"><span>Trade</span><span>Primary intent</span><span>Core pages to build first</span><span>What keeps the booking</span></div>
        ${TRADES.map(([name,href,kind,intent,pages,follow])=>`<div class="hsx-trow" data-kind="${kind}">
          <div class="hsx-tcell hsx-tcell--name"><a href="${href}">${name} SEO</a></div>
          <div class="hsx-tcell"><em>Intent</em><span>${intent}</span></div>
          <div class="hsx-tcell"><em>Pages</em><span>${pages}</span></div>
          <div class="hsx-tcell"><em>Follow-up</em><span>${follow}</span></div>
        </div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="hsx-calls ruled" aria-labelledby="hsx-calls-h">
    <div class="wrap">
      <h2 id="hsx-calls-h" class="rise"><span>How fast is your customer deciding?</span></h2>
      <p class="lead">A flooded kitchen and a planned remodel need different pages.</p>
      <div class="hsx-grid3">
        ${CALLS.map(([t,sub,d],i)=>`<article class="hsx-card"><span>0${i+1}</span><h3>${t}</h3><p class="hsx-card__sub">${sub}</p><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="hsx-first ruled" aria-labelledby="hsx-first-h">
    <div class="wrap hsx-split">
      <div><h2 id="hsx-first-h" class="rise"><span>What any trade can fix this week</span></h2><p class="lead">Free. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="hsx-proof ruled" aria-labelledby="hsx-proof-h">
    <div class="wrap">
      <h2 id="hsx-proof-h" class="rise"><span>Two things every trade needs</span></h2>
      <p class="lead">A profile people can trust, and an answer when you cannot pick up.</p>
      <div class="hsx-screens">
        <figure><div aria-hidden="true">${shots.profiles}</div><figcaption><h3>Verified Google and Yelp profiles</h3><p>Right categories, area and hours, and reviews that keep arriving. None of it guarantees a position.</p></figcaption></figure>
        <figure><div aria-hidden="true">${shots.follow.replace("Thank you!","Thank you.")}</div><figcaption><h3>Instant missed-call text-back</h3><p>The crew is busy, so a text goes out. You settle the time.</p></figcaption></figure>
      </div>
      <p class="hsx-src">Oakridge Roofing Co. and Nathan Miller are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="hsx-cost ruled" id="hsx-cost" aria-labelledby="hsx-cost-h">
    <div class="wrap">
      <h2 id="hsx-cost-h" class="rise"><span>Does one job a month cover it?</span></h2>
      <p class="lead">Type your profit after parts and pay. Plans run $${low} to $${high} a month, plus setup.</p>
      <div class="hsx-cost__in">
        <form id="hsx-sum" class="hsx-sum" novalidate>
          <h3>Would it pay for your trade?</h3>
          <label for="hsx-p">Plan</label>
          <select id="hsx-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="hsx-pair">
            <div><label for="hsx-g">Profit on an average job</label><span class="hsx-in"><i>$</i><input id="hsx-g" name="profit" type="number" inputmode="numeric" min="1" value="650"></span></div>
            <div><label for="hsx-r">Inquiries you book</label><span class="hsx-in"><input id="hsx-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
          </div>
          <div class="hsx-out" id="hsx-out" aria-live="polite"></div>
          <p class="hsx-src">$650 profit and 55% booking rate are made-up examples. Enter your own crew numbers. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="hsx-price" aria-labelledby="hsx-price-h">
          <h3 id="hsx-price-h">Starter plan</h3>
          <p class="hsx-price__n"><b>$${low}</b> a month</p>
          <p class="hsx-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="hsx-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="hsx-what ruled" aria-labelledby="hsx-what-h">
    <div class="wrap">
      <h2 id="hsx-what-h" class="rise"><span>Before you hire anyone</span></h2>
      <p class="hsx-big">Home service SEO is the work of showing up on Google when a homeowner nearby needs your trade.</p>
      <div class="hsx-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want calls that are yours, not shared","You have photos and job notes from your towns","You have room for more work in a few months"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="hsx-wait">
            <li>Daytime calls hit voicemail. Fix that first</li>
            <li>You need work tomorrow. Buy ads</li>
            <li>Recent customers were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("home-service").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
