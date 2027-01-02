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
 ["200 amp panel upgrade cost","They are budgeting a big upgrade","They want honest scope before someone opens the service mast.",["What changes the estimate: meter-main combo, stucco patching, trenching and permit fees","How long power stays off during cutover day","Your state electrical license number and inspection sign-off"]],
 ["level 2 ev charger installer","They just bought an electric car","They want to charge overnight without blowing the main breaker.",["How panel load calculations work before running 240V wire","Differences between Level 1 and Level 2 charging speeds","Conduit routing examples for attached and detached garages"]],
 ["standby generator installation","They want outage backup","They are comparing portable interlock kits against automatic transfer switches.",["Essential-circuit subpanel versus whole-home automatic transfer","Setback, noise, and local building permit checkpoints","Clear explanation of what you wire versus what requires a plumber"]],
 ["breaker keeps tripping","Something stopped working today","They want a licensed electrician who checks safely and picks up the phone.",["Tap-to-call number and clear diagnostic dispatch window","Whether you handle aluminum wiring, AFCI breakers, and older panels","Instant missed-call text-back when your hands are inside a panel"]]];

const MONTHS=[
 ["Month 1","Google profile, missed-call text-back and five core pages","We optimize your Google Business Profile categories (Electrician, Electrical installation service), turn on missed-call text-back, and build five pages around panel upgrades, EV chargers, generators, troubleshooting, and rewiring."],
 ["Month 2","Permit, EV and city proof pages","We publish clear cost and permit pages showing local inspection steps, upload clean panel and charger photos, and build city pages only where you have completed real permitted work."],
 ["Month 3","Call review, reviews and search tuning","We review recorded calls to see which searches brought panel and EV estimates, automate post-inspection review links, and improve pages sitting near page one."]];

const FIRST=[
 ["Run two searches in your town","Use our <a href=\"index.html#free-check\">free check</a> once for panel upgrade and once for electrician near me. Check whether you show on Google Maps for repairs while missing bigger EV and panel jobs."],
 ["Link home EV charging claims to federal data",`When writing your EV charger page, cite primary numbers such as the ${out("https://afdc.energy.gov/fuels/electricity-charging-home","U.S. Department of Energy home charging guide")} explaining Level 1 versus Level 2 equipment and circuit needs.`],
 ["Put your license number and local permit steps in plain text",`List your state license (such as California's ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","CSLB C-10 Electrical Contractor")} classification) and link homeowners to how local cities run permits, like ${out("https://www.sanramon.ca.gov/our_city/departments_and_divisions/community_development/building_and_safety_services","San Ramon building and safety permit services")}.`],
 ["Separate panel upgrades from outlet and switch repair","Put 200A service changes, EV chargers, and standby generators on their own pages so homeowners pricing larger installs find real scope instead of a generic list."],
 ["Send the review link when final inspection clears","Ask for a Google review right after the city inspector signs the card or the breaker labels are on. Never offer gift cards or discounts for reviews."],
 ["Reply to missed calls by text while wearing insulated gloves","You cannot answer a cell phone inside a live panel. Set an instant text asking for a photo of their breaker box with the door open."]];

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
  ["How much does electrician SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp cleanup, five core service pages, two articles a month, and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Can SEO bring higher-margin jobs like 200A panels and EV chargers?",`Yes, when those services have dedicated pages explaining permits, load checks, and real scope instead of sitting as one bullet point under general electrical work.`],
  ["How long does electrical SEO take to show results?",`Plan on months. Google Business Profile updates can help local Map visibility sooner, while panel upgrade and city pages often take several months in crowded metros.`],
  ["Should electricians run Google Ads alongside SEO?",`If you need trucks busy next week, start with search or Local Services ads. Build SEO beside ads so panel and EV leads come directly from your own site without paying per click.`],
  ["Do you give city exclusivity to one electrical contractor?",`City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out another electrical shop in your town.`],
  ["Can you guarantee first place on Google?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`]];

 const url="https://marcoseo.com/electrician-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Electrician SEO",serviceType:"Local SEO and lead follow-up for licensed electrical contractors",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is posted on our home page.`],
  ["Which electrical contractors have you done this for?","None yet. You would be our first electrical client. Every screen, SMS thread, and calculator number on this page is a made-up example. On the call, we review your live Maps visibility and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to avoid agencies that promise #1 rankings. Dominate waives your next month if you are not in the Maps top 3 in 90 days.`],
  ["Can you target commercial lighting or industrial maintenance too?",`Yes. We separate commercial electrical pages from residential service pages so facility managers and homeowners see the exact work and credentials they need.`],
  ["What do I own if I cancel?",`Your domain, website pages, articles, and primary ownership of your Google Business Profile stay yours.`]];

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
          <h2 id="el-sw-h">Electrical Job Intent Switcher</h2>
          <p>Switch between planned installs and urgent troubleshooting to see what wins the call.</p>
        </div>
        <div class="el-tabs" role="group" aria-label="Choose an electrical job type">
          ${INTENTS.map((item,idx)=>`<button type="button" class="el-swbtn" aria-pressed="${idx===0?"true":"false"}" data-kind="${item.kind}" data-query="${item.query}" data-buyer="${item.buyer}" data-need='${JSON.stringify(item.need)}'>${item.label}</button>`).join("")}
        </div>
        <div class="el-sw__card" aria-live="polite">
          <p class="el-sw__tag" id="el-sw-kind">${i0.kind}</p>
          <p class="el-sw__q">${I("search")}<span id="el-sw-q">${i0.query}</span></p>
          <p class="el-sw__buyer" id="el-sw-buyer">${i0.buyer}</p>
          <h3>What the page must prove</h3>
          <ul class="el-sw__list" id="el-sw-list">${i0.need.map(x=>`<li>${x}</li>`).join("")}</ul>
        </div>
        <p class="el-sw__note">Search phrases and job priorities shown above are made-up planning examples.</p>
      </aside>`;

 return head("Electrician SEO for Electrical Contractors | MarcoSEO","Electrician SEO built for 200A panel upgrades, EV chargers, standby generators and troubleshooting calls. See job intent switcher, panel-job math and free checks.","Electrician SEO that wins panels, EV chargers and service calls",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("electrician")+`
<main id="main" class="electrician">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Electrician SEO built for panels, EV chargers and real service calls.</h1>
        <p>MarcoSEO helps licensed electrical contractors show up on Google Maps, local search and ChatGPT, then texts missed calls back while your crew is wiring a panel or pulling conduit.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="el-from">Plans from $${low} a month. <a href="#el-cost">Run the panel-job calculator</a></p>
      </div>
      ${switcher}
    </div>
  </section>

  <section class="el-what ruled" aria-labelledby="el-what-h">
    <div class="wrap">
      <h2 id="el-what-h" class="rise"><span>What is electrician SEO?</span></h2>
      <p class="el-big">Electrician SEO puts your shop in front of local homeowners and facility managers searching for 200-amp service upgrades, Level 2 EV chargers, generators, and breaker repairs without relying on shared lead brokers.</p>
      <div class="el-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more planned panel, EV, and generator estimates directly from Google","You have clean photos of labeled panels, conduit runs, and transfer switches","You have room on the schedule for steady multi-month growth"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="el-wait">
            <li>Calls go unanswered during weekday hours. Fix phone pickup first</li>
            <li>You need trucks filled this Friday. Start with paid ads alongside SEO</li>
            <li>Your Google profile has fewer than 10 reviews. Gather recent ones first, they cost nothing</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="el-calls ruled" aria-labelledby="el-calls-h">
    <div class="wrap">
      <h2 id="el-calls-h" class="rise"><span>Four searches, four separate pages</span></h2>
      <p class="lead">A homeowner buying an EV charger and a homeowner with a tripping kitchen breaker do not ask the same questions.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="el-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="el-months ruled" aria-labelledby="el-months-h">
    <div class="wrap">
      <h2 id="el-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Step-by-step work focused on the jobs with real electrical margin.</p>
      <div class="el-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="el-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="el-proof ruled" aria-labelledby="el-proof-h">
    <div class="wrap">
      <h2 id="el-proof-h" class="rise"><span>Qualify the panel before rolling a truck</span></h2>
      <p class="lead">Fast missed-call text-back asks for a quick photo of the breaker box so your estimator knows whether a 100A upgrade is needed.</p>
      <div class="el-phones">
        <figure><div aria-hidden="true">${panelSms}</div><figcaption><h3>EV charger and panel photo check</h3><p>One text collects the panel photo and books the Thursday morning estimate.</p></figcaption></figure>
        <figure><div aria-hidden="true">${tripSms}</div><figcaption><h3>After-hours breaker troubleshooting</h3><p>Safety check goes out immediately and locks in the first morning dispatch slot.</p></figcaption></figure>
      </div>
      <p class="el-src">Maya Lin and Devon Patel are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="el-first ruled" aria-labelledby="el-first-h">
    <div class="wrap el-split">
      <div><h2 id="el-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="el-cost ruled" id="el-cost" aria-labelledby="el-cost-h">
    <div class="wrap">
      <h2 id="el-cost-h" class="rise"><span>Panel-job break-even calculator</span></h2>
      <p class="lead">Our electrical SEO plans run from $${low} to $${high} a month, plus setup. Measure against gross profit per job after wire, panels, breakers, permits, and crew hours.</p>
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

  <section class="el-ask ruled" aria-labelledby="el-ask-h">
    <div class="wrap">
      <h2 id="el-ask-h" class="rise"><span>Ask every electrician SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from electrical contractors</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("electrician").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
