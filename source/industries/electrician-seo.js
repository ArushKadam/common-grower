// The words and layout of electrician-seo.html. build.js passes in the shared parts of the site.
// Main searches: "electrician seo", "electrical contractor seo", "ev charger installer seo", "local seo for electricians".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const INTENTS=[
 {
  id:"panel",
  label:"Panel upgrade",
  kind:"Planned upgrade",
  query:"200 amp electrical panel upgrade cost",
  buyer:"Homeowner replacing an old 100A box or adding capacity before a remodel or EV charger.",
  need:["Utility shutoff and permit timeline explained clearly","How load calculations and grounding upgrades affect cost","Photos of clean breaker labels and finished outdoor meter work"]
 },
 {
  id:"ev",
  label:"EV charger",
  kind:"Planned install",
  query:"level 2 ev charger installation near me",
  buyer:"New EV driver comparing hardwired 240V wall connectors against a NEMA 14-50 outlet.",
  need:["Panel capacity check before quoting flat-rate conduit runs","Hardwired vs plug-in differences and GFCI breaker rules","Clear distance assumptions from main panel to garage wall"]
 },
 {
  id:"generator",
  label:"Standby generator",
  kind:"Planned resilience",
  query:"home standby generator transfer switch installer",
  buyer:"Homeowner preparing for grid shutoffs or storm outages and weighing essential-circuit vs whole-home transfer.",
  need:["Manual interlock vs automatic transfer switch differences","Coordination with gas piping, concrete pad, and city inspection","Examples of real subpanel and load-shedding setups"]
 },
 {
  id:"outlet",
  label:"Outlet or breaker repair",
  kind:"Urgent troubleshooting",
  query:"breaker keeps tripping electrician near me",
  buyer:"Homeowner dealing with a dead circuit, warm outlet, or flickering lights who wants a licensed tech today.",
  need:["Tap-to-call phone number and same-day dispatch hours","Diagnostic fee clarity before opening walls or panels","Safety instructions to leave a tripping breaker off until arrival"]
 }
];

const CALLS=[
 ["200 amp panel upgrade cost","Planned: a bigger panel","They are about to spend real money and want to know what moves the price.",["What changes the estimate: meter-main, stucco patching, trenching, permit fees","How long the power is off on the day","Your license number and who meets the inspector"]],
 ["level 2 ev charger installer","Planned: a charger in the garage","They just bought the car and do not know if their panel can take it.",["That you run a load calculation first","Level 1 against Level 2, in hours of charging","Photos of conduit runs in attached and detached garages"]],
 ["standby generator installation","Planned: backup power","They have sat through one outage and do not want another.",["An interlock kit against an automatic transfer switch","Where the unit can sit, and what your town requires","What you do and what the gas plumber does"]],
 ["breaker keeps tripping","Broken today","They want a licensed person who picks up.",["A number to tap at the top","What the visit fee covers","Older wiring you will work on, such as aluminum"]]];

const MONTHS=[
 ["Month 1","Before any new page","Your Google and Yelp profiles get the right categories and services, and missed-call text-back goes on. You pick the five jobs you want more of."],
 ["Month 2","Panels and chargers first, if that is your money","We work through those five service pages, starting with the job that pays you most."],
 ["Month 3","Which calls turned into estimates","The monthly dashboard shows calls, reviews and rankings. We go through it with you and change what is not working."]];

const FIRST=[
 ["Search for a panel job, then for a repair","Run our <a href=\"index.html#free-check\">free check</a> on both. Many shops show for one and not the other."],
 ["Write your EV page from a federal source",`The ${out("https://afdc.energy.gov/fuels/electricity-charging-home","U.S. Department of Energy guide to home charging")} explains Level 1 and Level 2 equipment. Link it, then add what you see in local garages.`],
 ["Print your license and the permit office",`Show your license number. In California that is a ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","C-10 license")}. Link your city's permit page, as San Ramon homeowners would want ${out("https://www.sanramon.ca.gov/our_city/departments_and_divisions/community_development/building_and_safety_services","San Ramon's building services")}.`],
 ["Give the big jobs their own pages","A panel upgrade buried under \"electrical services\" gets skipped."],
 ["Ask for the review when the inspection passes","That is the day the homeowner is happiest with you. Do not offer anything for it."],
 ["Text back from the van","You cannot take a call with your hands in a live panel. Have a reply ready that asks for a photo of the panel, door open."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".el-swbtn")];
 const kind=document.getElementById("el-sw-kind"),q=document.getElementById("el-sw-q"),buy=document.getElementById("el-sw-buyer"),list=document.getElementById("el-sw-list");
 if(tabs.length&&q){
  const pick=b=>{
   tabs.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const d=b.dataset;
   kind.textContent=d.kind;q.textContent=d.query;buy.textContent=d.buyer;
   const items=JSON.parse(d.need);
   list.innerHTML=items.map(x=>`<li>${x}</li>`).join("");
  };
  tabs.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("el-sum"),say=document.getElementById("el-out"),presets=[...document.querySelectorAll(".el-preset")];
 if(f&&say){
  const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
   if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your profit per electrical job, and a booking rate from 1 to 100.</p>";return}
   const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
   say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra electrical job":" extra electrical jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more estimate inquiry":" more estimate inquiries")+" a month.</p>"};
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
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("electrician-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does electrician SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: your Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra. <a href="index.html#pricing">See every plan</a>.`],
  ["Have you worked with electricians before?","No. You would be our first electrical client, and every name, text and dollar figure in the examples here is made up."],
  ["Can it bring panel and charger jobs instead of small repairs?",`It can help, if each of those jobs has a page that covers permits, load checks and what the price depends on. Nobody can promise which call comes in.`],
  ["How long before it does anything?",`Plan on months. Profile fixes can show first. Panel pages in a big metro take longest.`],
  ["Do you work on commercial electrical too?","Yes. Commercial work gets its own page, so a facility manager is not reading about kitchen breakers."],
  ["Will you guarantee first place?",`No, and ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google warns that nobody can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you take on the electrician across town?","City exclusivity is part of Dominate only."],
  ["What stays mine if I cancel?","Your domain, your website pages, the articles and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/electrician-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Electrician SEO",serviceType:"Local SEO and lead follow-up for licensed electrical contractors",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","el-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const panelSms=phone("2:18","Maya Lin","2:15 PM",[[1,"Sorry we missed your call. Are you looking for a 200A panel upgrade or an EV charger circuit?"],[0,"Adding a Level 2 charger and our panel is 100A right now."],[1,"Got it. Text a photo of your open breaker box and we can confirm whether a load check or 200A upgrade fits."],[0,"Photo sent. Can you quote Thursday morning?"]],"Booked: Thu 9:00 AM");
 const tripSms=phone("8:36","Devon Patel","8:33 PM",[[1,"Sorry we missed your call. Is a breaker tripping repeatedly or do you smell burning?"],[0,"Kitchen GFCI breaker keeps tripping tonight, no smell."],[1,"Leave that breaker off for tonight. Our electrician has 8:30 AM open tomorrow. Want that spot?"],[0,"Yes, please lock it in."]],"Booked: tomorrow 8:30 AM");

 const i0=INTENTS[0];
 const switcher=`<aside class="el-sw" aria-labelledby="el-sw-h">
        <div class="el-sw__head">
          <h2 id="el-sw-h">Who is searching, by job</h2>
          <p>Pick a job to see what that person needs to read.</p>
        </div>
        <div class="el-tabs" role="group" aria-label="Choose an electrical job type">
          ${INTENTS.map((item,idx)=>`<button type="button" class="el-swbtn" aria-pressed="${idx===0?"true":"false"}" data-kind="${item.kind}" data-query="${item.query}" data-buyer="${item.buyer}" data-need='${JSON.stringify(item.need)}'>${item.label}</button>`).join("")}
        </div>
        <div class="el-sw__card" aria-live="polite">
          <p class="el-sw__tag" id="el-sw-kind">${i0.kind}</p>
          <p class="el-sw__q">${I("search")}<span id="el-sw-q">${i0.query}</span></p>
          <p class="el-sw__buyer" id="el-sw-buyer">${i0.buyer}</p>
          <h3>What your page should show</h3>
          <ul class="el-sw__list" id="el-sw-list">${i0.need.map(x=>`<li>${x}</li>`).join("")}</ul>
        </div>
        <p class="el-sw__note">The searches and buyers here are made-up examples.</p>
      </aside>`;

 return head("Electrician SEO for Electrical Contractors | MarcoSEO","Electrician SEO built for 200A panel upgrades, EV chargers, standby generators and troubleshooting calls. What each job page needs, what a job has to earn and six free fixes.","Electrician SEO for panels, EV chargers and repair calls",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("electrician")+`
<main id="main" class="electrician">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Electrician SEO for panel upgrades, EV chargers and repair calls.</h1>
        <p>We work on how licensed electricians show up on Google Maps and in search, and text back the calls you miss while you are on a job.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="el-from">Plans from $${low} a month. <a href="#el-cost">See how many jobs cover it</a></p>
      </div>
      ${switcher}
    </div>
  </section>

  <section class="el-calls ruled" aria-labelledby="el-calls-h">
    <div class="wrap">
      <h2 id="el-calls-h" class="rise"><span>Three planned jobs and one that cannot wait</span></h2>
      <p class="lead">The first three read and compare for weeks. The fourth calls within minutes. One services page serves neither.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="el-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="el-cost ruled" id="el-cost" aria-labelledby="el-cost-h">
    <div class="wrap">
      <h2 id="el-cost-h" class="rise"><span>A panel job and a service call do not pay for the same thing</span></h2>
      <p class="lead">Pick the job, then type your own profit after parts, permits and crew hours. Plans run from $${low} to $${high} a month, plus setup.</p>
      <div class="el-cost__in">
        <form id="el-sum" class="el-sum" novalidate>
          <h3>How many jobs cover the plan?</h3>
          <p class="el-presets__lbl">Test an example job type or type your own profit:</p>
          <div class="el-presets" role="group" aria-label="Example electrical job profit presets">
            <button type="button" class="el-preset" aria-pressed="true" data-profit="1650">200A Panel ($1,650)</button>
            <button type="button" class="el-preset" aria-pressed="false" data-profit="650">EV Charger ($650)</button>
            <button type="button" class="el-preset" aria-pressed="false" data-profit="280">Service Call ($280)</button>
          </div>
          <label for="el-p">Plan</label>
          <select id="el-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="el-pair">
            <div><label for="el-g">Profit on an average job</label><span class="el-in"><i>$</i><input id="el-g" name="profit" type="number" inputmode="numeric" min="1" value="1650"></span></div>
            <div><label for="el-r">Estimate calls you win</label><span class="el-in"><input id="el-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
          </div>
          <div class="el-out" id="el-out" aria-live="polite"></div>
          <p class="el-src">$1,650, $650, $280, and 55% close rate are made-up examples. Enter your own shop numbers. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="el-price" aria-labelledby="el-price-h">
          <h3 id="el-price-h">Starter plan</h3>
          <p class="el-price__n"><b>$${low}</b> a month</p>
          <p class="el-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="el-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="el-proof ruled" aria-labelledby="el-proof-h">
    <div class="wrap">
      <h2 id="el-proof-h" class="rise"><span>A photo of the panel saves a trip</span></h2>
      <p class="lead">Starter sends the first text when you miss a call. You ask for the photo and book the visit, or an AI receptionist does on Growth.</p>
      <div class="el-phones">
        <figure><div aria-hidden="true">${panelSms}</div><figcaption><h3>Charger on a 100A panel</h3><p>The photo answers the first question before anyone drives out.</p></figcaption></figure>
        <figure><div aria-hidden="true">${tripSms}</div><figcaption><h3>A breaker at night</h3><p>Ask about burning smell first. Then set a time.</p></figcaption></figure>
      </div>
      <p class="el-src">Maya Lin and Devon Patel are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="el-first ruled" aria-labelledby="el-first-h">
    <div class="wrap el-split">
      <div><h2 id="el-first-h" class="rise"><span>Free work that counts with any electrician</span></h2><p class="lead">Do it yourself. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="el-what ruled" aria-labelledby="el-what-h">
    <div class="wrap">
      <h2 id="el-what-h" class="rise"><span>Should you hire anyone yet?</span></h2>
      <p class="el-big">Electrician SEO is the work of showing up when someone nearby searches for a job you do. It is mostly your Google profile, your reviews and a page for each job.</p>
      <div class="el-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more panel, charger or generator work","You take photos of your panels and runs","You have room for it in the months ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="el-wait">
            <li>Nobody answers your phone in the daytime. Fix that first</li>
            <li>Friday is empty. Buy ads for Friday</li>
            <li>Happy customers have never been asked for a review. Start there</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="el-months ruled" aria-labelledby="el-months-h">
    <div class="wrap">
      <h2 id="el-months-h" class="rise"><span>If you do hire us: the first three months</span></h2>
      <p class="lead">It begins with a free 30-minute call.</p>
      <div class="el-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="el-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Asked by electricians</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("electrician").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
