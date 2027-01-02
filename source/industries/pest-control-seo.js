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
 ["pest control near me","Something ran across the floor","They want a person from nearby.",["A number to tap","Your license, and that you are local","What the first visit does and what the quarterly plan adds"]],
 ["termite inspection cost","Swarmers on the windowsill","Or a house is in escrow. Either way there is money at stake.",["Flying ant against termite, in photos","Crawlspace, slab, and whether you write the WDI report (wood-destroying insects)","Liquid barrier against bait stations"]],
 ["rodent exclusion near me","Scratching in the ceiling","Bait has not stopped it, because the holes are still there.",["What you seal with, and where you look","How you trap and clean up","What your warranty covers if they chew a new hole"]],
 ["wasp nest removal today","A nest by the front door","With children or a dog, this cannot wait a week.",["How soon you can come","Why not to plug the hole yourself","Whether a return visit is included"]]];

const MONTHS=[
 ["Month 1","The next season first","Profiles, missed-call text-back and five services, starting with whatever pest is coming next in your area."],
 ["Month 2","One season ahead","We work on those pages and publish two articles timed before the pests arrive, not after."],
 ["Month 3","One-time or quarterly?","We look at the dashboard together and ask which callers signed a plan."]];

const FIRST=[
 ["Write down your own pest calendar","Which month the ants start, and termites, and mice. Your job book knows better than any guide."],
 ["Link prevention advice to a public source",`The ${out("https://www.epa.gov/safepestcontrol","EPA's Safe Pest Control pages")} cover finding the pest, sealing entry points, removing food and water, and targeted control.`],
 ["Show both license numbers","The business license and the applicator license, with pet and re-entry advice beside them."],
 ["Give termites their own page","They are a different buyer from someone with ants. Keep your main Google category as Pest control service."],
 ["Check what you show for","Our <a href=\"index.html#free-check\">free check</a>, once for pest control and once for termite inspection."],
 ["Ask for the review when the trail is gone","After the follow-up, with no free spray attached."]];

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
  ["What does pest control SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra. <a href="index.html#pricing">Plans and what is in them</a>.`],
  ["Do you already have pest control clients?","No. You would be our first. Oakridge Pest and Termite and its messages are made up."],
  ["When should a termite page go live?",`Well before swarm season. New pages often take several months, so a page published in April may miss April.`],
  ["Can I compete with the national chains?",`Not on their budget. Your own reviews, technicians' photos, license and town pages are things they cannot copy.`],
  ["Should the site sell the quarterly plan?",`Yes. Say what each visit checks, what happens between visits and how to cancel.`],
  ["Do ants and rodents need separate pages?",`They do. The searches have nothing in common.`],
  ["Can you guarantee first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google warns against that promise")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you work with my competitor too?","City exclusivity belongs to Dominate only."],
  ["What do I keep?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/pest-control-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Pest Control SEO",serviceType:"Search engine optimization and local lead follow-up for pest control, termite and rodent removal companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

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

 return head("Pest Control SEO for Termite, Rodent & Route Pros | MarcoSEO","Pest control SEO timed to the seasons: publish before the rush, write a page for each pest and count what a quarterly client is worth.","Pest control SEO, one season ahead",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("pest")+`
<main id="main" class="pest">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Pest control SEO, timed to the season your phone rings.</h1>
        <p>MarcoSEO helps homeowners find your pest control company on Google, and text back a missed call while your technician is under a house.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ps-from">Plans from $${low} a month. <a href="#ps-cost">Count what a quarterly client is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ps-seasons ruled" aria-labelledby="ps-seasons-h">
    <div class="wrap">
      <h2 id="ps-seasons-h" class="rise"><span>Which pest comes next where you work?</span></h2>
      <p class="lead">People search for what they saw this week. Your page has to be there already.</p>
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

  <section class="ps-first ruled" aria-labelledby="ps-first-h">
    <div class="wrap ps-split">
      <div><h2 id="ps-first-h" class="rise"><span>Do this before the next season starts</span></h2><p class="lead">Free. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ps-calls ruled" aria-labelledby="ps-calls-h">
    <div class="wrap">
      <h2 id="ps-calls-h" class="rise"><span>Four calls that start very differently</span></h2>
      <p class="lead">A termite inspection and a rodent job should not share a page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="ps-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ps-cost ruled" id="ps-cost" aria-labelledby="ps-cost-h">
    <div class="wrap">
      <h2 id="ps-cost-h" class="rise"><span>The first visit is the small part</span></h2>
      <p class="lead">Count profit over the whole time a client stays. Plans are $${low} to $${high} a month, plus setup.</p>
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

  <section class="ps-months ruled" aria-labelledby="ps-months-h">
    <div class="wrap">
      <h2 id="ps-months-h" class="rise"><span>Our first three months together</span></h2>
      <p class="lead">They follow a free 30-minute call.</p>
      <div class="ps-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ps-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ps-proof ruled" aria-labelledby="ps-proof-h">
    <div class="wrap">
      <h2 id="ps-proof-h" class="rise"><span>A guide people can quote, and a text they get</span></h2>
      <p class="lead">Work aimed at ChatGPT and other AI tools comes with Growth. The missed-call text is in every plan. Neither promises a mention or a booking.</p>
      <div class="ps-screens">
        <figure><div aria-hidden="true">${aeoShot}</div><figcaption><h3>Answer-first termite and pest guides</h3><p>States your license, service area and inspection steps in plain words.</p></figcaption></figure>
        <figure><div aria-hidden="true">${phoneShot}</div><figcaption><h3>Instant missed-call text-back</h3><p>Noises in the attic, and your tech cannot pick up. A text goes out and you set the time.</p></figcaption></figure>
      </div>
      <p class="ps-src">Oakridge Pest and Termite and the messages above are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="ps-what ruled" aria-labelledby="ps-what-h">
    <div class="wrap">
      <h2 id="ps-what-h" class="rise"><span>Should you start now?</span></h2>
      <p class="ps-big">SEO (search engine optimization) is the work of showing up on Google when someone nearby sees ants, mice or mud tubes. AEO (answer engine optimization) is the same work aimed at ChatGPT and similar tools.</p>
      <div class="ps-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want quarterly clients of your own","Your technicians are licensed and take photos","You can plan a season ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ps-wait">
            <li>Afternoon calls go unanswered. Fix that first</li>
            <li>Routes are empty next week. Buy ads</li>
            <li>Homeowners you helped were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Pest control owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("pest").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
