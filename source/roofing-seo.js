// The words and layout of roofing-seo.html. build.js passes in the shared parts of the site.
// Main searches: "roofing seo", "roofing seo agency", "local seo for roofers", "roofing seo company", "roofer seo services".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["roof leak repair near me","Water is coming in","They need a roofer today, not a brochure.",["A phone number they can tap at the top","Whether you cover active tarping and flashing repairs","Your inspection fee and how fast a truck can arrive"]],
 ["metal roof vs architectural shingles","They are planning a replacement","They are weighing lifespan, heat and total price.",["When standing seam makes sense over shingles","Rough installed range and what moves the number","Photos of both finishes on real homes you roofed"]],
 ["new roof replacement cost","They are getting three quotes","The cheapest quote often hides tear-off or decking costs.",["What is included: tear-off, underlayment, flashing and permit fees","How plywood replacement is priced per sheet if rot shows up","Roofing warranty terms on labor versus shingles"]],
 ["hail damage roof inspection","A storm just rolled through","They want an honest yes or no, not a storm chaser.",["Clear sign that you work in town year-round","Your state license number and local permit process","How an inspection works before anyone talks insurance"]]];

const MONTHS=[
 ["Month 1","Google profile, tracking and first pages","We claim or clean up your Google Business Profile, verify your service area, turn on missed-call text-back, and build or rewrite your top five service pages around roof repair, replacement, and materials."],
 ["Month 2","Material, replacement and city pages","We publish honest replacement cost and material pages (shingles, metal, flat roofs), build city pages only where you have real work to show, and add fresh roof photos from recent jobs."],
 ["Month 3","Calls, reviews and search fixes","We review call logs, check which searches brought actual roof estimates, expand post-job review requests, and tighten pages that sit just below page one."]];

const FIRST=[
 ["Run the two core searches yourself",`Use our <a href="index.html#free-check">free check</a> twice: once for roof leak repair and once for roof replacement in your town. See whether you show up on Google Maps for one and miss the other.`],
 ["Show your state license and local permit steps",`Put your contractor license number (such as California's ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","CSLB C-39 Roofing Contractor")} license) in plain text and explain local permitting, like how ${out("https://www.sanramon.ca.gov/our_city/departments_and_divisions/community_development/building_and_safety_services","San Ramon handles building permits online")}. Local proof beats generic city pages.`],
 ["Back material claims with real sources",`If you install reflective or cool-roof systems, link claims to primary data instead of guessing. The ${out("https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands","US EPA notes")} that cool roofs can lower peak indoor temperatures by 2.2 to 5.9 degrees F in non-air-conditioned buildings.`],
 ["Separate repair, replacement and roof types","Your main Google profile category should be Roofing contractor, with separate website pages for leak repair, full replacement, metal roofing and flat roofs."],
 ["Ask for a review the day the yard is swept clean","Send a direct Google review link right after final cleanup and magnet sweep. Never trade a discount or gift card for a review."],
 ["Answer missed calls by text while crews are up high","You cannot pick up the phone on a steep pitch. Set an automatic text reply asking for their address and a photo of the leak or roof line."]];

const PAGE_JS=()=>{
 const f=document.getElementById("rf-sum"),say=document.getElementById("rf-out");
 if(!f||!say)return;
 const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
  if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your profit per roofing job, and a booking rate from 1 to 100.</p>";return}
  const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
  say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra roofing job":" extra roofing jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more estimate call":" more estimate calls")+" a month.</p>"};
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("roofing-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does a roofing SEO agency cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and includes Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does roofing SEO take to bring calls?",`Plan on months, not days. Google Business Profile fixes can help Map visibility sooner, while new roof replacement and city pages often take several months in competitive towns.`],
  ["Should a roofer run Google Ads or SEO first?",`If storm damage or a slow week means you need calls right now, start with ads and pair them with fast lead response. Build SEO alongside ads so you own steady organic traffic without paying for every click.`],
  ["Do leak repair and roof replacement need separate pages?",`Yes. A homeowner with water dripping around chimney flashing and a homeowner pricing a 20-year tear-off type different searches and ask different questions.`],
  ["What should city pages include for roofers?",`Only build a town page where you have real proof to share: roof photos from that town, common roof styles or slopes there, license details and local permitting steps. Never duplicate ten pages with only the city name changed.`],
  ["Can you guarantee first place on Google for roofing searches?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]];

 const url="https://marcoseo.com/roofing-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Roofing SEO",serviceType:"Search engine optimization and local lead follow-up for roofing companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which roofing companies have you done this for?","None yet. You would be our first roofing client. Oakridge Roofing Co. and every screen on this page are made-up examples. On the call, we inspect your live rankings and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of guarantees of #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another roofer in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out a competitor across town, so check before choosing a tier."],
  ["What do I own if I ever leave?",`Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours.`]];

 // Reuse MarcoSEO's Oakridge Roofing screens on Home (SERP with Oakridge Roofing Co., Roof Repair Guide card, and Nathan Miller leak SMS)
 const serpScreen=serp.replace(/<source[^>]*>/,"");

 return head("Roofing SEO Agency for Roofers | MarcoSEO","Roofing SEO that turns roof leaks, storm inspections and full replacements into booked estimates. See real plan prices, months 1 to 3 work and free checks.","Roofing SEO for roofers who want booked jobs",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("roofing")+`
<main id="main" class="roofing">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Roofing SEO for roofers who want booked jobs.</h1>
        <p>MarcoSEO helps residential and commercial roofing companies show up on Google Maps, local search and ChatGPT when a roof leaks or a homeowner prices a replacement, then texts missed calls back while your crew is on the roof.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="rf-from">Plans from $${low} a month. <a href="#rf-cost">See what it has to earn</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="rf-what ruled" aria-labelledby="rf-what-h">
    <div class="wrap">
      <h2 id="rf-what-h" class="rise"><span>What is roofing SEO?</span></h2>
      <p class="rf-big">Roofing SEO is the work that puts your company in front of local homeowners when they search for leak repair, storm damage inspections or a new roof, without buying shared leads from a directory.</p>
      <div class="rf-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want direct estimate calls instead of shared aggregator leads","You have photos from real roofs your crew installed or repaired","You have room on the schedule and can plan a few months ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="rf-wait">
            <li>Calls already go to voicemail during busy weeks. Fix call pickup first</li>
            <li>You need trucks busy next Monday. Start with ads, not SEO alone</li>
            <li>Your Google profile has fewer than 10 reviews. Collect those first, they are free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="rf-calls ruled" aria-labelledby="rf-calls-h">
    <div class="wrap">
      <h2 id="rf-calls-h" class="rise"><span>Four searches, four different pages</span></h2>
      <p class="lead">One "Roofing Services" page cannot answer every homeowner well. Put each core job on its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="rf-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rf-months ruled" aria-labelledby="rf-months-h">
    <div class="wrap">
      <h2 id="rf-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague retainers. Here is the exact order we work through once you start.</p>
      <div class="rf-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="rf-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="rf-proof ruled" aria-labelledby="rf-proof-h">
    <div class="wrap">
      <h2 id="rf-proof-h" class="rise"><span>Built to earn the click and keep the call</span></h2>
      <p class="lead">Content brings the homeowner in. Fast text follow-up keeps them from dialing the next roofer on Google Maps.</p>
      <div class="rf-screens">
        <figure><div aria-hidden="true">${shots.content}</div><figcaption><h3>Local roof repair guides</h3><p>Clear answers and real photos of issues homeowners spot from the yard or ceiling.</p></figcaption></figure>
        <figure><div aria-hidden="true">${shots.follow}</div><figcaption><h3>Instant missed-call text-back</h3><p>When a leak call hits at night or while you are on a ladder, a reply goes out right away.</p></figcaption></figure>
      </div>
      <p class="rf-src">Oakridge Roofing Co., Roof Repair Guide and Nathan Miller are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="rf-first ruled" aria-labelledby="rf-first-h">
    <div class="wrap rf-split">
      <div><h2 id="rf-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rf-cost ruled" id="rf-cost" aria-labelledby="rf-cost-h">
    <div class="wrap">
      <h2 id="rf-cost-h" class="rise"><span>What roofing SEO costs, and what it has to earn</span></h2>
      <p class="lead">Our roofing SEO plans run from $${low} to $${high} a month, plus setup. Measure against your profit per job, not revenue.</p>
      <div class="rf-cost__in">
        <form id="rf-sum" class="rf-sum" novalidate>
          <h3>Would it pay for you?</h3>
          <label for="rf-p">Plan</label>
          <select id="rf-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="rf-pair">
            <div><label for="rf-g">Profit on an average roofing job</label><span class="rf-in"><i>$</i><input id="rf-g" name="profit" type="number" inputmode="numeric" min="1" value="2400"></span></div>
            <div><label for="rf-r">Estimate calls you win</label><span class="rf-in"><input id="rf-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="50"><i>%</i></span></div>
          </div>
          <div class="rf-out" id="rf-out" aria-live="polite"></div>
          <p class="rf-src">$2,400 profit and 50% close rate are made-up examples. Replace them with your own crew numbers. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="rf-price" aria-labelledby="rf-price-h">
          <h3 id="rf-price-h">Starter plan</h3>
          <p class="rf-price__n"><b>$${low}</b> a month</p>
          <p class="rf-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="rf-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="rf-ask ruled" aria-labelledby="rf-ask-h">
    <div class="wrap">
      <h2 id="rf-ask-h" class="rise"><span>Ask every roofing SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from roofing owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("roofing").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
