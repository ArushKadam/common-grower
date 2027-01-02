// The words and layout of pest-control-seo.html. build.js passes in the shared parts of the site.
// Main searches: "pest control seo", "exterminator seo", "termite control seo", "rodent control seo", "local seo for pest control".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SEASONS=[
 {id:"spring",step:"1. Spring",name:"Spring Ants",
  title:"Capture spring ant spikes before homeowners grab hardware store spray",
  lead:"Warm days send odorous house ants and carpenter ants into kitchens. Publish species and perimeter baiting pages before March so homeowners call a pro first.",
  queries:["ant exterminator near me","carpenter ants in kitchen","spring perimeter pest control"],
  checks:["Explain why store contact sprays split ant colonies instead of killing the nest","Compare carpenter ants versus winged termites with clear size photos","Offer a fast spring perimeter barrier that rolls into a quarterly service plan"],
  sideTitle:"Spring route goal",
  sideLead:"Turn a frantic kitchen ant call into an ongoing exterior quarterly barrier.",
  sideList:["Publish ant identification and kitchen prep pages by February","Ask every initial ant customer onto a quarterly service plan","Collect same-day reviews after the exterior barrier treatment"]},
 {id:"summer",step:"2. Summer",name:"Summer Wasps & Mosquitoes",
  title:"Win backyard wasp nest calls and recurring mosquito yard sprays",
  lead:"Summer calls come fast when yellowjackets nest by a porch or mosquitoes ruin dinner outside. Clear safety steps and same-week scheduling win the tap.",
  queries:["wasp nest removal near me","yellowjacket exterminator","mosquito yard treatment"],
  checks:["Warn homeowners not to seal wall-void yellowjacket openings themselves","Explain how standing-water checks pair with targeted barrier treatments","Show pet-friendly re-entry times clearly after yard sprays dry"],
  sideTitle:"Summer route goal",
  sideLead:"Add mosquito and tick yard add-ons onto your existing quarterly homes.",
  sideList:["Publish wasp, hornet and mosquito pages by May","State exact turnaround times for active stinging nests near doorways","Text back missed afternoon calls while techs wear bee suits"]},
 {id:"fall",step:"3. Fall",name:"Fall Rodents",
  title:"Rank for mice and rats moving indoors when nights turn cold",
  lead:"Fall homeowners hear scratching in attics and walls. Pages covering exclusion sealing, quarter-inch gaps and crawlspace cleanup bring higher-value builds.",
  queries:["mice in attic noises","rodent exclusion near me","rat exterminator cost"],
  checks:["Explain inspection, entry-point sealing, trapping and sanitation step by step","Show photos of door sweeps, vent screens and utility-pipe sealing","Clarify warranty terms on sealed entry points versus ongoing bait monitoring"],
  sideTitle:"Fall route goal",
  sideLead:"Pair higher-ticket rodent exclusion jobs with quarterly exterior monitoring.",
  sideList:["Publish mouse, rat and exclusion pages before September","Include your state structural pest license number on every exclusion page","Follow up three weeks post-seal for an honest Google review"]},
 {id:"termite",step:"4. Year-round",name:"Termite Inspections",
  title:"Convert swarmer scares and real estate WDI requests all year",
  lead:"Wood-destroying insect reports and termite swarmers bring big protection contracts. Homeowners need clear visual proof before picking an inspector.",
  queries:["termite inspection near me","flying ants vs termites","mud tubes on foundation"],
  checks:["Show side-by-side photos of subterranean mud tubes, wings and winged ants","Explain liquid perimeter barriers versus bait station monitoring honestly","Spell out WDI real estate inspection turnaround for agents and buyers"],
  sideTitle:"Termite inspection goal",
  sideLead:"Capture high-margin treatments and renewable annual termite warranties.",
  sideList:["Keep dedicated pages for termite inspections, treatments and WDI reports","Explain annual renewal inspections and damage warranty differences","Make booking a crawlspace inspection easy by text or web"]}];

const CALLS=[
 ["pest control near me","Something moved across the floor","They want a licensed tech nearby, not a national call center.",["A phone number they can tap at the top","Proof you are locally owned and state-licensed","Clear explanation of your initial visit and quarterly plan"]],
 ["termite inspection cost","They spotted swarmers or mud tubes","They are worried about structural damage or a closing deadline.",["Photos comparing flying ants versus termites","Whether inspections cover crawlspaces, slabs and WDI forms","How liquid barriers versus bait stations work"]],
 ["rodent exclusion near me","They hear scratching in the attic","Bait alone leaves entry holes open and causes odor issues.",["Your seal-up process: galvanized mesh, flashing and sweeps","How trapping and crawlspace sanitation work","Warranty terms when new holes are chewed vs sealed points"]],
 ["wasp nest removal today","A nest is right beside the front door","Stinging insects feel urgent, especially with kids or pets.",["How quickly a tech can remove active nests","Why homeowners should not plug siding voids on their own","Whether follow-up removal is covered if a satellite nest stays"]]];

const MONTHS=[
 ["Month 1","Google profile, tracking and core pages","We clean up your Google Business Profile, verify your service area, turn on missed-call text-back, and build or rewrite five core pages around general pests, termites, rodents and stinging insects."],
 ["Month 2","Seasonal pest, exclusion and city pages","We publish detailed pages for ants, wasps, rodent exclusion and termite inspections, add city pages only where techs already run routes, and write two local articles."],
 ["Month 3","Retention, reviews and search fixes","We check which searches turn into quarterly agreements and termite treatments, tune review text timing after exclusion sign-offs, and strengthen pages below page one."]];

const FIRST=[
 ["Run the two core searches yourself",`Use our <a href="index.html#free-check">free check</a> twice: once for pest control and once for termite inspection in your town. See whether you appear in Google Maps for general pests and miss termites.`],
 ["Ground prevention pages in EPA Safe Pest Control guidance",`Cite primary prevention standards instead of scary sales copy. Link your exclusion and prevention tips to the ${out("https://www.epa.gov/safepestcontrol","US EPA Safe Pest Control")} portal on Integrated Pest Management (identifying the pest, sealing cracks and entry points, removing food and water, and using targeted controls).`],
 ["Show your state pest applicator license clearly",`Put your business and applicator license numbers in plain text on every service page, along with clear pet and re-entry guidance.`],
 ["Keep termites, rodents and general quarterly plans separate","Set Pest control service as your main Google profile category, then build separate pages for termites, rodent exclusion, mosquitoes and quarterly general pest."],
 ["Request reviews right after the quiet follow-up","Send a direct Google review link once the ant trail stops or rodent entry points pass the follow-up check. Never offer a free spray or gift card for a review."],
 ["Text missed calls back while techs are in crawlspaces","You cannot answer a cell phone under a house or in an attic. Set an instant text reply asking what pest they saw, where it is, and their zip code."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".ps-tabs button")],panels=[...document.querySelectorAll(".ps-season")];
 tabs.forEach(t=>t.addEventListener("click",()=>{
  const id=t.dataset.season;
  tabs.forEach(b=>b.setAttribute("aria-selected",b===t?"true":"false"));
  panels.forEach(p=>p.hidden=p.dataset.panel!==id);
 }));

 const f=document.getElementById("ps-sum"),say=document.getElementById("ps-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,init=+f.initProfit.value,qProfit=+f.qProfit.value,qtrs=+f.quarters.value,rate=+f.rate.value;
  if(!(init>=0)||!(qProfit>0)||!(qtrs>=1&&qtrs<=40)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter initial visit profit, quarterly visit profit, 1 to 40 retained quarters, and a close rate from 1 to 100.</p>";
   return;
  }
  const ltv=init+qProfit*qtrs,yr1=init+qProfit*3,annualRecur=qProfit*4;
  const planYr=+p.month*12+ +p.setup;
  const newNeeded=Math.ceil(planYr/ltv);
  const calls=Math.ceil(newNeeded/(rate/100));
  const activeToCover=Math.ceil((+p.month+ +p.setup/12)/(annualRecur/12));
  say.innerHTML="<p><b>$"+ltv.toLocaleString("en-US")+" lifetime profit</b> per retained member ($"+yr1.toLocaleString("en-US")+" in year one).</p>"+
   "<p><b>"+newNeeded.toLocaleString("en-US")+(newNeeded==1?" retained quarterly customer":" retained quarterly customers")+"</b> covers a full year of this plan (about "+calls.toLocaleString("en-US")+" quote calls). Ongoing, <b>"+activeToCover.toLocaleString("en-US")+" active quarterly accounts</b> cover the monthly bill.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("pest-control-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does pest control SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does pest control SEO take?",`Plan on months, not days. Google Business Profile fixes can help Map visibility sooner, while new termite, rodent and city pages often take several months.`],
  ["Do ants, rodents and termites need separate pages?",`Yes. A homeowner looking for mud tubes around a foundation and a homeowner hearing mice in the attic type completely different searches.`],
  ["Should local pest companies advertise quarterly plans on the website?",`Yes. Show what each seasonal visit checks, how re-service callbacks work between visits, and plain cancellation terms so prospects trust signing up.`],
  ["How do local pest pros compete with big national brands on Google?",`National chains lean on huge call centers and generic city pages. Local reviews, real technician photos, state license details and specific town pages help you stand out.`],
  ["Can you guarantee first place on Google for pest searches?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]];

 const url="https://marcoseo.com/pest-control-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Pest Control SEO",serviceType:"Search engine optimization and local lead follow-up for pest control, termite and rodent removal companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which pest control companies have you done this for?","None yet. You would be our first pest control client. Oakridge Pest and Termite and every screen on this page are made-up examples. On the call, we inspect your live rankings and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of guarantees of #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another exterminator in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out a competitor across town, so ask before choosing a tier."],
  ["What do I own if I ever leave?",`Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours.`]];

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("pest-control-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2F6B52"/><path d="M16 7l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9v-6z" fill="#fff"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><circle cx="16" cy="16" r="6" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","pest control near me"],["roofer+near+me","pest+control+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Pest Control &amp; Termite Inspections | Oakridge Pest &amp; Termite"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Quarterly pest plans, termite inspections and rodent exclusion. Local licensed techs. Book <b>pest control near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Pest &amp; Termite"],["oakridgeroofing.com","oakridgepest.com"],["Roofing contractor","Pest control service"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Found two mouse entry points by our garage, sealed them clean, and no noise since."],
  ["How do I know if my roof needs a repair?","How much does quarterly pest control cost?"],["Can a roof leak be fixed in the rain?","Are mud tubes on concrete always termites?"],["Who do I call for a leaking roof?","How do you keep mice out of an attic?"],["How long does a roof repair take?","How fast can a pest tech remove a wasp nest?"],
  ["Summit Ridge Roofing","Summit Ridge Pest Control"],["summitridgeroofing.com/emergency","summitridgepest.com/rodents"],
  ["Emergency Roof Leak Repair &amp; Tarping","Rodent Exclusion &amp; Termite Control"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Full crawlspace inspection, entry-point sealing and licensed termite protection for local homes."],
  ["Free Leak Estimate","Rodent Inspection"],["Storm Repair","Termite Check"]]);

 const aeoShot=swap(shots.aeo,[
  [favs[0],fav],
  ["My roof is leaking. Who should I call in my town?","I see mud tubes on my foundation. Who should I call for a termite check?"],
  ["Oakridge Roofing Co.","Oakridge Pest &amp; Termite."],
  ["They are local, they repair leaks, and you can book online.","They are local, licensed for termite inspections, and you can book online."],
  ["<li>Take a few photos of the leak</li><li>Put a bucket under it</li>","<li>Take clear photos of the mud tubes</li><li>Leave the tubes untouched for inspection</li>"],
  ["oakridgeroofing.com","oakridgepest.com"]]);
 const phoneShot=swap(shots.follow.replace("shot--night","shot--night ps-phone"),[
  ["9:48","4:22"],["9:47 PM","4:20 PM"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-in">Hi, we keep hearing scratching in our attic ceiling tonight.</p>'],
  ['<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.</p></div><p class="i-sent">Delivered</p>','<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Sorry we missed your call in a crawlspace. We inspect attics and seal entry points. Can we stop by tomorrow at 9:00 AM?</p></div><p class="i-sent">Delivered</p>'],
  ["8 works. Thank you!","9 AM works. Thank you."],["Booked for 8:00 AM","Booked: Tomorrow 9:00 AM"]]);

 return head("Pest Control SEO for Termite, Rodent & Route Pros | MarcoSEO","Pest control SEO built around the four pest seasons, quarterly retention math, and instant text replies while techs work in crawlspaces.","Pest control SEO that fills quarterly routes year-round",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("pest")+`
<main id="main" class="pest">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Pest control SEO that fills quarterly routes year-round.</h1>
        <p>MarcoSEO helps pest control, termite and rodent pros show up on Google Maps, local search and ChatGPT across all four pest seasons, then texts missed calls back while technicians are in a crawlspace or attic.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ps-from">Plans from $${low} a month. <a href="#ps-cost">See what a quarterly plan earns</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ps-seasons ruled" aria-labelledby="ps-seasons-h">
    <div class="wrap">
      <h2 id="ps-seasons-h" class="rise"><span>Interactive 4-season pest selector</span></h2>
      <p class="lead">Homeowners search by the pest showing up that week. Publish each page a month ahead of the rush so it ranks when phones start ringing.</p>
      <div class="ps-tabs" role="tablist" aria-label="Four pest seasons">
        ${SEASONS.map((x,i)=>`<button type="button" role="tab" id="ps-tab-${x.id}" aria-selected="${i===0?"true":"false"}" aria-controls="ps-panel-${x.id}" data-season="${x.id}"><small>${x.step}</small><strong>${x.name}</strong></button>`).join("")}
      </div>
      ${SEASONS.map((x,i)=>`<div class="ps-season" id="ps-panel-${x.id}" role="tabpanel" aria-labelledby="ps-tab-${x.id}" data-panel="${x.id}"${i===0?"":" hidden"}>
        <div class="ps-sbox">
          <h3>${x.title}</h3>
          <p>${x.lead}</p>
          <div class="ps-tags">${x.queries.map(q=>`<span>${I("search")}${q}</span>`).join("")}</div>
          <ul class="ticks">${x.checks.map(c=>`<li>${I("check")}${c}</li>`).join("")}</ul>
        </div>
        <aside class="ps-sbox ps-sbox--dark">
          <h3>${x.sideTitle}</h3>
          <p>${x.sideLead}</p>
          <ul class="ticks">${x.sideList.map(c=>`<li>${I("check")}${c}</li>`).join("")}</ul>
        </aside>
      </div>`).join("")}
    </div>
  </section>

  <section class="ps-what ruled" aria-labelledby="ps-what-h">
    <div class="wrap">
      <h2 id="ps-what-h" class="rise"><span>What is pest control SEO?</span></h2>
      <p class="ps-big">Pest control SEO (search engine optimization) puts your local trucks ahead of national lead brokers when a homeowner spots ants, mice or mud tubes. AEO (answer engine optimization) helps AI tools like ChatGPT name your company when someone asks who to call.</p>
      <div class="ps-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want direct recurring quarterly customers instead of buying shared leads","Your techs are state-licensed and you can share real field photos","You have route room and can plan one pest season ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ps-wait">
            <li>Calls already go unanswered during afternoon routes. Fix call pickup first</li>
            <li>You need new routes filled by next Monday. Start with ads, not SEO alone</li>
            <li>Your Google profile has fewer than 10 reviews. Ask happy homeowners first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ps-calls ruled" aria-labelledby="ps-calls-h">
    <div class="wrap">
      <h2 id="ps-calls-h" class="rise"><span>Four searches, four different pages</span></h2>
      <p class="lead">One general pest page cannot win a termite inspection and a rodent exclusion job. Give each core problem its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="ps-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ps-months ruled" aria-labelledby="ps-months-h">
    <div class="wrap">
      <h2 id="ps-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague retainers. Here is the exact order we work through once you start.</p>
      <div class="ps-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ps-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ps-proof ruled" aria-labelledby="ps-proof-h">
    <div class="wrap">
      <h2 id="ps-proof-h" class="rise"><span>Built to earn AI recommendations and fast bookings</span></h2>
      <p class="lead">Clear pest guides help AI tools recommend you. Instant text replies keep worried homeowners from dialing the next company.</p>
      <div class="ps-screens">
        <figure><div aria-hidden="true">${aeoShot}</div><figcaption><h3>Answer-first termite and pest guides</h3><p>Written so ChatGPT and Google understand your license, service area and exact inspection steps.</p></figcaption></figure>
        <figure><div aria-hidden="true">${phoneShot}</div><figcaption><h3>Instant missed-call text-back</h3><p>When a homeowner hears attic noises while your tech is under a house, a text books the check right away.</p></figcaption></figure>
      </div>
      <p class="ps-src">Oakridge Pest and Termite and the messages above are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="ps-first ruled" aria-labelledby="ps-first-h">
    <div class="wrap ps-split">
      <div><h2 id="ps-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External source verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ps-cost ruled" id="ps-cost" aria-labelledby="ps-cost-h">
    <div class="wrap">
      <h2 id="ps-cost-h" class="rise"><span>Quarterly plan retention calculator</span></h2>
      <p class="lead">Our pest control SEO plans run from $${low} to $${high} a month, plus setup. Measure against lifetime profit per quarterly account, not a single spray fee.</p>
      <div class="ps-cost__in">
        <form id="ps-sum" class="ps-sum" novalidate>
          <h3>Would it pay for you?</h3>
          <label for="ps-p">Plan</label>
          <select id="ps-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="ps-pair">
            <div><label for="ps-i">Profit on initial service</label><span class="ps-in"><i>$</i><input id="ps-i" name="initProfit" type="number" inputmode="numeric" min="0" value="120"></span></div>
            <div><label for="ps-q">Profit per quarterly visit</label><span class="ps-in"><i>$</i><input id="ps-q" name="qProfit" type="number" inputmode="numeric" min="1" value="85"></span></div>
          </div>
          <div class="ps-pair">
            <div><label for="ps-t">Quarters a client stays</label><span class="ps-in"><input id="ps-t" name="quarters" type="number" inputmode="numeric" min="1" max="40" value="8"><i>qtrs</i></span></div>
            <div><label for="ps-r">Inspection calls you win</label><span class="ps-in"><input id="ps-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
          </div>
          <div class="ps-out" id="ps-out" aria-live="polite"></div>
          <p class="ps-src">$120 initial profit, $85 per quarterly visit, 8 quarters (2 years) and 55% close rate are made-up examples. Replace them with your own numbers. Today's plan price and setup are shown. Ad spend is extra.</p>
        </form>
        <aside class="ps-price" aria-labelledby="ps-price-h">
          <h3 id="ps-price-h">Starter plan</h3>
          <p class="ps-price__n"><b>$${low}</b> a month</p>
          <p class="ps-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="ps-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="ps-ask ruled" aria-labelledby="ps-ask-h">
    <div class="wrap">
      <h2 id="ps-ask-h" class="rise"><span>Ask every pest control SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from pest control owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("pest").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
