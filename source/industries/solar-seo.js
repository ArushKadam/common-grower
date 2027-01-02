// The words and layout of solar-seo.html. build.js passes in the shared parts of the site.
// Main searches: "solar seo", "solar marketing agency", "local seo for solar installers", "battery storage seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CHECKLIST=[
 ["roof","Roof has 10+ years left (or pairing with a reroof)","Prevents wasted site surveys on worn shingles."],
 ["bill","Last 12 months of electric kWh usage ready","Shows whether battery storage matches evening peaks."],
 ["panel","Main electrical panel amperage checked","Identifies 100A vs 200A upgrade needs upfront."],
 ["backup","Backup goal picked (critical circuits vs whole home)","Keeps battery sizing realistic before the visit."],
 ["rate","Utility net-billing or time-of-use tariff checked","Explains export rates and self-consumption math."]];

const CALLS=[
 ["solar and battery backup cost","They want straight system math","They are sick of generic quote forms that sell their phone number to five call centers.",["What shifts price: kW size, kWh battery storage, main panel upgrade, and roof material","Honest explanation of cash vs loan dealer fees","Photos of real roof arrays and battery wall installs you wired"]],
 ["solar installer near me","They are checking who actually lives locally","Homeowners worry about out-of-state sales dealers shutting down.",["Your contractor license number and physical yard or office location","Proof that your own crew installs and handles warranty service","How interconnection with the local utility works step by step"]],
 ["home battery backup for outages","Grid outages pushed them to search","They want to keep fridges, AC, or medical devices running.",["Critical-load subpanel versus whole-home backup switch","How battery chemistry and inverter sizing behave during a multi-day outage","Clear answer on whether solar panels keep charging when the grid goes down"]],
 ["solar panel removal and reinstall","They need a new roof first","Roofers will not touch the array without a solar contractor.",["Flat or tiered per-panel detach and reset pricing factors","Coordination timeline with their roofing crew","Warranty inspection on racking, flashing, and roof penetrations"]]];

const MONTHS=[
 ["Month 1","Google profile, direct quote flow and five core pages","We verify your Google Business Profile categories (Solar energy company, Solar energy contractor), turn on missed-call text-back, and tune five core service pages around solar, battery storage, detach/reset, and service."],
 ["Month 2","Utility rate, battery and city pages","We publish honest pages answering net-billing questions, battery sizing trade-offs, and local permit timelines where your crew installs."],
 ["Month 3","Lead quality audit, reviews and search tuning","We compare direct website inquiries against bought leads, send review links after utility permission to operate, and lift pages hovering near page one."]];

const FIRST=[
 ["Link solar education to federal guidance",`Instead of stretching payback promises, point homeowners to the ${out("https://www.energy.gov/cmei/systems/homeowners-guide-solar","U.S. Department of Energy Homeowner's Guide to Going Solar")} for clear shading, roof, and interconnection basics.`],
 ["Display your solar contractor license and local permits",`Show your license number in plain text (such as California's ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","CSLB C-46 Solar Contractor")} classification) and explain city inspection and utility interconnection timelines.`],
 ["Run the two core searches from an incognito window","Use our <a href=\"index.html#free-check\">free check</a> for solar installer and home battery installation in your town. Check whether lead-aggregator directories outrank your actual company."],
 ["Put battery readiness questions before the quote button","Adding roof age, utility name, and panel size questions filters out unqualified clicks so surveyors drive to real buyers."],
 ["Ask for reviews after utility permission to operate","Send a direct Google review link once the system is energized and the homeowner sees their monitoring app working. Never trade incentives for reviews."],
 ["Text missed callers instead of sending them to voicemail","If a homeowner calls directly from Google Maps and hits voicemail, they often click a lead-aggregator ad next. Send an instant text offering a direct site-survey callback."]];

const PAGE_JS=()=>{
 const boxes=[...document.querySelectorAll(".so-chk input[type='checkbox']")];
 const status=document.getElementById("so-chk-status"),countEl=document.getElementById("so-chk-count");
 if(boxes.length&&status&&countEl){
  const update=()=>{
   const n=boxes.filter(b=>b.checked).length;
   countEl.textContent=n+" of "+boxes.length+" items checked";
   if(n<=1)status.textContent="Early researcher: give them utility rate basics and a simple roof check before asking for an appointment.";
   else if(n<=3)status.textContent="Mid-funnel buyer: show battery sizing options, panel upgrade clarity, and real local job photos.";
   else status.textContent="Survey-ready homeowner: route them straight to a direct calendar slot and skip shared lead aggregators.";
  };
  boxes.forEach(b=>b.addEventListener("change",update));
  update();
 }
 const f=document.getElementById("so-sum"),say=document.getElementById("so-out");
 if(f&&say){
  const sum=()=>{
   const p=f.plan.selectedOptions[0].dataset;
   const leadPrice=+f.leadPrice.value,leadCount=+f.leadCount.value,sharedRate=+f.sharedRate.value,directRate=+f.directRate.value,profit=+f.profit.value;
   if(!(leadPrice>=0)||!(leadCount>0)||!(sharedRate>0&&sharedRate<=100)||!(directRate>0&&directRate<=100)||!(profit>0)){
    say.innerHTML="<p>Enter valid numbers above zero and booking rates between 1 and 100.</p>";return;
   }
   const planCost=+p.month+p.setup/12;
   const sharedSpend=leadPrice*leadCount;
   const sharedWins=Math.max(1,Math.round(leadCount*(sharedRate/100)*10)/10);
   const sharedCpa=Math.round(sharedSpend/sharedWins);
   const breakEvenJobs=Math.ceil(planCost/profit);
   const directCalls=Math.ceil(breakEvenJobs/(directRate/100));
   say.innerHTML="<p><b>"+breakEvenJobs.toLocaleString("en-US")+(breakEvenJobs==1?" direct solar install":" direct solar installs")+" a month</b> breaks even on this plan (about "+directCalls.toLocaleString("en-US")+" direct inquiries at "+directRate+"% close rate).</p><p>By comparison, buying "+leadCount+" shared leads at $"+leadPrice.toLocaleString("en-US")+" costs $"+sharedSpend.toLocaleString("en-US")+"/mo (roughly $"+sharedCpa.toLocaleString("en-US")+" per won install at "+sharedRate+"% close rate).</p>";
  };
  f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("solar-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does solar SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp optimization, five service pages, two articles a month, and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Can SEO replace bought shared solar leads?",`Not overnight. Plan on months for organic pages to climb while keeping existing channels running. Once your site and Google profile rank locally, direct homeowners call your office directly instead of being auctioned to competitors.`],
  ["Should solar PV, battery storage and panel detach/reset have separate pages?",`Yes. A homeowner adding backup batteries or looking for solar removal before a roof tear-off searches very different phrases than a first-time solar buyer.`],
  ["Do you help filter out renters or shaded roofs?",`Yes. Clear readiness questions on your quote pages explain roof age, shading, utility bills, and panel size before anyone books a site survey.`],
  ["Do you work with another solar installer in my city?",`City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out competing solar companies in your territory.`],
  ["Can you guarantee first place on Google?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`]];

 const url="https://marcoseo.com/solar-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Solar SEO",serviceType:"Local SEO and direct lead generation for solar and battery storage installers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is posted on our home page.`],
  ["Which solar companies have you done this for?","None yet. You would be our first solar client. Every example screen, readiness check, and lead-cost figure on this page is made up. On the call, we inspect your live rankings against lead directories in your market."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central warns business owners away from agencies promising #1 rankings. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Do you work with installers who also do roofing or electrical?",`Yes. When one contractor holds solar, electrical, or roofing licenses, we build distinct service hubs so each trade ranks without confusing Google.`],
  ["What do I keep if I stop?",`Your website, domain, written guides, and primary ownership of your Google Business Profile stay with you.`]];

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","so-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const batterySms=phone("4:22","Rachel Kim","4:19 PM",[[1,"Sorry we missed your call. Are you looking at solar panels, battery backup, or panel removal?"],[0,"Adding a battery to existing solar, our utility cut export credits."],[1,"Got it. Can you text your utility name and approximate roof panel count so our designer can size it?"],[0,"PG&E, 18 panels. Friday afternoon works."]],"Booked: Fri 2:00 PM");
 const detachSms=phone("10:08","Trevor Brooks","10:05 AM",[[1,"Sorry we missed your call. Need a quote for solar, or a panel detach and reset for a new roof?"],[0,"Detach and reset. Roofer starts in two weeks."],[1,"We coordinate straight with your roofer and inspect flashing on reinstall. Want a Monday walk-through?"],[0,"Yes, Monday at 10 works."]],"Booked: Mon 10:00 AM");

 const checklist=`<aside class="so-chk" aria-labelledby="so-chk-h">
        <div class="so-chk__head">
          <h2 id="so-chk-h">Buyer Battery Readiness Checklist</h2>
          <p>Toggle what a homeowner has ready before requesting a quote to see how your page should respond.</p>
        </div>
        <div class="so-chk__list">
          ${CHECKLIST.map(([id,label,why],i)=>`<label class="so-chk__item" for="so-c-${id}"><input id="so-c-${id}" type="checkbox"${i<2?" checked":""}><span><b>${label}</b><small>${why}</small></span></label>`).join("\n          ")}
        </div>
        <div class="so-chk__out" aria-live="polite">
          <p class="so-chk__count" id="so-chk-count">2 of 5 items checked</p>
          <p id="so-chk-status"></p>
        </div>
        <p class="so-chk__note">Checklist stages are made-up qualification examples to reduce wasted site surveys.</p>
      </aside>`;

 return head("Solar SEO for Solar & Battery Installers | MarcoSEO","Solar SEO that brings direct homeowners instead of bought shared leads. Compare direct organic vs shared lead math and see our battery readiness checklist.","Solar SEO for installers tired of shared leads",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("solar")+`
<main id="main" class="solar">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Solar SEO that brings direct homeowners instead of shared lead auctions.</h1>
        <p>MarcoSEO helps solar and battery storage installers rank on Google Maps, local search and ChatGPT, so local homeowners call your office directly instead of getting sold to five competing brokers.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="so-from">Plans from $${low} a month. <a href="#so-cost">Compare direct vs shared lead math</a></p>
      </div>
      ${checklist}
    </div>
  </section>

  <section class="so-what ruled" aria-labelledby="so-what-h">
    <div class="wrap">
      <h2 id="so-what-h" class="rise"><span>What is solar and battery SEO?</span></h2>
      <p class="so-big">Solar SEO puts your local installation company ahead of national lead-broker directories when homeowners research solar panels, battery backup, utility net billing, or panel detach and reset.</p>
      <div class="so-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You install with your own local crew and want to cut reliance on shared leads","You have photos of real arrays, inverters, and battery walls in your service territory","You can plan several months ahead for steady organic inquiry growth"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="so-wait">
            <li>Calls go unanswered during office hours. Fix phone pickup first</li>
            <li>You need signed contracts this week. Pair paid search with SEO</li>
            <li>Your Google profile has fewer than 10 reviews. Ask energized homeowners first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="so-calls ruled" aria-labelledby="so-calls-h">
    <div class="wrap">
      <h2 id="so-calls-h" class="rise"><span>Four searches, four separate pages</span></h2>
      <p class="lead">Homeowners buying backup batteries and homeowners replacing a roof under existing panels need very different answers.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="so-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="so-months ruled" aria-labelledby="so-months-h">
    <div class="wrap">
      <h2 id="so-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Clear milestones built around direct homeowner trust and local utility rules.</p>
      <div class="so-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="so-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="so-proof ruled" aria-labelledby="so-proof-h">
    <div class="wrap">
      <h2 id="so-proof-h" class="rise"><span>Capture the inquiry before a broker resells it</span></h2>
      <p class="lead">When a homeowner calls from Google Maps and nobody picks up, an instant text keeps them talking to your office.</p>
      <div class="so-phones">
        <figure><div aria-hidden="true">${batterySms}</div><figcaption><h3>Battery add-on triage</h3><p>Collects utility name and panel count over text before scheduling a designer.</p></figcaption></figure>
        <figure><div aria-hidden="true">${detachSms}</div><figcaption><h3>Solar detach and reset booking</h3><p>Captures the roofer timeline and books the walk-through right away.</p></figcaption></figure>
      </div>
      <p class="so-src">Rachel Kim and Trevor Brooks are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="so-first ruled" aria-labelledby="so-first-h">
    <div class="wrap so-split">
      <div><h2 id="so-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="so-cost ruled" id="so-cost" aria-labelledby="so-cost-h">
    <div class="wrap">
      <h2 id="so-cost-h" class="rise"><span>Direct organic lead vs bought shared lead calculator</span></h2>
      <p class="lead">Our solar SEO plans run from $${low} to $${high} a month, plus setup. Compare your monthly shared-lead invoice against what direct installs need to break even.</p>
      <div class="so-cost__in">
        <form id="so-sum" class="so-sum" novalidate>
          <h3>Compare direct SEO against shared leads</h3>
          <label for="so-p">MarcoSEO Plan</label>
          <select id="so-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="so-pair">
            <div><label for="so-lp">Cost per shared lead</label><span class="so-in"><i>$</i><input id="so-lp" name="leadPrice" type="number" inputmode="numeric" min="0" value="85"></span></div>
            <div><label for="so-lc">Shared leads bought monthly</label><span class="so-in"><input id="so-lc" name="leadCount" type="number" inputmode="numeric" min="1" value="40"><i>leads</i></span></div>
          </div>
          <div class="so-pair">
            <div><label for="so-sr">Shared lead close rate</label><span class="so-in"><input id="so-sr" name="sharedRate" type="number" inputmode="numeric" min="1" max="100" value="5"><i>%</i></span></div>
            <div><label for="so-dr">Direct website close rate</label><span class="so-in"><input id="so-dr" name="directRate" type="number" inputmode="numeric" min="1" max="100" value="25"><i>%</i></span></div>
          </div>
          <label for="so-g">Profit per solar or battery install</label>
          <span class="so-in"><i>$</i><input id="so-g" name="profit" type="number" inputmode="numeric" min="1" value="4500"></span>
          <div class="so-out" id="so-out" aria-live="polite"></div>
          <p class="so-src">$85 lead price, 40 leads, 5% vs 25% close rates, and $4,500 install profit are made-up examples. Replace them with your own numbers. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="so-price" aria-labelledby="so-price-h">
          <h3 id="so-price-h">Starter plan</h3>
          <p class="so-price__n"><b>$${low}</b> a month</p>
          <p class="so-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="so-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="so-ask ruled" aria-labelledby="so-ask-h">
    <div class="wrap">
      <h2 id="so-ask-h" class="rise"><span>Ask every solar SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from solar installers</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("solar").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
