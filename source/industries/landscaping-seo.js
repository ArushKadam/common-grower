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
 ["lawn care service near me","Weekly mowing","The last crew skipped weeks or left the gate open.",["The towns and neighborhoods on your route","What one visit includes","Rain days, gate codes and billing"]],
 ["sprinkler repair near me","Something is leaking now","A broken head or a stuck valve is soaking the yard.",["A number to tap","Timers, valves and drip: which you fix","The visit fee and how soon"]],
 ["paver patio installation cost","Dreaming about the back yard","Quotes come in thousands apart and they cannot tell why.",["A starting range, pavers against concrete","What base, grading and drainage add","Patios and walls you built"]],
 ["yard drainage contractor","Water against the house","It rained, and now they are scared for the foundation.",["French drain, catch basin or regrade, and when","Where the water is allowed to go","What you measure on the first visit"]]];

const MONTHS=[
 ["Month 1","Routes and towns","Your Google and Yelp profiles list what you do and where, missed-call text-back goes on, and we agree five services split between upkeep and builds."],
 ["Month 2","The pages that pay for the truck","We start with whichever side you want more of, and write the first two articles."],
 ["Month 3","Route or build?","The dashboard shows the calls. You tell us which were mowing and which were projects, and we shift the work."]];

const FIRST=[
 ["Draw your route on a map","Name those towns on your site and your profile. Stops close together are worth more than far ones."],
 ["Keep Landscaper as your main category","Then give mowing, irrigation and hardscape a page each."],
 ["Print your license number",`Homeowners check it before a big build. California's is the ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","C-27 Landscaping license")}.`],
 ["Cite water figures, do not guess them",`The ${out("https://www.epa.gov/watersense/fix-leak-week","EPA's Fix a Leak Week page")} puts household leaks at nearly 1 trillion gallons a year across the country. Use it on your sprinkler page.`],
 ["Ask at the right moment","After the final walk on a patio, or a month of clean weekly cuts. No free mow in return."],
 ["Text back over the mower","You will not hear it ring. Ask for the street, the job and a photo."]];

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
  ["Where do we show up today?","The <a href=\"index.html#free-check\">free check</a> will show you. Try lawn care and then hardscaping, because the results can differ."],
  ["What does landscaping SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}, with your profiles, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra. <a href="index.html#pricing">Plans in full</a>.`],
  ["Any landscapers among your clients?","No. You would be our first. Oakridge Landscape and Irrigation and the text thread are made up."],
  ["Will it work before spring?",`Maybe not. Plan on months, so start before the season, not in it. Profile fixes can show sooner.`],
  ["Can mowing and patios share a page?",`Keep them apart. A weekly mow and a paver patio are different money and different questions.`],
  ["How do we keep small mows off the patio page?",`Give a starting project price, show the digging and base work, and ask for yard size and budget on the form.`],
  ["Should every town get a page?",`Only towns where you have yards to show. City pages come with Growth.`],
  ["Can you guarantee first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Do you also take the crew across town?","City exclusivity is part of Dominate only."],
  ["What stays ours?","The website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/landscaping-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Landscaping SEO",serviceType:"Search engine optimization and local lead follow-up for landscaping, lawn maintenance, irrigation and hardscaping companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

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
        <h1>Landscaping SEO for mowing routes and hardscape builds.</h1>
        <p>MarcoSEO helps homeowners find your lawn, irrigation or hardscape company on Google, and text back the calls you cannot hear over the mower.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ln-from">Plans from $${low} a month. <a href="#ln-cost">See what a route client is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ln-mode ruled" aria-labelledby="ln-mode-h">
    <div class="wrap">
      <h2 id="ln-mode-h" class="rise"><span>Are you selling weekly visits or a new back yard?</span></h2>
      <p class="lead">Most companies sell both. Pick one to see what its page and phone need.</p>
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

  <section class="ln-calls ruled" aria-labelledby="ln-calls-h">
    <div class="wrap">
      <h2 id="ln-calls-h" class="rise"><span>From a mow to a drain: four homeowners</span></h2>
      <p class="lead">A $180 monthly mowing account and a $25,000 patio cannot share a sales pitch.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="ln-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ln-cost ruled" id="ln-cost" aria-labelledby="ln-cost-h">
    <div class="wrap">
      <h2 id="ln-cost-h" class="rise"><span>A route client pays again next month</span></h2>
      <p class="lead">Count what one account brings over the seasons you keep it, then set it against $${low} to $${high} a month, plus setup.</p>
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

  <section class="ln-first ruled" aria-labelledby="ln-first-h">
    <div class="wrap ln-split">
      <div><h2 id="ln-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ln-proof ruled" aria-labelledby="ln-proof-h">
    <div class="wrap">
      <h2 id="ln-proof-h" class="rise"><span>The profile they tap, and the text they get</span></h2>
      <p class="lead">A full profile gets the tap. Starter's missed-call text holds the caller until you can stop.</p>
      <div class="ln-screens">
        <figure><div aria-hidden="true">${mapShot}</div><figcaption><h3>Google and Yelp profiles synced</h3><p>Accurate service areas, verified hours and clear trade details when locals look on the map.</p></figcaption></figure>
        <figure><div aria-hidden="true">${phoneShot}</div><figcaption><h3>Instant missed-call text-back</h3><p>When a homeowner calls while mowers or saws are loud, a reply sorts maintenance from builds right away.</p></figcaption></figure>
      </div>
      <p class="ln-src">Oakridge Landscape and Irrigation and the phone conversation above are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="ln-what ruled" aria-labelledby="ln-what-h">
    <div class="wrap">
      <h2 id="ln-what-h" class="rise"><span>Should you grow right now?</span></h2>
      <p class="ln-big">SEO (search engine optimization) is the work of showing up on Google for the yard jobs you want. AEO (answer engine optimization) does the same for ChatGPT and similar tools, and comes with Growth.</p>
      <div class="ln-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want stops closer together, or more builds","You have photos of your own yards","You plan a season ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ln-wait">
            <li>The trucks are full and voicemail is too. Fix that first</li>
            <li>You need new lawns by Monday. Try flyers or ads</li>
            <li>Regular clients were never asked for a review. Ask them</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ln-months ruled" aria-labelledby="ln-months-h">
    <div class="wrap">
      <h2 id="ln-months-h" class="rise"><span>A first quarter with us</span></h2>
      <p class="lead">It opens with a free 30-minute call.</p>
      <div class="ln-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ln-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Landscapers ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("landscaping").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
