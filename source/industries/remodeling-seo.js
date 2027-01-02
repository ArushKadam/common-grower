// The words and layout of remodeling-seo.html. build.js passes in the shared parts of the site.
// Main searches: "remodeling seo", "kitchen remodeling seo", "bathroom remodeling seo", "adu contractor seo", "general contractor seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["kitchen remodel cost near me","They are budgeting a full project","Low-price listings hide cabinet grade, electrical upgrades and permits.",["Realistic local ranges for pull-and-replace versus layout changes","What drives cost: cabinetry, quartz, subpanel updates and inspections","Photos showing demo, rough-in framing and finished kitchens"]],
 ["bathroom remodeling contractor","They want one clean, watertight build","Poor waterproofing fails quietly behind tile within a few years.",["How you waterproof showers and test shower pans","Rough timeline from demolition to final fixture set","Examples of primary baths, curbless showers and hall baths"]],
 ["adu builder near me","They want a backyard unit or garage conversion","Setbacks, utility trenching and city plan checks confuse homeowners.",["Detached versus garage conversion basics and rough starting budgets","How local zoning, Title 24 energy rules and utility hookups work","Clear design-to-permit steps before breaking ground"]],
 ["design build vs general contractor","They are choosing how to run the job","They want one accountable team instead of chasing architects and subs.",["Whether you handle architectural plans, engineering and city permits","How allowances and change orders work in plain terms","Your active contractor license number and insurance coverage"]]];

const MONTHS=[
 ["Month 1","Google profile, tracking and core pages","We clean up your Google Business Profile, verify your service area, turn on missed-call text-back, and build or rewrite five core pages around kitchens, baths, ADUs and full-home remodels."],
 ["Month 2","Budget filters, permits and city pages","We add realistic starting budget ranges and intake filters to keep handyman requests off your calendar, build town pages with real job photos, and write two local guides."],
 ["Month 3","Lead quality, reviews and search fixes","We review call and form logs to see which searches bring qualified builds, schedule review requests at final sign-off, and refine pages sitting below page one."]];

const FIRST=[
 ["Run the two core searches yourself",`Use our <a href="index.html#free-check">free check</a> twice: once for kitchen remodeling and once for ADU builder in your town. See whether you show on Google Maps for one and miss the other.`],
 ["Show your state general contractor license clearly",`Put your active license number in plain text on every project page, such as California's ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","CSLB B General Building Contractor")} classification for multi-trade remodeling and structural work.`],
 ["Link to local city permit rules on ADU and remodel pages",`Explain permitting plainly with real local links, like how ${out("https://www.sanramon.ca.gov/our_city/departments_and_divisions/community_development/building_and_safety_services","San Ramon Building and Safety Services")} handles residential building permits and inspections. Real local details outperform generic city pages.`],
 ["State realistic starting project ranges","If your minimum kitchen remodel starts at $45,000 or baths start at $25,000, say so right on the page. You save hours of unpaid site visits."],
 ["Show rough-in work alongside finished photos","Homeowners love clean kitchens, and serious buyers trust seeing straight framing, copper plumbing, electrical rough-in and tidy jobsite dust protection."],
 ["Qualify missed calls by text while you walk jobsites","You cannot stop an inspection or framing walk to price a bath. Set an automatic text reply asking for project type, city and rough budget range before scheduling a call."]];

const PAGE_JS=()=>{
 const RULES={
  kitchen:{min:45000,minLabel:"$45,000",name:"Kitchen remodel",
   lowTitle:"Filtered politely before the site visit",
   lowBody:"A full permitted kitchen with cabinets, electrical and plumbing rarely pencils under $45,000. The form politely shares a realistic range and suggests a smaller cabinet refacing or handyman trade before booking your calendar.",
   okTitle:"Qualified for a scheduled 20-minute scope call",
   okBody:"This inquiry matches your kitchen minimum. Your form collects rough layout dimensions, target start quarter and whether plans exist, then books a short call before any drive time.",
   lowChecks:["Saves 2 hours of unpaid driving and estimating","Keeps pricing honest without sounding rude","Offers a smaller resource link instead of ghosting"],
   okChecks:["Captures square footage and wall-removal scope","Confirms rough budget fits local labor and permits","Routes directly onto your weekly estimate calendar"]},
  bath:{min:25000,minLabel:"$25,000",name:"Primary bath remodel",
   lowTitle:"Filtered politely before the site visit",
   lowBody:"A full bath remodel with waterproofing, tile, plumbing rough-in and permits usually starts near $25,000. The form flags the gap kindly before a project manager drives out.",
   okTitle:"Qualified for a scheduled 20-minute scope call",
   okBody:"This bath inquiry meets your realistic build floor. The form asks for tub-to-shower conversion details and timeline, then offers open call slots.",
   lowChecks:["Keeps $3,000 vanity-swap requests off your estimator's route","Protects margin on licensed multi-trade bath work","Leaves the homeowner with clear starting expectations"],
   okChecks:["Flags waterproofing and curb/curbless preference","Checks city permit needs early","Books a pre-screened 20-minute intro call"]},
  adu:{min:140000,minLabel:"$140,000",name:"Detached or garage ADU",
   lowTitle:"Filtered politely before the site visit",
   lowBody:"Even a compact garage conversion or detached ADU carries design, utility trenching, Title 24 energy compliance and permit fees well above $140,000. Filtering early stops unrealistic inquiries.",
   okTitle:"Qualified for a feasibility and design call",
   okBody:"This homeowner has a realistic ADU budget. The intake asks for parcel address, detached versus garage conversion, and utility access before scheduling.",
   lowChecks:["Prevents hours spent explaining permit and trenching costs","Clarifies full-build versus tiny-shed realities","Saves your estimator for real six-figure builds"],
   okChecks:["Collects lot address for quick zoning and setback check","Confirms detached versus conversion scope","Sets clear next steps for feasibility and design"]}
 };
 const state={proj:"kitchen",budget:65000,struct:"cosmetic"};
 const projBtns=[...document.querySelectorAll("[data-rm-proj]")];
 const budBtns=[...document.querySelectorAll("[data-rm-bud]")];
 const strBtns=[...document.querySelectorAll("[data-rm-str]")];
 const badge=document.getElementById("rm-vbadge"),title=document.getElementById("rm-vtitle"),
  body=document.getElementById("rm-vbody"),list=document.getElementById("rm-vlist"),foot=document.getElementById("rm-vfoot");
 if(badge&&title){
  const update=()=>{
   projBtns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.rmProj===state.proj?"true":"false"));
   budBtns.forEach(b=>b.setAttribute("aria-pressed",+b.dataset.rmBud===state.budget?"true":"false"));
   strBtns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.rmStr===state.struct?"true":"false"));
   const r=RULES[state.proj],need=state.struct==="structural"&&state.proj!=="adu"?Math.max(r.min,55000):r.min;
   const pass=state.budget>=need;
   badge.textContent=pass?"Qualified inquiry":"Filtered before site visit";
   badge.className=pass?"rm-badge":"rm-badge rm-badge--hold";
   title.textContent=pass?r.okTitle:r.lowTitle;
   body.textContent=pass?r.okBody:r.lowBody;
   const items=pass?r.okChecks:r.lowChecks;
   list.innerHTML=items.map(x=>`<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${x}</li>`).join("");
   foot.textContent=pass
    ?"Result for "+r.name+" ("+state.struct+" scope): Passes to your calendar with scope notes attached. Made-up example filter."
    :"Result for "+r.name+" ("+state.struct+" scope): Needs at least "+need.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0})+" locally. Made-up example filter.";
  };
  projBtns.forEach(b=>b.addEventListener("click",()=>{state.proj=b.dataset.rmProj;update()}));
  budBtns.forEach(b=>b.addEventListener("click",()=>{state.budget=+b.dataset.rmBud;update()}));
  strBtns.forEach(b=>b.addEventListener("click",()=>{state.struct=b.dataset.rmStr;update()}));
  update();
 }

 const f=document.getElementById("rm-sum"),say=document.getElementById("rm-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,contract=+f.contract.value,gross=+f.gross.value,over=+f.over.value,rate=+f.rate.value;
  if(!(contract>0)||!(gross>0&&gross<=90)||!(over>=0&&over<gross)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter a contract size, gross margin above overhead (1 to 90%), and a close rate from 1 to 100.</p>";
   return;
  }
  const netPct=(gross-over)/100,netProfit=Math.round(contract*netPct);
  const moCost=+p.month+ +p.setup/12,yrCost=+p.month*12+ +p.setup;
  const coversMo=Math.max(1,Math.round((netProfit/moCost)*10)/10);
  const callsNeeded=Math.ceil((yrCost/netProfit)/(rate/100));
  say.innerHTML="<p><b>$"+netProfit.toLocaleString("en-US")+" net profit</b> on one build ("+Math.round(netPct*100)+"% net margin after overhead).</p>"+
   "<p>One signed build covers about <b>"+coversMo+" months</b> of this plan. At "+rate+"% close rate, "+callsNeeded.toLocaleString("en-US")+" qualified design calls a year covers a full year of marketing.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("remodeling-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does remodeling SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does SEO take for kitchen, bath and ADU contractors?",`Plan on months, not days. Remodeling searches are competitive, so expect Google profile improvements sooner and new kitchen, bath and ADU pages to build over several months.`],
  ["How do we keep $5,000 handyman jobs out of our inbox?",`State clear starting ranges right on your kitchen, bath and ADU pages, show multi-trade permit steps, and add a short budget selector on your quote form.`],
  ["Should kitchens, bathrooms and ADUs each have separate pages?",`Yes. Homeowners planning a backyard ADU ask about setbacks and utilities, while kitchen buyers ask about cabinets and moving walls. Give each project type its own page.`],
  ["Do remodeling contractors need city pages?",`Only build a city page where you have completed builds to show: project photos, architectural style and local permit or inspection notes. Never duplicate ten pages with only the town name swapped.`],
  ["Can you guarantee first place on Google for contractor searches?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]];

 const url="https://marcoseo.com/remodeling-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Remodeling SEO",serviceType:"Search engine optimization and lead qualification for kitchen, bath and ADU remodeling contractors",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which remodeling contractors have you done this for?","None yet. You would be our first remodeling client. Oakridge Design and Remodel and every screen on this page are made-up examples. On the call, we inspect your live rankings and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of guarantees of #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another remodeler in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out a competitor across town, so check before choosing a tier."],
  ["What do I own if I ever leave?",`Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours.`]];

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("remodeling-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2F6B52"/><path d="M9 17l7-6 7 6v7H9z" fill="#fff"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M9 9h14v14H9z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","kitchen remodeling contractor near me"],["roofer+near+me","kitchen+remodeling+contractor+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Kitchen, Bath &amp; ADU Remodeling | Oakridge Design &amp; Remodel"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Licensed general contractor for kitchen remodels, custom baths and ADUs. Permits handled cleanly. Book a <b>kitchen remodeling contractor near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Design &amp; Remodel"],["oakridgeroofing.com","oakridgedesignremodel.com"],["Roofing contractor","General contractor"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Clean dust barriers, clear permit schedule, and our kitchen finished on the agreed budget."],
  ["How do I know if my roof needs a repair?","How much does a full kitchen remodel cost?"],["Can a roof leak be fixed in the rain?","How long does a bathroom remodel take?"],["Who do I call for a leaking roof?","Do I need permits for a garage ADU conversion?"],["How long does a roof repair take?","What license should a remodeling contractor hold?"],
  ["Summit Ridge Roofing","Summit Ridge Builders"],["summitridgeroofing.com/emergency","summitridgebuilders.com/adu"],
  ["Emergency Roof Leak Repair &amp; Tarping","Custom ADU &amp; Bath Remodeling"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Full-service residential remodeling, structural wall removal and backyard ADUs backed by written scopes."],
  ["Free Leak Estimate","ADU Cost Guide"],["Storm Repair","Portfolio"]]);

 const dashShot=swap(shots.dash,[
  ["7 active leads","7 qualified leads"],["$14,200 pipeline","$392,500 pipeline"],
  ["Leaking roof","Kitchen remodel"],["2,400","68,000"],
  ["Storm repair","Detached ADU"],["4,500","195,000"],
  ["Chimney leak","Primary bath"],["850","34,500"],
  ["New gutters","Hall bath tile"],["3,200","22,000"],
  ["Skylight","Kitchen island"],["2,100","48,000"]]);
 const phoneShot=swap(shots.follow.replace("shot--night","shot--night rm-phone"),[
  ["9:48","3:14"],["9:47 PM","3:12 PM"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-out">Sorry we missed your call on a framing walk. Are you planning a kitchen, bath or ADU project, and what city is the home in?</p>'],
  ['<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.</p></div><p class="i-sent">Delivered</p>','<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-in">Full kitchen gut in San Ramon, aiming for $65k to $85k this fall.</p></div><p class="i-sent">Delivered</p><p class="bub-out">Great fit. Can we do a 20-minute scope call Thursday at 10:00 AM?</p>'],
  ["8 works. Thank you!","Thursday at 10 works. Thanks."],["Booked for 8:00 AM","Booked: Thu 10:00 AM"]]);

 return head("Remodeling SEO for Kitchen, Bath & ADU Contractors | MarcoSEO","Remodeling SEO that helps kitchen, bath and ADU contractors rank locally, filter out low-budget inquiries, and protect margins.","Remodeling SEO for contractors who want qualified builds",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("remodeling")+`
<main id="main" class="remodel">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Remodeling SEO for contractors who want qualified builds.</h1>
        <p>MarcoSEO helps kitchen, bath and ADU remodeling contractors show up on Google Maps, local search and ChatGPT for serious homeowners, then pre-qualifies inquiries while your crew is on site.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="rm-from">Plans from $${low} a month. <a href="#rm-cost">Check your remodel margin math</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="rm-filter ruled" aria-labelledby="rm-filter-h">
    <div class="wrap">
      <h2 id="rm-filter-h" class="rise"><span>Interactive project scope and budget filter mockup</span></h2>
      <p class="lead">Ranking on page one brings every kind of shopper. Try this example intake filter to see how your site screens out unrealistic budgets before you waste a two-hour site visit.</p>
      <div class="rm-filter__in">
        <div class="rm-mock">
          <div class="rm-mock__top"><b>Example contractor quote filter</b><span>Made-up demo</span></div>
          <div class="rm-group">
            <p class="rm-lbl">1. Project type</p>
            <div class="rm-pills">
              <button type="button" data-rm-proj="kitchen" aria-pressed="true">Kitchen remodel</button>
              <button type="button" data-rm-proj="bath" aria-pressed="false">Primary bath</button>
              <button type="button" data-rm-proj="adu" aria-pressed="false">Detached or garage ADU</button>
            </div>
          </div>
          <div class="rm-group">
            <p class="rm-lbl">2. Homeowner budget range</p>
            <div class="rm-pills">
              <button type="button" data-rm-bud="15000" aria-pressed="false">Under $20k</button>
              <button type="button" data-rm-bud="35000" aria-pressed="false">$25k to $45k</button>
              <button type="button" data-rm-bud="65000" aria-pressed="true">$55k to $95k</button>
              <button type="button" data-rm-bud="175000" aria-pressed="false">$150k+</button>
            </div>
          </div>
          <div class="rm-group">
            <p class="rm-lbl">3. Wall or plumbing changes</p>
            <div class="rm-pills">
              <button type="button" data-rm-str="cosmetic" aria-pressed="true">Same layout</button>
              <button type="button" data-rm-str="structural" aria-pressed="false">Moving walls or plumbing</button>
            </div>
          </div>
        </div>
        <aside class="rm-verdict" aria-live="polite">
          <span class="rm-badge" id="rm-vbadge">Qualified inquiry</span>
          <h3 id="rm-vtitle">Qualified for a scheduled 20-minute scope call</h3>
          <p id="rm-vbody">This inquiry matches your kitchen minimum. Your form collects rough layout dimensions, target start quarter and whether plans exist, then books a short call before any drive time.</p>
          <ul class="ticks" id="rm-vlist"></ul>
          <p class="rm-verdict__foot" id="rm-vfoot">Result for Kitchen remodel (same layout scope): Passes to your calendar with scope notes attached. Made-up example filter.</p>
        </aside>
      </div>
    </div>
  </section>

  <section class="rm-what ruled" aria-labelledby="rm-what-h">
    <div class="wrap">
      <h2 id="rm-what-h" class="rise"><span>What is remodeling SEO?</span></h2>
      <p class="rm-big">Remodeling SEO (search engine optimization) puts your licensed contracting company in front of local homeowners researching kitchens, bathrooms and ADUs. AEO (answer engine optimization) helps AI tools like ChatGPT recommend you when someone asks who handles permitted builds nearby.</p>
      <div class="rm-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want qualified design-build consultations instead of shared bidding wars","You have real photos of finished work and rough-in progress","Your backlog allows planning several months ahead for larger builds"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="rm-wait">
            <li>You want small handyman patch jobs to fill gaps next week. Use local ads or referrals instead</li>
            <li>You will not share starting price ranges or real project photos on your site</li>
            <li>Your Google profile has fewer than 10 reviews. Ask past homeowners first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="rm-calls ruled" aria-labelledby="rm-calls-h">
    <div class="wrap">
      <h2 id="rm-calls-h" class="rise"><span>Four searches, four different pages</span></h2>
      <p class="lead">One "Home Remodeling" page cannot answer an ADU homeowner and a primary bath buyer well. Give each build type its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="rm-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rm-months ruled" aria-labelledby="rm-months-h">
    <div class="wrap">
      <h2 id="rm-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague retainers. Here is the exact order we work through once you start.</p>
      <div class="rm-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="rm-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="rm-proof ruled" aria-labelledby="rm-proof-h">
    <div class="wrap">
      <h2 id="rm-proof-h" class="rise"><span>Built to track bigger pipelines and qualify calls</span></h2>
      <p class="lead">See every kitchen, bath and ADU lead in one place, while missed calls get an immediate text asking scope and city.</p>
      <div class="rm-screens">
        <figure><div aria-hidden="true">${dashShot}</div><figcaption><h3>Live remodeling pipeline</h3><p>See which search channel brought each kitchen, bath or ADU inquiry in one dashboard.</p></figcaption></figure>
        <figure><div aria-hidden="true">${phoneShot}</div><figcaption><h3>Instant missed-call text-back</h3><p>When a homeowner calls during an inspection walk, a reply checks scope and city before booking.</p></figcaption></figure>
      </div>
      <p class="rm-src">Oakridge Design and Remodel and every name and dollar value shown on these screens are made-up examples.</p>
    </div>
  </section>

  <section class="rm-first ruled" aria-labelledby="rm-first-h">
    <div class="wrap rm-split">
      <div><h2 id="rm-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rm-cost ruled" id="rm-cost" aria-labelledby="rm-cost-h">
    <div class="wrap">
      <h2 id="rm-cost-h" class="rise"><span>Remodel margin calculator</span></h2>
      <p class="lead">Our remodeling SEO plans run from $${low} to $${high} a month, plus setup. Judge marketing against net profit after subs, materials and project overhead, never contract revenue.</p>
      <div class="rm-cost__in">
        <form id="rm-sum" class="rm-sum" novalidate>
          <h3>Check your real build margin</h3>
          <label for="rm-p">Plan</label>
          <select id="rm-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="rm-pair">
            <div><label for="rm-c">Average build contract</label><span class="rm-in"><i>$</i><input id="rm-c" name="contract" type="number" inputmode="numeric" min="1" value="65000"></span></div>
            <div><label for="rm-r">Qualified calls signed</label><span class="rm-in"><input id="rm-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="30"><i>%</i></span></div>
          </div>
          <div class="rm-pair">
            <div><label for="rm-g">Gross margin after subs &amp; materials</label><span class="rm-in"><input id="rm-g" name="gross" type="number" inputmode="numeric" min="1" max="90" value="28"><i>%</i></span></div>
            <div><label for="rm-o">Overhead &amp; supervision share</label><span class="rm-in"><input id="rm-o" name="over" type="number" inputmode="numeric" min="0" max="50" value="8"><i>%</i></span></div>
          </div>
          <div class="rm-out" id="rm-out" aria-live="polite"></div>
          <p class="rm-src">$65,000 contract, 28% gross margin, 8% overhead and 30% close rate are made-up examples. Replace them with your own job-cost numbers. Today's plan price and setup are shown. Ad spend is extra.</p>
        </form>
        <aside class="rm-price" aria-labelledby="rm-price-h">
          <h3 id="rm-price-h">Starter plan</h3>
          <p class="rm-price__n"><b>$${low}</b> a month</p>
          <p class="rm-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="rm-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="rm-ask ruled" aria-labelledby="rm-ask-h">
    <div class="wrap">
      <h2 id="rm-ask-h" class="rise"><span>Ask every remodeling SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from remodeling contractors</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("remodeling").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
