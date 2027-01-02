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
 ["solar installer near me","Are you really local?","They have heard of sellers who vanished and left a roof with no one to call.",["Your license number and where your yard or office is","That your own crew installs and does warranty work","How the utility hookup goes, step by step"]],
 ["solar and battery backup cost","What will it really cost?","They are tired of forms that hand their number to a string of sellers.",["What moves the price: system size, battery size, main panel and roof","Cash against a loan, including dealer fees","Photos of arrays and battery walls you wired"]],
 ["home battery backup for outages","Will the fridge stay on?","An outage sent them looking.",["One backed-up subpanel against the whole house","What happens on day three of an outage","Whether the panels still charge when the grid is down"]],
 ["solar panel removal and reinstall","Who moves my panels for the new roof?","The roofer will not touch the array, and the date is set.",["What you charge per panel, or by tier","How you work around the roofer's dates","What you check on racking, flashing and roof holes"]]];

const MONTHS=[
 ["Month 1","Calls stop slipping","Your Google and Yelp profiles are set up properly, missed-call text-back goes on, and you choose five services: perhaps solar, batteries, panel removal, repair and one more."],
 ["Month 2","The questions homeowners argue about","We work on those five pages. The two articles a month can take on things like export rates and battery size."],
 ["Month 3","Your own inquiries next to your bought ones","Put the dashboard's calls beside your lead invoice. We go through both with you and decide what to change."]];

const FIRST=[
 ["Add up last month's lead bill","Count the leads you paid for and the installs that came from them. That one number tells you what a won job costs now."],
 ["Point to a neutral guide",`Send homeowners to the ${out("https://www.energy.gov/cmei/systems/homeowners-guide-solar","Department of Energy guide to going solar")} on shade, roofs and hookup. It is more believable than your own payback chart.`],
 ["Show your license",`Print the number. In California, solar work has its own ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","C-46 license")}. Say how long inspection and utility approval usually take you.`],
 ["See who outranks you","Use our <a href=\"index.html#free-check\">free check</a> for solar installer and for home battery in your town. Note which results are lead sellers, not installers."],
 ["Ask for the review once the system is on","Wait for permission to operate, when they can watch it produce. Offer nothing in return."],
 ["Reply to missed calls by text","Someone who gets voicemail may tap an ad next. A short text with a callback time costs little."]];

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
  ["What does solar SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}, for profile setup, five service pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan is listed here</a>.`],
  ["Can I stop buying shared leads?",`Not at first. Keep buying while your own pages climb, which takes months. Cut back only when your own inquiries show it is safe.`],
  ["Who in solar have you worked with?","Nobody yet. You would be our first solar client. The names, texts and lead figures here are made up."],
  ["Do batteries and panel removal really need their own pages?",`Yes. A homeowner with a roofing date and one shopping for a first system have nothing in common but your panels.`],
  ["Can the site screen out renters and shaded roofs?",`It can ask about roof age, shade, the power bill and the main panel before anyone books a survey. Some will still slip through.`],
  ["We also do roofing or electrical. Does that work?","Yes. Each licensed trade gets its own set of pages, so a roofing search does not land on a battery page."],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate carries a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Is my city mine alone?","Only on Dominate, which includes city exclusivity."],
  ["If I stop, what do I keep?","The website, the domain, the written guides and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/solar-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Solar SEO",serviceType:"Local SEO and direct lead generation for solar and battery storage installers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","so-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const batterySms=phone("4:22","Rachel Kim","4:19 PM",[[1,"Sorry we missed your call. Are you looking at solar panels, battery backup, or panel removal?"],[0,"Adding a battery to existing solar, our utility cut export credits."],[1,"Got it. Can you text your utility name and approximate roof panel count so our designer can size it?"],[0,"PG&E, 18 panels. Friday afternoon works."]],"Booked: Fri 2:00 PM");
 const detachSms=phone("10:08","Trevor Brooks","10:05 AM",[[1,"Sorry we missed your call. Need a quote for solar, or a panel detach and reset for a new roof?"],[0,"Detach and reset. Roofer starts in two weeks."],[1,"We coordinate straight with your roofer and inspect flashing on reinstall. Want a Monday walk-through?"],[0,"Yes, Monday at 10 works."]],"Booked: Mon 10:00 AM");

 const checklist=`<aside class="so-chk" aria-labelledby="so-chk-h">
        <div class="so-chk__head">
          <h2 id="so-chk-h">Is this homeowner ready for a visit?</h2>
          <p>Tick what they have. The note under the list changes.</p>
        </div>
        <div class="so-chk__list">
          ${CHECKLIST.map(([id,label,why],i)=>`<label class="so-chk__item" for="so-c-${id}"><input id="so-c-${id}" type="checkbox"${i<2?" checked":""}><span><b>${label}</b><small>${why}</small></span></label>`).join("\n          ")}
        </div>
        <div class="so-chk__out" aria-live="polite">
          <p class="so-chk__count" id="so-chk-count">2 of 5 items checked</p>
          <p id="so-chk-status"></p>
        </div>
        <p class="so-chk__note">The stages are made-up examples.</p>
      </aside>`;

 return head("Solar SEO for Solar & Battery Installers | MarcoSEO","Solar SEO for installers who buy shared leads: compare the bill with your own inquiries, see what four pages need and check what to fix free.","Solar SEO for installers tired of shared leads",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("solar")+`
<main id="main" class="solar">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Solar SEO, so fewer of your jobs start as a bought lead.</h1>
        <p>MarcoSEO helps solar and battery installers get found on Google, so more homeowners come to you and not to a company that sells their number.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="so-from">Plans from $${low} a month. <a href="#so-cost">Compare it with your lead bill</a></p>
      </div>
      ${checklist}
    </div>
  </section>

  <section class="so-cost ruled" id="so-cost" aria-labelledby="so-cost-h">
    <div class="wrap">
      <h2 id="so-cost-h" class="rise"><span>What do bought leads cost you per install?</span></h2>
      <p class="lead">Put in your own lead bill. Then see how many installs a plan from $${low} to $${high} a month, plus setup, has to bring.</p>
      <div class="so-cost__in">
        <form id="so-sum" class="so-sum" novalidate>
          <h3>Your leads and our plan</h3>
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

  <section class="so-calls ruled" aria-labelledby="so-calls-h">
    <div class="wrap">
      <h2 id="so-calls-h" class="rise"><span>What homeowners want to know before they call</span></h2>
      <p class="lead">Each of these four deserves its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="so-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="so-proof ruled" aria-labelledby="so-proof-h">
    <div class="wrap">
      <h2 id="so-proof-h" class="rise"><span>The callers who found you themselves</span></h2>
      <p class="lead">They were never for sale, so do not lose them to voicemail. Starter sends the first text and you take over.</p>
      <div class="so-phones">
        <figure><div aria-hidden="true">${batterySms}</div><figcaption><h3>Adding a battery</h3><p>Utility name and panel count, before a designer gives up an afternoon.</p></figcaption></figure>
        <figure><div aria-hidden="true">${detachSms}</div><figcaption><h3>Panels off for a new roof</h3><p>The roofer's date is the first thing to learn.</p></figcaption></figure>
      </div>
      <p class="so-src">Rachel Kim and Trevor Brooks are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="so-first ruled" aria-labelledby="so-first-h">
    <div class="wrap so-split">
      <div><h2 id="so-first-h" class="rise"><span>Before you sign with any agency, including us</span></h2><p class="lead">Six free jobs. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="so-what ruled" aria-labelledby="so-what-h">
    <div class="wrap">
      <h2 id="so-what-h" class="rise"><span>What solar SEO can and cannot do</span></h2>
      <p class="so-big">Solar SEO is the work of showing up on Google when a homeowner looks for panels, a battery or a panel move. It cannot promise you will pass the big directories. It gives you your own way to be found.</p>
      <div class="so-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["Your own crew installs and you are tired of renting leads","You have photos of your arrays and battery walls","You can fund it for months before judging it"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="so-wait">
            <li>The office phone rings out. Fix that first</li>
            <li>You need contracts this week. This will not do that</li>
            <li>Finished customers have not left reviews. Ask them before paying anyone</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="so-months ruled" aria-labelledby="so-months-h">
    <div class="wrap">
      <h2 id="so-months-h" class="rise"><span>Three months, in order</span></h2>
      <p class="lead">First comes a free 30-minute call about your market.</p>
      <div class="so-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="so-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Installers ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("solar").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
