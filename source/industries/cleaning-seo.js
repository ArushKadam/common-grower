// The words and layout of cleaning-seo.html. build.js passes in the shared parts of the site.
// Main searches: "cleaning company seo", "house cleaning seo", "janitorial seo", "carpet cleaning seo", "window cleaning seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["house cleaning service near me","Someone will have a key","They are choosing who walks through their home every other week.",["What gets done in the kitchen, baths and bedrooms","Who comes: same team, insured, background-checked, if that is true","What you do with keys, alarm codes and pets"]],
 ["commercial janitorial services","The last crew missed the restrooms","An office manager wants proof before a walk-through.",["Nights or after hours, and your certificate of insurance","A checklist for restrooms, break room, glass and floors","Who inspects the work and reorders supplies"]],
 ["carpet cleaning near me","A stain, a pet or a move-out date","They have a deadline.",["Your method and how long it stays wet","Whether pet treatment and stairs cost extra","Which stains may only lighten"]],
 ["window cleaning service near me","Spots on high glass","They do not want to climb.",["Inside, outside, screens and tracks","How you reach second floors and skylights","What hard-water spots cost compared with a plain wash"]]];

const MONTHS=[
 ["Month 1","What you clean, and where","Google and Yelp profiles, your service area, missed-call text-back and five services picked from homes, offices, carpet and windows."],
 ["Month 2","A checklist on each page","We work your real checklists into those five pages and start two articles a month."],
 ["Month 3","Did anyone stay?","We read the dashboard with you and ask which callers became repeat clients, then lean toward the pages that brought them."]];

const FIRST=[
 ["Type your checklist out","Room by room. Say what a first deep clean adds: baseboards, cabinet fronts, soap scum, inside the oven or fridge."],
 ["Say who gets in the door","Insurance, background checks and whether the team changes. Print only what is true."],
 ["Back up the word green",`Name the product. The ${out("https://www.epa.gov/saferchoice","EPA's Safer Choice program")} labels cleaners whose ingredients it has reviewed.`],
 ["Ask every client for a review",`Not only the happy ones, and with no discount attached. The ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC's guide on customer reviews")} is worth ten minutes.`],
 ["Look for yourself on Google","Run our <a href=\"index.html#free-check\">free check</a> for house cleaning, then for the other service you most want."],
 ["Text back from inside the house","You will not answer mid-vacuum. Ask for bedrooms, baths and a preferred day."]];

const PAGE_JS=()=>{
 const DATA={
  house:{title:"House Cleaning",sizes:[["2 bed / 2 bath","2.5 to 3.5 crew hrs","$145 to $185",["Kitchen counters, sink and appliance fronts","Full bath scrub, mirrors and fixtures","Vacuum and damp-mop all hard floors","Dust reachable sills, fans and baseboards"]],
   ["3 bed / 2.5 bath","3.5 to 4.5 crew hrs","$180 to $230",["Everything in 2-bed scope across main living areas","Extra half-bath fixtures and vanity polish","Entry glass, stair rails and hallway traffic lanes","Trash emptied and liners replaced"]],
   ["4+ bed / 3+ bath","4.5 to 6.5 crew hrs","$240 to $310",["Full kitchen, breakfast nook and pantry sweep","Three full baths detailed top to bottom","Master suite, guest rooms and bonus spaces","High-dusting cobwebs and entryway glass"]]],
   freq:[["First-time deep clean",1.45,"Adds hand-wiped baseboards, cabinet faces, heavy scale removal and extra detail time."],["Bi-weekly route",1,"Standard recurring upkeep once the home starts from a clean baseline."],["Weekly route",0.88,"Shorter maintenance visit with lower per-visit rate for weekly homes."]]},
  janitorial:{title:"Office & Janitorial",sizes:[["Under 2,500 sq ft","1.5 to 2.5 crew hrs","$450 to $650 / mo",["Restroom sanitizing and paper restock","Breakroom counters, sinks and microwave","Trash and recycling pull across desks","Lobby glass and hard-floor damp mop"]],
   ["2,500 to 6,000 sq ft","2.5 to 4 crew hrs","$800 to $1,250 / mo",["Multi-stall restrooms and touchpoint wipe","Conference tables, glass partitions and reception","Kitchenette sweep, mop and bin liners","Hallway vacuuming and spot carpet care"]],
   ["6,000+ sq ft","4 to 6.5 crew hrs","$1,400 to $2,200 / mo",["Full floor-by-floor restroom and breakroom service","High-traffic corridor scrubbing and mats","Supervisor inspection log and supply tracking","Evening alarm arming and lockup checklist"]]],
   freq:[["2 nights per week",1,"Fits small offices, clinics with low traffic and professional suites."],["3 nights per week",1.35,"Popular balance for busy offices and shared lobbies."],["5 nights per week",2.1,"Daily sanitizing for medical suites, schools and high-traffic lobbies."]]},
  carpet:{title:"Carpet Cleaning",sizes:[["3 rooms + hall","1 to 1.5 crew hrs","$155 to $210",["Pre-vacuum and traffic-lane pre-spray","Hot-water extraction and pH-balanced rinse","Corner guards and furniture leg tabs","Air-mover setup to speed drying"]],
   ["5 rooms + stairs","1.5 to 2.5 crew hrs","$235 to $310",["Five living or bedroom areas extracted","Hand-tooled stair treads and risers","Spot check on coffee, food and traffic wear","Post-walkthrough inspection with owner"]],
   ["Whole home","2.5 to 4 crew hrs","$340 to $460",["All carpeted bedrooms, halls, stairs and closets","High-traffic agitation on worn pathways","Deodorizing rinse for pet traffic areas","Clear dry-time guidance before lockup"]]],
   freq:[["Standard traffic",1,"Routine annual refresh with light spot care."],["Pet stain & odor",1.25,"Adds enzyme dwell time and subsurface extraction on marked spots."],["Move-out empty",0.9,"Faster setup with zero furniture moving across empty rooms."]]},
  window:{title:"Window Cleaning",sizes:[["Up to 15 panes","1.5 to 2 crew hrs","$175 to $235",["Exterior and interior glass squeegee wash","Screen brush-down and frame wipe","Sill and track vacuum and damp wipe","Shoe covers worn inside every room"]],
   ["16 to 30 panes","2.5 to 3.5 crew hrs","$265 to $360",["Two-story exterior pole or ladder reach","Screen wash, track detail and patio doors","Entry sidelights and transom glass","Final walk check in natural daylight"]],
   ["31+ panes","3.5 to 5.5 crew hrs","$380 to $520",["Full estate glass inside and out","French pane and skylight detail options","Hard-water spot check before quoting removal","Drop cloths under every indoor frame"]]],
   freq:[["Exterior only",0.72,"Covers outside glass, screen rinse and frames only."],["Inside and out",1,"Full interior and exterior glass with track wipe."],["First clean + screens",1.22,"Includes deep track scrubbing and full screen wash."]]}
 };
 const state={type:"house",size:1,freq:1};
 const typeBtns=[...document.querySelectorAll("[data-cl-type]")];
 const sizeWrap=document.getElementById("cl-sizes"),freqWrap=document.getElementById("cl-freqs");
 const outTitle=document.getElementById("cl-est-title"),outBadge=document.getElementById("cl-est-badge"),
  outPrice=document.getElementById("cl-est-price"),outTime=document.getElementById("cl-est-time"),
  outList=document.getElementById("cl-est-list"),outNote=document.getElementById("cl-est-note");
 if(sizeWrap&&freqWrap&&outTitle){
  const scale=(str,mult)=>str.replace(/\$([\d,]+)/g,(_,n)=>"$"+Math.round((+n.replace(/,/g,"")*mult)/5)*5);
  const renderControls=()=>{
   const d=DATA[state.type];
   typeBtns.forEach(b=>b.setAttribute("aria-pressed",b.dataset.clType===state.type?"true":"false"));
   sizeWrap.innerHTML=d.sizes.map((s,i)=>`<button type="button" data-idx="${i}" aria-pressed="${i===state.size}">${s[0]}</button>`).join("");
   freqWrap.innerHTML=d.freq.map((f,i)=>`<button type="button" data-idx="${i}" aria-pressed="${i===state.freq}">${f[0]}</button>`).join("");
   [...sizeWrap.children].forEach(b=>b.addEventListener("click",()=>{state.size=+b.dataset.idx;renderControls();renderCard()}));
   [...freqWrap.children].forEach(b=>b.addEventListener("click",()=>{state.freq=+b.dataset.idx;renderControls();renderCard()}));
  };
  const renderCard=()=>{
   const d=DATA[state.type],sz=d.sizes[state.size]||d.sizes[0],fq=d.freq[state.freq]||d.freq[0];
   outTitle.textContent=d.title+" ("+sz[0]+")";
   outBadge.textContent=fq[0];
   outPrice.textContent=scale(sz[2],fq[1]);
   outTime.textContent=sz[1];
   outList.innerHTML=sz[3].map(x=>`<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${x}</li>`).join("");
   outNote.textContent=fq[2]+" Every figure here is made up. Yours go in their place.";
  };
  typeBtns.forEach(b=>b.addEventListener("click",()=>{state.type=b.dataset.clType;state.size=1;state.freq=state.type==="house"?1:0;renderControls();renderCard()}));
  renderControls();renderCard();
 }

 const f=document.getElementById("cl-sum"),say=document.getElementById("cl-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,adds=+f.adds.value,profit=+f.profit.value,stay=+f.stay.value;
  if(!(adds>=1&&adds<=50)||!(profit>0)||!(stay>=1&&stay<=48)){
   say.innerHTML="<p>Enter 1 to 50 new bi-weekly homes per month, net profit per clean, and 1 to 48 retention months.</p>";
   return;
  }
  const visitsPerMo=26/12;
  let totalProfit=0,activeM12=0;
  for(let m=1;m<=12;m++){
   activeM12=Math.min(m,stay)*adds;
   totalProfit+=activeM12*visitsPerMo*profit;
  }
  const m12Run=Math.round(activeM12*visitsPerMo*profit);
  const totalRounded=Math.round(totalProfit);
  const neededHomes=Math.ceil((+p.month+ +p.setup/12)/(visitsPerMo*profit));
  say.innerHTML="<p><b>$"+m12Run.toLocaleString("en-US")+" a month</b> by month 12 ("+activeM12+" active bi-weekly homes compounding).</p>"+
   "<p><b>$"+totalRounded.toLocaleString("en-US")+" cumulative net profit</b> in year one. Only <b>"+neededHomes+(neededHomes==1?" active bi-weekly home":" active bi-weekly homes")+"</b> covers this plan ongoing.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("cleaning-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does cleaning company SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}, covering your profiles, five service pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Read every plan</a>.`],
  ["Which cleaning companies do you work with?","None yet. You would be our first. Oakridge Home Cleaning, Sam and the prices in the form are made up."],
  ["I clean from home. Can I still show on Maps?",`Yes. Hide your address on your Google Business Profile and list the towns you serve.`],
  ["Should my site show prices?",`A starting range, and what moves it, such as bedrooms, baths, pets and a first deep clean. It turns away some bargain hunters.`],
  ["Do houses and offices belong on one page?",`No. A family and a property manager are checking different things.`],
  ["How soon will the route fill?",`We cannot say. Plan on months. Profile fixes can show before new pages do.`],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you work with the company that cleans my neighbor's?","City exclusivity is on Dominate only."],
  ["What do I keep if I cancel?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/cleaning-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Cleaning Company SEO",serviceType:"Search engine optimization and local lead follow-up for house cleaning, commercial janitorial, carpet and window cleaning businesses",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("cleaning-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2F6B52"/><path d="M16 6l2.4 7.6L26 16l-7.6 2.4L16 26l-2.4-7.6L6 16l7.6-2.4z" fill="#fff"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><rect x="9" y="9" width="14" height="14" rx="3" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","house cleaning near me"],["roofer+near+me","house+cleaning+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","House &amp; Office Cleaning | Oakridge Home Cleaning"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Recurring home cleaning, move-outs and commercial janitorial. Insured local crew. Book a <b>house cleaning near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Home Cleaning"],["oakridgeroofing.com","oakridgecleaning.com"],["Roofing contractor","House cleaning service"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Same two-person team every other Thursday, and the kitchen shines every time."],
  ["How do I know if my roof needs a repair?","How much does bi-weekly house cleaning cost?"],["Can a roof leak be fixed in the rain?","What is included in a first-time deep clean?"],["Who do I call for a leaking roof?","Do I need to be home when cleaners arrive?"],["How long does a roof repair take?","Do cleaners bring their own supplies?"],
  ["Summit Ridge Roofing","Summit Ridge Janitorial"],["summitridgeroofing.com/emergency","summitridgeclean.com/commercial"],
  ["Emergency Roof Leak Repair &amp; Tarping","Commercial Janitorial &amp; Carpet Care"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Evening office cleaning, medical suites and low-moisture carpet care for local workplaces."],
  ["Free Leak Estimate","Scope Checklist"],["Storm Repair","Office Walk-Through"]]);

 const reviewShot=swap(shots.reviews,[
  ["Oakridge Roofing Co.","Oakridge Home Cleaning"],
  ["Hi Sam, thanks for having us today! Would you leave us a quick review? It helps neighbors find us.","Hi Sam, thanks for having our crew today. Would you leave us a quick review? It helps neighbors find us."],
  ["Happy to! The roof looks great.","Happy to. The kitchen and floors look spotless."],
  ["Thank you, Sam!","Thank you, Sam."]]);
 const phoneShot=swap(shots.follow.replace("shot--night","shot--night cl-phone"),[
  ["9:48","11:18"],["9:47 PM","11:16 AM"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-out">Sorry we missed your call while our team is inside a clean. Is this for home cleaning, janitorial, carpet or windows?</p>'],
  ['<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.</p></div><p class="i-sent">Delivered</p>','<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-in">3 bed 2.5 bath home, looking for bi-weekly starting next week.</p></div><p class="i-sent">Delivered</p><p class="bub-out">Great, we have Thursday at 9:00 AM open for your first deep clean and bi-weekly route slot.</p>'],
  ["8 works. Thank you!","Thursday at 9 works. Thanks."],["Booked for 8:00 AM","Booked: Thu 9:00 AM"]]);

 return head("Cleaning SEO for House, Janitorial, Carpet & Window Pros | MarcoSEO","Cleaning SEO for house, janitorial, carpet and window companies: say what a visit covers, earn trust and count what a repeat client is worth.","Cleaning SEO for homes, offices, carpets and windows",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("cleaning")+`
<main id="main" class="cleaning">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Cleaning SEO for homes, offices, carpets and windows.</h1>
        <p>MarcoSEO helps people nearby find your cleaning company on Google, and text back the calls you miss while you are working.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="cl-from">Plans from $${low} a month. <a href="#cl-cost">See what a repeat client is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="cl-scope ruled" aria-labelledby="cl-scope-h">
    <div class="wrap">
      <h2 id="cl-scope-h" class="rise"><span>Say what a visit covers before they ask</span></h2>
      <p class="lead">"Call for price" tells a family nothing. Try an example that shows what is included.</p>
      <div class="cl-est__in">
        <div class="cl-est__form">
          <div class="cl-est__group">
            <p class="cl-est__lbl">1. Service page</p>
            <div class="cl-pills">
              <button type="button" data-cl-type="house" aria-pressed="true">House Cleaning</button>
              <button type="button" data-cl-type="janitorial" aria-pressed="false">Office &amp; Janitorial</button>
              <button type="button" data-cl-type="carpet" aria-pressed="false">Carpet Cleaning</button>
              <button type="button" data-cl-type="window" aria-pressed="false">Window Cleaning</button>
            </div>
          </div>
          <div class="cl-est__group">
            <p class="cl-est__lbl">2. Home or building size</p>
            <div class="cl-pills" id="cl-sizes"></div>
          </div>
          <div class="cl-est__group">
            <p class="cl-est__lbl">3. Schedule or condition</p>
            <div class="cl-pills" id="cl-freqs"></div>
          </div>
        </div>
        <aside class="cl-est__card" aria-live="polite">
          <div class="cl-est__head"><h3 id="cl-est-title">House Cleaning (3 bed / 2.5 bath)</h3><span id="cl-est-badge">Bi-weekly route</span></div>
          <div class="cl-est__nums">
            <div><small>Example price range</small><b id="cl-est-price">$180 to $230</b></div>
            <div><small>Estimated crew time</small><b id="cl-est-time">3.5 to 4.5 crew hrs</b></div>
          </div>
          <h4>Included in this visit</h4>
          <ul class="ticks" id="cl-est-list"></ul>
          <p class="cl-est__note" id="cl-est-note">Standard recurring upkeep once the home starts from a clean baseline. Every figure here is made up. Yours go in their place.</p>
        </aside>
      </div>
    </div>
  </section>

  <section class="cl-calls ruled" aria-labelledby="cl-calls-h">
    <div class="wrap">
      <h2 id="cl-calls-h" class="rise"><span>Four kinds of client, four kinds of doubt</span></h2>
      <p class="lead">Answer each doubt on its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="cl-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="cl-proof ruled" aria-labelledby="cl-proof-h">
    <div class="wrap">
      <h2 id="cl-proof-h" class="rise"><span>Reviews open doors, and so does a quick reply</span></h2>
      <p class="lead">Review texts come with Growth. The missed-call text comes with every plan.</p>
      <div class="cl-screens">
        <figure><div aria-hidden="true">${reviewShot}</div><figcaption><h3>Same-day Google review texts</h3><p>Growth can send one after the visit, with a direct link to Google.</p></figcaption></figure>
        <figure><div aria-hidden="true">${phoneShot}</div><figcaption><h3>Instant missed-call text-back</h3><p>The crew keeps cleaning. The caller is asked for size and how often.</p></figcaption></figure>
      </div>
      <p class="cl-src">Oakridge Home Cleaning and Sam are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="cl-first ruled" aria-labelledby="cl-first-h">
    <div class="wrap cl-split">
      <div><h2 id="cl-first-h" class="rise"><span>Earn the key first. It costs nothing</span></h2><p class="lead">Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="cl-cost ruled" id="cl-cost" aria-labelledby="cl-cost-h">
    <div class="wrap">
      <h2 id="cl-cost-h" class="rise"><span>A client who stays pays many times</span></h2>
      <p class="lead">Each home you keep adds to next month. Set that against $${low} to $${high} a month, plus setup.</p>
      <div class="cl-cost__in">
        <form id="cl-sum" class="cl-sum" novalidate>
          <h3>See how bi-weekly accounts stack</h3>
          <label for="cl-p">Plan</label>
          <select id="cl-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="cl-pair">
            <div><label for="cl-a">New bi-weekly homes added / mo</label><span class="cl-in"><input id="cl-a" name="adds" type="number" inputmode="numeric" min="1" max="50" value="3"><i>homes</i></span></div>
            <div><label for="cl-g">Net profit per bi-weekly clean</label><span class="cl-in"><i>$</i><input id="cl-g" name="profit" type="number" inputmode="numeric" min="1" value="75"></span></div>
          </div>
          <label for="cl-s">Average months a route client stays</label>
          <span class="cl-in"><input id="cl-s" name="stay" type="number" inputmode="numeric" min="1" max="48" value="14"><i>months</i></span>
          <div class="cl-out" id="cl-out" aria-live="polite"></div>
          <p class="cl-src">3 new bi-weekly homes a month, $75 net profit per visit and 14 months retention are made-up examples. Replace them with your own numbers. Uses 26 bi-weekly visits per year and today's plan price with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="cl-price" aria-labelledby="cl-price-h">
          <h3 id="cl-price-h">Starter plan</h3>
          <p class="cl-price__n"><b>$${low}</b> a month</p>
          <p class="cl-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="cl-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="cl-months ruled" aria-labelledby="cl-months-h">
    <div class="wrap">
      <h2 id="cl-months-h" class="rise"><span>How we would start</span></h2>
      <p class="lead">With a free 30-minute call, then this.</p>
      <div class="cl-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="cl-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="cl-what ruled" aria-labelledby="cl-what-h">
    <div class="wrap">
      <h2 id="cl-what-h" class="rise"><span>Do you need this yet?</span></h2>
      <p class="cl-big">SEO (search engine optimization) is the work of showing up when families and office managers search Google for a cleaner. AEO (answer engine optimization) does that for ChatGPT and similar tools, and comes with Growth.</p>
      <div class="cl-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want repeat clients of your own, not bought leads","You are insured and your crews work from a checklist","Your schedule has open slots to fill over months"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="cl-wait">
            <li>Missed calls are never returned. Fix that first</li>
            <li>You want ten new cleans by Friday. Use ads</li>
            <li>Current clients have not been asked for reviews</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Cleaning owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("cleaning").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
