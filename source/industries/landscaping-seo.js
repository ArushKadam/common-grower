// The words and layout of landscaping-seo.html. build.js passes in the shared parts of the site.
// Main searches: "landscaping seo", "lawn care seo", "landscaper seo agency", "local seo for landscapers", "hardscaping seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const MODES=[
 {id:"route",label:"Weekly Route Maintenance",title:"Fill compact neighborhood lawn and irrigation routes",
  lead:"Route work lives or dies by drive time. SEO for mowing, edging and sprinkler repair should stack stops inside the same five zip codes.",
  queries:["lawn care service near me","sprinkler repair near me","yard cleanup service"],
  checks:["Show the neighborhoods and zip codes your trucks already run each day","Explain weekly or bi-weekly schedules, gate access and pet notes in plain words","Include a starting range by lot size so small-yard shoppers know what to expect","Turn on missed-call text-back so calls go to a queue while mowers and blowers run"],
  sideTitle:"What your route page needs first",
  sideLead:"Homeowners comparing mowing crews want speed, clear days and reliable billing.",
  sideList:["Exact mowing and edging day windows by neighborhood","Simple checkup pricing for spring startups and broken sprinkler heads","Reviews mentioning crews showing up on the same day every week"]},
 {id:"build",label:"$15k+ Hardscape Design-Build",title:"Attract homeowners planning $15k+ patios, walls and yard rebuilds",
  lead:"Hardscape buyers compare photos, drainage prep and contractor licenses for weeks before calling. One generic lawn care page turns them away.",
  queries:["paver patio contractor near me","retaining wall builder","backyard hardscape design"],
  checks:["Build separate pages for paver patios, retaining walls, outdoor kitchens and drainage","Show base depth, slope grading and material options in clear photos","Display your active contractor license and local permit steps up front","State a realistic project minimum so $3,000 concrete patch requests filter out early"],
  sideTitle:"What your hardscape page needs first",
  sideLead:"Design-build homeowners want proof you build to last, not a fast quote.",
  sideList:["Before-and-after photos from real backyards in towns you serve","Clear explanation of excavation, compacted gravel base and drainage lines","A short intake form asking for rough dimensions and target budget before a site walk"]}];

const CALLS=[
 ["lawn care service near me","They want a steady weekly crew","They are tired of crews skipping weeks or leaving gates open.",["The exact towns and neighborhoods on your route","What a standard mow, edge and blow visit includes","How billing, rain days and gate codes work"]],
 ["sprinkler repair near me","Water is pooling in the yard","A broken head or stuck valve is wasting water today.",["A phone number they can tap at the top","Whether you service smart timers, valves and drip zones","Your service call fee and how fast a tech can stop by"]],
 ["paver patio installation cost","They are pricing a backyard build","They want to know why quotes vary by tens of thousands.",["Realistic starting ranges for pavers versus poured concrete","How base prep, grading and drainage affect the total","Photos of completed patios and retaining walls you built"]],
 ["yard drainage contractor","Water sits next to the house","Heavy rain left mud or water creeping toward the foundation.",["Whether you install French drains, catch basins and re-grading","How you tie discharge lines into local code rules","Clear steps for an on-site elevation check"]]];

const MONTHS=[
 ["Month 1","Google profile, tracking and core pages","We clean up your Google Business Profile, set your service-area towns, turn on missed-call text-back, and build or rewrite five core pages around lawn routes, irrigation and hardscaping."],
 ["Month 2","Hardscape, irrigation and real city pages","We publish dedicated pages for paver patios, drainage and sprinkler repair, build town pages only where you have real yard photos to show, and add two helpful local articles."],
 ["Month 3","Route density, reviews and search fixes","We inspect call logs to see which pages bring recurring routes versus design-build leads, expand post-job review texts, and tighten pages sitting below page one."]];

const FIRST=[
 ["Run the two core searches yourself",`Use our <a href="index.html#free-check">free check</a> twice: once for lawn maintenance and once for paver patio installation in your town. See whether Google Maps shows you for one and hides you for the other.`],
 ["Cite real water data on irrigation pages",`Do not guess at water waste numbers. Point sprinkler repair visitors to the ${out("https://www.epa.gov/watersense/fix-leak-week","US EPA WaterSense Fix a Leak Week")} guidance, which notes that household leaks waste nearly 1 trillion gallons of water nationwide each year and broken or misaligned sprinkler heads are a leading outdoor source.`],
 ["Display your state contractor license clearly",`Put your license number in plain text on hardscape and irrigation pages, such as California's ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","CSLB C-27 Landscaping Contractor")} license for grading, irrigation, planting and pavers.`],
 ["Separate route mowing from design-build work","Keep Landscaper as your main Google Business Profile category, then give weekly lawn care, irrigation repair and hardscape construction their own website pages."],
 ["Ask for reviews right after the final walk","Send a direct Google review link the day a patio is swept or after the first month of spotless weekly cuts. Never offer a free cut or discount for a review."],
 ["Answer missed calls by text while machines run","You cannot hear a ring over a commercial mower or plate compactor. Set an automatic text reply asking for their street, service needed and a quick yard photo."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".ln-tabs button")],panels=[...document.querySelectorAll(".ln-panel")];
 tabs.forEach(t=>t.addEventListener("click",()=>{
  const id=t.dataset.mode;
  tabs.forEach(b=>b.setAttribute("aria-selected",b===t?"true":"false"));
  panels.forEach(p=>p.hidden=p.dataset.panel!==id);
 }));
 const f=document.getElementById("ln-sum"),say=document.getElementById("ln-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,mo=+f.monthly.value,months=+f.months.value,yrs=+f.years.value,rate=+f.rate.value;
  if(!(mo>0)||!(months>=1&&months<=12)||!(yrs>=1&&yrs<=20)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter a monthly route price, 1 to 12 billing months, 1 to 20 client years, and a close rate from 1 to 100.</p>";
   return;
  }
  const annual=mo*months,ltv=annual*yrs,planYr=+p.month*12+ +p.setup;
  const clients=Math.ceil(planYr/annual),calls=Math.ceil(clients/(rate/100));
  const buildsCover=Math.max(1,Math.round((4500/(+p.month+ +p.setup/12))*10)/10);
  say.innerHTML="<p><b>$"+annual.toLocaleString("en-US")+" a year</b> per route client ($"+ltv.toLocaleString("en-US")+" over "+yrs+(yrs==1?" year":" years")+").</p>"+
   "<p><b>"+clients.toLocaleString("en-US")+(clients==1?" new weekly route client":" new weekly route clients")+"</b> pays back a full year of this plan (about "+calls.toLocaleString("en-US")+" quote calls at "+rate+"%). Or one $4,500-profit hardscape build covers about "+buildsCover+" months.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("landscaping-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does landscaping SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does landscaping SEO take to bring calls?",`Plan on months, not days. Google Business Profile updates can improve Map visibility sooner, while competitive hardscape and city pages often take several months.`],
  ["Should we put lawn maintenance and hardscaping on one page?",`No. A homeowner hiring a weekly mowing crew and a homeowner spending $25,000 on a paver patio search different words and ask different questions. Give each its own page.`],
  ["How do we avoid getting tiny mow requests on hardscape pages?",`Put a clear starting project range on your patio, wall and drainage pages, show multi-step excavation photos, and ask for rough yard size and budget on your quote form.`],
  ["Do landscapers need separate pages for every town?",`Only build a town page where you can show real jobs from that town: yard photos, common soil or slope challenges, and local permit rules. Ten copy-paste pages with only the city name changed will not help.`],
  ["Can you guarantee first place on Google for landscaper searches?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]];

 const url="https://marcoseo.com/landscaping-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Landscaping SEO",serviceType:"Search engine optimization and local lead follow-up for landscaping, lawn maintenance, irrigation and hardscaping companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which landscaping companies have you done this for?","None yet. You would be our first landscaping client. Oakridge Landscape and Irrigation and every screen on this page are made-up examples. On the call, we inspect your live rankings and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of guarantees of #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another landscaper in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out a competitor across town, so ask before choosing a tier."],
  ["What do I own if I ever leave?",`Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours.`]];

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("landscaping-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2F6B52"/><path d="M16 7c5 4 7 9 6 14-5 1-10-1-12-6 1-4 3-6 6-8z" fill="#fff"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M8 21l8-11 8 11z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<source[^>]*>/,""),[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","landscaper near me"],["roofer+near+me","landscaper+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Lawn Care &amp; Hardscaping | Oakridge Landscape &amp; Irrigation"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Weekly lawn routes, sprinkler repair and custom paver patios. Local crew, clear quotes. Book a <b>landscaper near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Landscape &amp; Irrigation"],["oakridgeroofing.com","oakridgelandscape.com"],["Roofing contractor","Landscaper"],
  ["Roof repair in your town","Lawns, irrigation and patios"],["Local crew. Clear quotes.","Weekly care and design-build."],
  ["Fast, honest quote and fixed our leak the same afternoon.","Our lawn crew comes every Tuesday and fixed two broken sprinkler zones fast."],
  ["How do I know if my roof needs a repair?","How much does weekly lawn care cost?"],["Can a roof leak be fixed in the rain?","When should I aerate and overseed my lawn?"],["Who do I call for a leaking roof?","How long does a paver patio install take?"],["How long does a roof repair take?","Do landscapers repair underground irrigation leaks?"],
  ["Summit Ridge Roofing","Summit Ridge Lawn &amp; Patio"],["summitridgeroofing.com/emergency","summitridgelawn.com/hardscaping"],
  ["Emergency Roof Leak Repair &amp; Tarping","Paver Patios, Retaining Walls &amp; Drainage"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Custom outdoor living, stone walls and smart irrigation installs backed by clear written estimates."],
  ["Free Leak Estimate","Hardscape Gallery"],["Storm Repair","Weekly Routes"]]);

 const mapShot=swap(shots.profiles,[["Oakridge Roofing Co.","Oakridge Landscape &amp; Irrigation"],["Roofing contractor","Landscaper"]]);
 const phoneShot=swap(shots.follow.replace("shot--night","shot--night ln-phone"),[
  ["9:48","1:42"],["9:47 PM","1:40 PM"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-out">Sorry we missed your call while our crew is running mowers. Are you looking for weekly lawn care, irrigation repair or a patio project?</p>'],
  ['<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.</p></div><p class="i-sent">Delivered</p>','<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-in">Backyard paver patio and two sprinkler lines moved.</p></div><p class="i-sent">Delivered</p><p class="bub-out">Got it. We can walk the yard Thursday at 10:00 AM and measure slope and base depth.</p>'],
  ["8 works. Thank you!","Thursday at 10 works. Thanks."],["Booked for 8:00 AM","Booked: Thu 10:00 AM"]]);

 return head("Landscaping SEO for Lawn Care, Irrigation & Hardscaping | MarcoSEO","Landscaping SEO that separates weekly lawn routes from $15k+ hardscape builds, fixes missed calls while crews run equipment, and builds steady local jobs.","Landscaping SEO for crews that want routes and hardscapes",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("landscaping")+`
<main id="main" class="landscape">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Landscaping SEO for crews that want routes and hardscapes.</h1>
        <p>MarcoSEO helps lawn maintenance, irrigation and hardscape companies show up on Google Maps, local search and ChatGPT, then texts missed calls back while your crew is running mowers or setting pavers.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ln-from">Plans from $${low} a month. <a href="#ln-cost">See what routes and builds earn</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ln-mode ruled" aria-labelledby="ln-mode-h">
    <div class="wrap">
      <h2 id="ln-mode-h" class="rise"><span>Two different jobs, two different SEO playbooks</span></h2>
      <p class="lead">Switch between recurring maintenance routes and $15k+ hardscape builds to see what each page and call flow needs.</p>
      <div class="ln-tabs" role="tablist" aria-label="Landscaping service focus">
        ${MODES.map((m,i)=>`<button type="button" role="tab" id="ln-tab-${m.id}" aria-selected="${i===0?"true":"false"}" aria-controls="ln-panel-${m.id}" data-mode="${m.id}">${m.label}</button>`).join("")}
      </div>
      ${MODES.map((m,i)=>`<div class="ln-panel" id="ln-panel-${m.id}" role="tabpanel" aria-labelledby="ln-tab-${m.id}" data-panel="${m.id}"${i===0?"":" hidden"}>
        <div class="ln-pane">
          <h3>${m.title}</h3>
          <p>${m.lead}</p>
          <div class="ln-tags">${m.queries.map(q=>`<span>${I("search")}${q}</span>`).join("")}</div>
          <ul class="ticks">${m.checks.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <aside class="ln-pane ln-pane--dark">
          <h3>${m.sideTitle}</h3>
          <p>${m.sideLead}</p>
          <ul class="ticks">${m.sideList.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </aside>
      </div>`).join("")}
    </div>
  </section>

  <section class="ln-what ruled" aria-labelledby="ln-what-h">
    <div class="wrap">
      <h2 id="ln-what-h" class="rise"><span>What is landscaping SEO?</span></h2>
      <p class="ln-big">Landscaping SEO (search engine optimization) puts your company on Google when homeowners look for weekly lawn care, sprinkler repair or backyard hardscaping. AEO (answer engine optimization) helps AI tools like ChatGPT recommend you directly.</p>
      <div class="ln-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want dense neighborhood routes instead of driving across three counties","You have real photos of patios, grading and trimmed lawns your crew completed","You have room on the schedule and can plan a season ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ln-wait">
            <li>Trucks are already maxed out and calls sit in voicemail. Fix call pickup first</li>
            <li>You need new lawns to mow next Monday. Start with ads, not SEO alone</li>
            <li>Your Google profile has fewer than 10 reviews. Ask recent clients first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ln-calls ruled" aria-labelledby="ln-calls-h">
    <div class="wrap">
      <h2 id="ln-calls-h" class="rise"><span>Four searches, four different pages</span></h2>
      <p class="lead">One "Landscaping Services" page cannot sell both a $180 mowing route and a $25,000 paver patio. Give each core job its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="ln-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ln-months ruled" aria-labelledby="ln-months-h">
    <div class="wrap">
      <h2 id="ln-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague retainers. Here is the exact order we work through once you start.</p>
      <div class="ln-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ln-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ln-proof ruled" aria-labelledby="ln-proof-h">
    <div class="wrap">
      <h2 id="ln-proof-h" class="rise"><span>Built to earn the Map tap and keep the lead</span></h2>
      <p class="lead">A complete local profile wins the call. Fast text follow-up keeps the homeowner from dialing the next crew down the street.</p>
      <div class="ln-screens">
        <figure><div aria-hidden="true">${mapShot}</div><figcaption><h3>Google and Yelp profiles synced</h3><p>Accurate service areas, verified hours and clear trade details when locals look on the map.</p></figcaption></figure>
        <figure><div aria-hidden="true">${phoneShot}</div><figcaption><h3>Instant missed-call text-back</h3><p>When a homeowner calls while mowers or saws are loud, a reply sorts maintenance from builds right away.</p></figcaption></figure>
      </div>
      <p class="ln-src">Oakridge Landscape and Irrigation and the phone conversation above are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="ln-first ruled" aria-labelledby="ln-first-h">
    <div class="wrap ln-split">
      <div><h2 id="ln-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ln-cost ruled" id="ln-cost" aria-labelledby="ln-cost-h">
    <div class="wrap">
      <h2 id="ln-cost-h" class="rise"><span>Annual route value calculator</span></h2>
      <p class="lead">Our landscaping SEO plans run from $${low} to $${high} a month, plus setup. A single weekly lawn account compounds across the whole mowing season.</p>
      <div class="ln-cost__in">
        <form id="ln-sum" class="ln-sum" novalidate>
          <h3>See what one route client is worth</h3>
          <label for="ln-p">Plan</label>
          <select id="ln-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="ln-pair">
            <div><label for="ln-m">Monthly route revenue per yard</label><span class="ln-in"><i>$</i><input id="ln-m" name="monthly" type="number" inputmode="numeric" min="1" value="180"></span></div>
            <div><label for="ln-b">Billing months per year</label><span class="ln-in"><input id="ln-b" name="months" type="number" inputmode="numeric" min="1" max="12" value="10"><i>mo</i></span></div>
          </div>
          <div class="ln-pair">
            <div><label for="ln-y">Average years a client stays</label><span class="ln-in"><input id="ln-y" name="years" type="number" inputmode="numeric" min="1" max="20" value="3"><i>yr</i></span></div>
            <div><label for="ln-r">Quote calls you win</label><span class="ln-in"><input id="ln-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="50"><i>%</i></span></div>
          </div>
          <div class="ln-out" id="ln-out" aria-live="polite"></div>
          <p class="ln-src">$180 a month, 10 active months, 3 years and 50% close rate are made-up examples. Replace them with your own crew numbers. Today's plan price and setup are shown. Ad spend is extra.</p>
        </form>
        <aside class="ln-price" aria-labelledby="ln-price-h">
          <h3 id="ln-price-h">Starter plan</h3>
          <p class="ln-price__n"><b>$${low}</b> a month</p>
          <p class="ln-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="ln-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="ln-ask ruled" aria-labelledby="ln-ask-h">
    <div class="wrap">
      <h2 id="ln-ask-h" class="rise"><span>Ask every landscaping SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from landscaping owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("landscaping").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
