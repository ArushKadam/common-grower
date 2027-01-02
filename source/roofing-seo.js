// The words and layout of roofing-seo.html. build.js passes in the shared parts of the site.
// Main searches: "roofing seo", "roofing seo agency", "local seo for roofers", "roofing seo company", "roofer seo services".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["roof leak repair near me","Water is in the house","They will call whoever answers.",["A number to tap","Whether you tarp, and how soon","What the visit costs"]],
 ["hail damage roof inspection","The morning after a storm","Strangers are already knocking on doors. They want a roofer who will still be in town next year.",["Your address and how long you have worked there","Your license number","What happens at the inspection before anyone mentions insurance"]],
 ["new roof replacement cost","Three quotes on the table","The low one may leave things out.",["Tear-off, underlayment, flashing and permit, each named","What a sheet of rotten plywood adds","Your labor warranty, apart from the shingle maker's"]],
 ["metal roof vs architectural shingles","Still choosing the roof","Weeks from calling anyone, and reading.",["Where standing seam is worth it and where it is not","A rough range, and what moves it","Both finishes on houses you roofed"]]];

const MONTHS=[
 ["Month 1","Profile, phone and your five","We fix your Google and Yelp profiles and service area, turn on missed-call text-back and agree the five services, most often repair, replacement and your main materials."],
 ["Month 2","Pages with your own roofs on them","We work on those five pages using photos from your recent jobs, and publish the first of two articles a month."],
 ["Month 3","Did estimates follow?","We look at calls, reviews and rankings on your dashboard, ask you which calls became estimates, and fix the pages that brought none."]];

const FIRST=[
 ["Put your license where it can be checked",`Homeowners wary of storm chasers look for it. In California roofing is a ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","C-39 license")}.`],
 ["Say how permits work in your towns",`One line per town you serve. Link the office, for example how ${out("https://www.sanramon.ca.gov/our_city/departments_and_divisions/community_development/building_and_safety_services","San Ramon handles building permits")}.`],
 ["Photograph the next five roofs","Before, decking, after. No stock pictures."],
 ["Check cool-roof claims before you print them",`The ${out("https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands","EPA says")} cool roofs can lower peak indoor temperatures by 2.2 to 5.9 degrees F in buildings without air conditioning. Say no more than your source does.`],
 ["Search your town twice","Our <a href=\"index.html#free-check\">free check</a> works for roof leak repair and again for roof replacement. Repair and replacement can rank very differently."],
 ["Ask for the review after the magnet sweep","The yard is clean and the roof is on. Send the link then, with nothing offered for it."]];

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
  ["What does a roofing SEO agency charge?",`We charge $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}, with Google and Yelp profiles, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra. <a href="index.html#pricing">All plans are here</a>.`],
  ["Do you have roofing clients?","Not yet. You would be our first. Oakridge Roofing Co. and the screens on this page are made up."],
  ["When will the phone ring more?",`Nobody can give you a date. Profile fixes can show early. Replacement pages in a crowded town often take several months.`],
  ["A storm hit yesterday. Is SEO the answer?","No. Run ads this week and answer every call. Build your own pages for the storms after this one."],
  ["Will you make me a page for every town?",`City pages come with Growth, and only for towns where you have roofs to show. Ten copies with the town name changed help no one.`],
  ["Can one page cover repairs and replacement?",`It is better not to. Someone with a drip at the chimney and someone planning a tear-off are asking different things.`],
  ["Can you guarantee the top spot?",`No, and you should ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of anyone who does")}. Dominate has a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free.`],
  ["What about the roofer down the road?","Only Dominate includes city exclusivity. On Starter and Growth we do not promise it."],
  ["What do I own if we part ways?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/roofing-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Roofing SEO",serviceType:"Search engine optimization and local lead follow-up for roofing companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 // Reuse MarcoSEO's Oakridge Roofing screens on Home (SERP with Oakridge Roofing Co., Roof Repair Guide card, and Nathan Miller leak SMS)
 const serpScreen=serp.replace(/<source[^>]*>/,"");

 return head("Roofing SEO Agency for Roofers | MarcoSEO","Roofing SEO for leak, storm and replacement searches: what homeowners check before calling, six free fixes and what our plans cost.","Roofing SEO for leaks, storms and new roofs",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("roofing")+`
<main id="main" class="roofing">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Roofing SEO for leaks, storm damage and new roofs.</h1>
        <p>MarcoSEO helps homeowners and building owners near you find your roofing company on Google, and send a text when you miss their call.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="rf-from">Plans from $${low} a month. <a href="#rf-cost">Check if one job covers it</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="rf-calls ruled" aria-labelledby="rf-calls-h">
    <div class="wrap">
      <h2 id="rf-calls-h" class="rise"><span>What a homeowner is checking before they call you</span></h2>
      <p class="lead">Four people, four worries. Give each a page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="rf-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rf-first ruled" aria-labelledby="rf-first-h">
    <div class="wrap rf-split">
      <div><h2 id="rf-first-h" class="rise"><span>Prove you are a real local roofer, for free</span></h2><p class="lead">Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rf-proof ruled" aria-labelledby="rf-proof-h">
    <div class="wrap">
      <h2 id="rf-proof-h" class="rise"><span>A page that answers, and a text when you cannot</span></h2>
      <p class="lead">The first shows a guide. The second shows Starter's missed-call text.</p>
      <div class="rf-screens">
        <figure><div aria-hidden="true">${shots.content}</div><figcaption><h3>Local roof repair guides</h3><p>What a homeowner can see from the yard or ceiling, and what it means.</p></figcaption></figure>
        <figure><div aria-hidden="true">${shots.follow}</div><figcaption><h3>Instant missed-call text-back</h3><p>You are on a ladder. The caller still gets a reply.</p></figcaption></figure>
      </div>
      <p class="rf-src">Oakridge Roofing Co., Roof Repair Guide and Nathan Miller are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="rf-cost ruled" id="rf-cost" aria-labelledby="rf-cost-h">
    <div class="wrap">
      <h2 id="rf-cost-h" class="rise"><span>How many roofs pay for it?</span></h2>
      <p class="lead">Use profit per job, not the contract price. Plans are $${low} to $${high} a month, plus setup.</p>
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

  <section class="rf-months ruled" aria-labelledby="rf-months-h">
    <div class="wrap">
      <h2 id="rf-months-h" class="rise"><span>The first 90 days with us</span></h2>
      <p class="lead">It starts with a free 30-minute call.</p>
      <div class="rf-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="rf-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="rf-what ruled" aria-labelledby="rf-what-h">
    <div class="wrap">
      <h2 id="rf-what-h" class="rise"><span>Is roofing SEO right for you now?</span></h2>
      <p class="rf-big">Roofing SEO is the work of being found and believed when someone nearby searches about their roof: your Google profile, reviews, photos and pages.</p>
      <div class="rf-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You would sooner own your calls than buy them","Your crews can take photos on the job","You can wait a few months"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="rf-wait">
            <li>Busy weeks mean missed calls. Sort out who answers</li>
            <li>Next week's schedule is empty. Start with ads</li>
            <li>Past customers were never asked for reviews. Ask them first</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>What roofers ask us</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("roofing").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
