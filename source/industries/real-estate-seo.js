// The words and layout of real-estate-seo.html. build.js passes in the shared parts of the site.
// Main searches: "real estate seo", "seo for realtors", "property management seo", "local seo for real estate agents".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const IDX_CMP=[
 ["Content on the page","Thousands of duplicate MLS listing pages copied across every agent site in town","Original neighborhood notes: lot sizes, HOA rules, commute corridors and local home styles"],
 ["Who it reaches","Casual browsers who already use Zillow or Redfin for map alerts","Homeowners thinking about selling, relocating buyers and rental owners checking local management"],
 ["How Google and AI treat it","Skipped or folded together because the exact MLS text lives on 40 other domains","Quoted and ranked because your local guide holds original, verifiable area answers"],
 ["How a visitor turns into a lead","Forced sign-up popups that people close in two seconds","Direct call, home-valuation consult or rental analysis request answered by text"]
];

const MONTHS=[
 ["Month 1","Google profile, categories and instant lead text-back","We clean up your Google Business Profile (Real estate agency or Property management company), verify office or service rules, turn on 24/7 missed-call text-back, and rewrite your five main seller, buyer or landlord pages."],
 ["Month 2","Neighborhood guides and owner management pages","We publish original neighborhood and subdivision guides plus dedicated pages for seller representation, investment rental management and HOA leasing without relying on thin IDX feeds."],
 ["Month 3","Lead-source tracking, closing reviews and search fixes","We track which pages bring signed listing agreements or management doors, automate closing-day Google review links, and tighten pages near page one."]];

const FIRST=[
 ["Search the two sides separately",`Use our <a href="index.html#free-check">free check</a> for seller agent and property management in your town. Check whether national portals fill page one while local Maps packs still show independent firms.`],
 ["Cite official buyer-readiness resources",`Do not pad buyer pages with thin copied mortgage blurbs. Link directly to ${out("https://www.hud.gov/helping-americans/buying-a-home","HUD homebuying guidance")} for FHA programs, housing counseling and step-by-step readiness.`],
 ["Stop relying on generic IDX pages to rank","Your MLS feed helps visitors browse listings once they arrive, but search engines rarely rank duplicated listing grids over Zillow. Build original neighborhood and selling-process pages around it."],
 ["Keep Fair Housing language factual","Describe homes, commute routes, property features, zoning and architecture neutrally without steering or demographic claims."],
 ["Ask for reviews at closing or lease-up","Send your direct Google review link the day keys change hands or a new tenant moves in cleanly. Never pay for reviews or trade closing gifts for ratings."],
 ["Text back incoming property inquiries right away","Showings, listing appointments and inspections keep you away from your phone. An automatic reply asking whether they are buying, selling or looking for property management saves the lead."]];

const PAGE_JS=()=>{
 const idxBtns=[...document.querySelectorAll(".re-idxtabs button")],idxPanels=[...document.querySelectorAll(".re-idxpanel")];
 if(idxBtns.length&&idxPanels.length){
  idxBtns.forEach(b=>b.addEventListener("click",()=>{
   const k=b.dataset.view;
   idxBtns.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   idxPanels.forEach(p=>{p.hidden=p.dataset.view!==k});
  }));
 }
 const modeBtns=[...document.querySelectorAll(".re-modes button")],salesGrp=document.getElementById("re-sales-grp"),pmGrp=document.getElementById("re-pm-grp");
 const f=document.getElementById("re-sum"),say=document.getElementById("re-out");
 if(!f||!say)return;
 let mode="sales";
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset;
  const cost=+p.month+p.setup/12;
  if(mode==="sales"){
   const comm=+f.comm.value,rate=+f.srate.value;
   if(!(comm>0)||!(rate>0&&rate<=100)){
    say.innerHTML="<p>Enter a positive net commission per closing and a close rate from 1 to 100.</p>";
    return;
   }
   const annualCost=cost*12,closingsYr=Math.ceil(annualCost/comm),leadsYr=Math.ceil(closingsYr/(rate/100)),leadsMo=Math.max(1,Math.ceil(leadsYr/12));
   say.innerHTML="<p><b>"+closingsYr.toLocaleString("en-US")+(closingsYr==1?" extra closing":" extra closings")+" a year</b> to cover the entire annual plan.</p><p>At your consult close rate, that is about "+leadsMo.toLocaleString("en-US")+(leadsMo==1?" qualified buyer or seller lead":" qualified buyer or seller leads")+" a month.</p>";
  }else{
   const door=+f.door.value,mos=+f.months.value,rate=+f.prate.value;
   if(!(door>0)||!(mos>0)||!(rate>0&&rate<=100)){
    say.innerHTML="<p>Enter positive monthly fee per door, average stay in months and close rate from 1 to 100.</p>";
    return;
   }
   const doorsNow=Math.ceil(cost/door),ltv=door*mos,doorsLtv=Math.ceil((cost*12)/ltv),consults=Math.ceil(doorsNow/(rate/100));
   say.innerHTML="<p><b>"+doorsNow.toLocaleString("en-US")+" newly managed "+(doorsNow==1?"door":"doors")+"</b> covers the monthly fee right away (or "+doorsLtv.toLocaleString("en-US")+" doors over a "+mos+"-month average stay).</p><p>That takes about "+consults.toLocaleString("en-US")+" owner consultations at your sign rate, at $"+Math.round(ltv).toLocaleString("en-US")+" management value per door.</p>";
  }
 };
 modeBtns.forEach(b=>b.addEventListener("click",()=>{
  mode=b.dataset.mode;
  modeBtns.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
  if(salesGrp&&pmGrp){salesGrp.hidden=mode!=="sales";pmGrp.hidden=mode!=="pm"}
  sum();
 }));
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("real-estate-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does real estate SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five core pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Why do generic IDX home-search pages rarely rank on Google?",`Every brokerage in town pulls the same MLS listing descriptions and photos. Google already has Zillow, Redfin and Realtor.com for raw map search, so an independent team wins with original neighborhood guides, seller cost breakdowns and property management pages.`],
  ["Can SEO help property managers find rental owners, not tenants?",`Yes. Most property managers already fill vacancies quickly. By writing pages aimed at accidental landlords, out-of-state owners and management fee comparisons, search brings owner doors rather than renter calls.`],
  ["How long does real estate SEO take?",`Plan on months, not days. Google Business Profile updates and Maps reviews can move sooner, while competitive neighborhood guides and seller pages take several months to build authority.`],
  ["Do sales teams and property management divisions need separate pages?",`Yes. A homeowner interviewing listing agents asks about staging, pricing and closing timelines. A landlord comparing management firms asks about tenant screening, maintenance markups and eviction handling.`],
  ["Can you guarantee page-one rankings over Zillow?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your bill, not about controlling Google.`]];

 const url="https://marcoseo.com/real-estate-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Real Estate SEO",serviceType:"Search engine optimization and lead follow-up for real estate agents, teams and property managers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which real estate teams or property managers have you done this for?","None yet. You would be our first real estate or property management client. Oakridge Realty &amp; Management and every screen on this page are made-up examples. On our call, we check your live Maps spots and show what to fix first."],
  ["Will you guarantee top rankings on Google?",`No. Nobody controls Google rankings, and Google warns against #1 promises. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another brokerage in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out competing agents or managers nearby, so check before choosing a tier."],
  ["What stays mine if we stop?",`Your website, your domain, your neighborhood guides and primary ownership of your Google Business Profile remain yours.`]];

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("real-estate-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M9 17l7-6 7 6v6H9z" fill="none" stroke="#FF9254" stroke-width="2.2" stroke-linejoin="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M10 21V11h12v10z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","property management near me"],["roofer+near+me","property+management+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Neighborhood Homes &amp; Management | Oakridge Realty &amp; Management"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Local listing specialists and full-service residential <b>property management near</b> you. Clear fees and neighborhood guides."],
  ["Oakridge Roofing Co.","Oakridge Realty &amp; Management"],["oakridgeroofing.com","oakridgerealtygroup.com"],["Roofing contractor","Real estate agency"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Sold our home in three weeks and explained every inspection item clearly."],
  ["How do I know if my roof needs a repair?","How much does residential property management cost?"],["Can a roof leak be fixed in the rain?","What makes a neighborhood guide rank over Zillow?"],["Who do I call for a leaking roof?","How do I choose a local listing agent?"],["How long does a roof repair take?","Should I sell or rent out my house?"],
  ["Summit Ridge Roofing","Summit Ridge Homes"],["summitridgeroofing.com/emergency","summitridgehomes.com/sellers"],
  ["Emergency Roof Leak Repair &amp; Tarping","Oakridge Seller Guide &amp; Valuations"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Neighborhood market trends, net-proceeds math and listing prep checklists for local sellers."],
  ["Free Leak Estimate","Seller Guide"],["Storm Repair","Rental Analysis"]]);

 const followScreen=swap(shots.follow.replace("shot--night","re-phone"),[
  ["9:48","4:15"],["9:47 PM","4:12 PM"],[">NM<",">CR<"],["Nathan Miller","Casey Rivera"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-in">Hi, we are moving out of state and need someone to manage our 3-bed rental in Oakridge.</p>'],
  ["Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.","Sorry we missed your call during a showing. We handle full-service leasing and maintenance. Want tomorrow at 11:00 AM for a rental estimate?"],
  ["8 works. Thank you!","11 works, thank you."],["Booked for 8:00 AM","Booked: Tomorrow 11:00 AM"]]);

 return head("Real Estate & Property Management SEO | MarcoSEO","Real estate SEO for agents, teams and property managers. See why neighborhood guides beat generic IDX feeds and run commission or managed-door math.","Real estate SEO without portal fees",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("realestate")+`
<main id="main" class="realestate">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Real estate SEO that earns seller and owner leads without portal fees.</h1>
        <p>MarcoSEO helps independent real estate agents, teams and property managers rank for local neighborhood guides, home-selling searches and rental management on Google and ChatGPT, then replies to every inquiry in seconds.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="re-from">Plans from $${low} a month. <a href="#re-cost">Calculate commission and door math</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="re-what ruled" aria-labelledby="re-what-h">
    <div class="wrap">
      <h2 id="re-what-h" class="rise"><span>What is real estate SEO?</span></h2>
      <p class="re-big">Real estate SEO builds owned local pages, Google Business Profile authority and client reviews so sellers, relocating buyers and rental owners call your team directly instead of paying recurring referral splits to national portals.</p>
      <div class="re-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want direct seller listings or rental owner doors without 35% portal referral fees","You know local neighborhoods well enough to write real area guides","You can build steady organic pages over months alongside your sphere"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="re-wait">
            <li>Showings keep calls going to voicemail with zero follow-up. Fix response speed first</li>
            <li>You need buyer closings next month from zero pipeline. Ads move faster than SEO</li>
            <li>Your entire website is only an off-the-shelf brokerage template with an IDX widget</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="re-idx ruled" aria-labelledby="re-idx-h">
    <div class="wrap">
      <h2 id="re-idx-h" class="rise"><span>Neighborhood guide vs the generic IDX trap</span></h2>
      <p class="lead">Installing an MLS feed does not give you SEO. Toggle between the two approaches to see why template IDX sites stall while local guides win.</p>
      <div class="re-idxtabs" role="group" aria-label="Compare IDX vs Neighborhood Guide">
        <button type="button" data-view="guide" aria-pressed="true">What ranks: Neighborhood guide</button>
        <button type="button" data-view="trap" aria-pressed="false">Why it stalls: Generic IDX trap</button>
      </div>
      <div class="re-idxpanel" data-view="guide">
        <div class="re-idxpreview re-idxpreview--good">
          <span>Example local page</span>
          <h3>Living in Oakridge Park: Home Styles, Commutes &amp; Selling Timeline</h3>
          <p>Covers 1990s brick colonials vs newer townhomes, property tax cycles, HOA guidelines and recent turnover pace, plus a direct seller consultation button and local office reviews.</p>
        </div>
      </div>
      <div class="re-idxpanel" data-view="trap" hidden>
        <div class="re-idxpreview">
          <span>Generic IDX feed</span>
          <h3>Homes for Sale in Oakridge (142 Results from MLS)</h3>
          <p>Identical automated map grid, boilerplate property remarks syndicated across hundreds of competing brokerage sites, and a forced pop-up demanding an email before showing square footage.</p>
        </div>
      </div>
      <div class="re-table" role="table" aria-label="Neighborhood guides vs generic IDX">
        <div class="re-row re-row--h" role="row"><span role="columnheader">Area</span><span role="columnheader">Generic IDX trap</span><span role="columnheader">Local neighborhood guide</span></div>
        ${IDX_CMP.map(([a,b,c])=>`<div class="re-row" role="row"><h3 role="rowheader">${a}</h3><p role="cell"><em aria-hidden="true">Generic IDX trap</em>${b}</p><p role="cell"><em aria-hidden="true">Local guide</em>${c}</p></div>`).join("\n        ")}
      </div>
      <p class="re-src">Oakridge Park is a made-up example. On buyer guides, link to primary resources such as ${out("https://www.hud.gov/helping-americans/buying-a-home","HUD homebuying guidance")} rather than copying thin lender blurbs.</p>
    </div>
  </section>

  <section class="re-months ruled" aria-labelledby="re-months-h">
    <div class="wrap">
      <h2 id="re-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague promises. Here is what we put in place across your first 90 days.</p>
      <div class="re-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="re-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="re-proof ruled" aria-labelledby="re-proof-h">
    <div class="wrap">
      <h2 id="re-proof-h" class="rise"><span>Never lose a listing or owner call during a showing</span></h2>
      <p class="lead">When a relocating seller or rental owner calls while you are walking a property, an instant reply books the review before they call another firm.</p>
      <div class="re-proof__in">
        <div class="re-stage" aria-hidden="true">${followScreen}</div>
        <div>
          <h3>Built for both sales teams and property managers</h3>
          <p class="lead">Starter sends a missed-call text back so you reply after the showing. Growth adds a 24/7 AI receptionist that separates tenant maintenance calls from new owner management leads and seller appointments.</p>
          <p class="re-src">Oakridge Realty &amp; Management and Casey Rivera are made-up examples showing how our system works.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="re-first ruled" aria-labelledby="re-first-h">
    <div class="wrap re-split">
      <div><h2 id="re-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="re-cost ruled" id="re-cost" aria-labelledby="re-cost-h">
    <div class="wrap">
      <h2 id="re-cost-h" class="rise"><span>Commission and managed-door break-even math</span></h2>
      <p class="lead">Plans run from $${low} to $${high} a month, plus setup. Switch between residential closings and property management doors to see what pays for it.</p>
      <div class="re-cost__in">
        <form id="re-sum" class="re-sum" novalidate>
          <h3>Run the math for your side of the business</h3>
          <div class="re-modes" role="group" aria-label="Business model">
            <button type="button" data-mode="sales" aria-pressed="true">Residential sales (GCI)</button>
            <button type="button" data-mode="pm" aria-pressed="false">Property management (Doors)</button>
          </div>
          <label for="re-p">Plan</label>
          <select id="re-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div id="re-sales-grp" class="re-pair">
            <div><label for="re-cm">Net commission per closing</label><span class="re-in"><i>$</i><input id="re-cm" name="comm" type="number" inputmode="numeric" min="1" value="9500"></span></div>
            <div><label for="re-sr">Consult-to-closing rate</label><span class="re-in"><input id="re-sr" name="srate" type="number" inputmode="numeric" min="1" max="100" value="15"><i>%</i></span></div>
          </div>
          <div id="re-pm-grp" class="re-pair" hidden>
            <div><label for="re-dr">Monthly fee per door</label><span class="re-in"><i>$</i><input id="re-dr" name="door" type="number" inputmode="numeric" min="1" value="160"></span></div>
            <div><label for="re-ms">Avg months a door stays</label><span class="re-in"><input id="re-ms" name="months" type="number" inputmode="numeric" min="1" value="36"><i>mos</i></span></div>
            <div><label for="re-pr">Owner consult close rate</label><span class="re-in"><input id="re-pr" name="prate" type="number" inputmode="numeric" min="1" max="100" value="30"><i>%</i></span></div>
          </div>
          <div class="re-out" id="re-out" aria-live="polite"></div>
          <p class="re-src">$9,500 net commission, 15% lead-to-close, $160 monthly fee per door, 36-month stay and 30% close rate are made-up examples. Replace them with your real numbers. Today's price spreads setup over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="re-price" aria-labelledby="re-price-h">
          <h3 id="re-price-h">Starter plan</h3>
          <p class="re-price__n"><b>$${low}</b> a month</p>
          <p class="re-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="re-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="re-ask ruled" aria-labelledby="re-ask-h">
    <div class="wrap">
      <h2 id="re-ask-h" class="rise"><span>Ask every real estate SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from brokers and property managers</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("realestate").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
