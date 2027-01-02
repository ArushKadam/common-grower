// The words and layout of auto-repair-seo.html. build.js passes in the shared parts of the site.
// Main searches: "auto repair seo", "seo for auto repair shops", "local seo for mechanics", "brake repair seo", "tire shop seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const MATRIX=[
 ["brakes","Brakes and rotors","brake pad and rotor replacement near me","Stop-now safety call",["Symptom notes: squealing, grinding or pulling","Whether inspection comes before parts pricing","Parts and labor warranty in months and miles","Same-day turnaround expectations"]],
 ["tires","Tires and alignment","wheel alignment and new tires near me","Comparing chains and independents",["Why alignment protects new tread life","Tire sizes and brands you stock or order same day","Road-hazard or rotation policy after install","Links to NHTSA tire safety checks"]],
 ["makes","Make specialists","independent Subaru and Toyota repair near me","Looking for a dealer alternative",["Exact makes you service and factory scan tools used","How maintenance keeps new-car warranty intact","Common mile-marker services: timing, fluids, AWD","Real photos from bays working on those makes"]],
 ["makes","European and luxury","independent BMW and Audi mechanic near me","Worried about dealer repair bills",["Diagnostic fee and how testing works before quoting","OEM or OE-equivalent parts policy in plain words","Factory service intervals and fluid specs","Experience with cooling, oil leaks and electrical faults"]],
 ["diag","Check engine and electrical","check engine light diagnostic near me","Anxious about a sudden dash warning",["Difference between a free code read and real testing","What the diagnostic fee covers and takes","How you send inspection photos by text","Clear approval before any repair work starts"]],
 ["diag","Pre-purchase inspection","used car pre purchase inspection near me","Buying a used car this week",["Full checklist: frame, brakes, codes, leaks, road test","Written report and photos the buyer can use","Turnaround window while the seller waits","Flat inspection price before they book"]]
];

const MONTHS=[
 ["Month 1","Google profile, categories and first five pages","We set your primary Google Business Profile category to Auto repair shop, add brake, tire and make-specific services, turn on missed-call text-back, and rewrite your top five service pages."],
 ["Month 2","Make, brake, tire and city pages","We publish honest pages for the makes your bays see most, brake and tire services, and town pages only where you have real vehicles and bay photos to show."],
 ["Month 3","Call logs, reviews and page tuning","We track which searches bring repair orders, set up post-pickup Google review requests at key handoff, and improve pages sitting right below page one."]];

const FIRST=[
 ["Run two local searches yourself",`Use our <a href="index.html#free-check">free check</a> twice: once for brake repair and once for the car make you service most in your town. Check whether chains or dealers sit above you on Maps.`],
 ["Link tire and safety claims to primary data",`Drivers comparing tires look for real guidance, not sales talk. Link your tire pages to ${out("https://www.nhtsa.gov/vehicle-safety/tires","NHTSA tire safety guidance")} on tread wear, inflation pressure and tire age.`],
 ["Separate brakes, tires, diagnostics and makes","One general Repair Services page spreads thin. Give brake service, tire mounting and alignment, check-engine testing and each core make its own page."],
 ["Show your bays, scan tools and certifications","Upload clear photos of your clean bays, alignment rack, ASE badges and finished brake or engine work. Real shop photos beat stock pictures of smiling models."],
 ["Ask for the review when handing back the keys","Send your direct Google review link right after explaining the repair invoice at pickup. Never trade free oil changes or discounts for a review."],
 ["Reply to missed calls by text while on the rack","Service writers cannot always grab a ringing line while writing an estimate or pulling wheels. An instant text asking for the year, make, model and symptom holds the driver."]];

const PAGE_JS=()=>{
 const pills=[...document.querySelectorAll(".ar-tabs button")],rows=[...document.querySelectorAll(".ar-mcard")];
 if(pills.length&&rows.length){
  const setFilter=tag=>{
   pills.forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===tag?"true":"false"));
   rows.forEach(r=>{r.hidden=tag!=="all"&&r.dataset.cat!==tag});
  };
  pills.forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.cat)));
 }
 const f=document.getElementById("ar-sum"),say=document.getElementById("ar-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,ticket=+f.ticket.value,margin=+f.margin.value,hours=+f.hours.value,rate=+f.rate.value;
  if(!(ticket>0)||!(margin>0&&margin<=100)||!(hours>0)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter a positive repair ticket, margin from 1 to 100, billed hours per ticket and booking rate from 1 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12,gross=ticket*(margin/100),tickets=Math.ceil(cost/gross),bayHours=Math.ceil(tickets*hours),calls=Math.ceil(cost/gross/(rate/100));
  say.innerHTML="<p><b>"+tickets.toLocaleString("en-US")+(tickets==1?" extra repair ticket":" extra repair tickets")+" a month</b> to break even.</p><p>That is about "+bayHours.toLocaleString("en-US")+" billed bay hours and "+calls.toLocaleString("en-US")+(calls==1?" extra estimate call":" extra estimate calls")+" a month at $"+Math.round(gross).toLocaleString("en-US")+" gross profit per ticket.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("auto-repair-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does auto repair SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Can an independent shop outrank dealerships and tire chains?",`Yes, especially in local Google Maps and make-specific searches. Dealers often use thin corporate templates, while a clean local shop page with real photos, clear diagnostic terms and strong reviews earns trust nearby.`],
  ["Should brakes, tires and make specialists have separate pages?",`Yes. Someone hearing metal-on-metal grinding searches differently from an owner looking for an independent Subaru or BMW specialist. Separate pages answer each question clearly.`],
  ["How long does auto repair SEO take to fill bays?",`Plan on months, not days. Fixes to your Google Business Profile and categories can move Maps visibility earlier, while new make and repair pages take several months in busy metros.`],
  ["Should we run Google Ads or SEO first?",`If bays are empty this Monday, start with Google Ads so the phone rings right away, and pair it with missed-call text-back. Build SEO alongside ads so you own steady organic traffic without paying for every click.`],
  ["Can you guarantee first place on Google?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]];

 const url="https://marcoseo.com/auto-repair-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Auto Repair SEO",serviceType:"Search engine optimization and missed-call follow-up for independent auto repair, brake, tire and make-specialist shops",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which auto repair shops have you done this for?","None yet. You would be our first independent auto repair client. Oakridge Auto &amp; Tire and every screen on this page are made-up examples. On our call, we check your live Maps spots and show what to fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central advises business owners to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of anyone guaranteeing #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another shop down the street?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out nearby competitors, so confirm before picking a tier."],
  ["What stays mine if we stop working together?",`Your website, your domain, your service pages and primary ownership of your Google Business Profile remain yours.`]];

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("auto-repair-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><circle cx="16" cy="16" r="6" fill="none" stroke="#FF9254" stroke-width="3"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M9 19h14l-2-6H11z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","brake repair near me"],["roofer+near+me","brake+repair+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Brake &amp; Tire Repair Near You | Oakridge Auto &amp; Tire"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Pads, rotors, alignments and diagnostics. ASE-certified bay crew, clear inspections. Book <b>brake repair near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Auto &amp; Tire"],["oakridgeroofing.com","oakridgeautoandtire.com"],["Roofing contractor","Auto repair shop"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Showed me photos of the worn pads before touching anything, fair price."],
  ["How do I know if my roof needs a repair?","How much do brake pads and rotors cost?"],["Can a roof leak be fixed in the rain?","Can I drive with squeaking brakes?"],["Who do I call for a leaking roof?","Do I need an alignment with new tires?"],["How long does a roof repair take?","Do independent shops void my warranty?"],
  ["Summit Ridge Roofing","Summit Ridge Tire &amp; Brake"],["summitridgeroofing.com/emergency","summitridgetire.com/services"],
  ["Emergency Roof Leak Repair &amp; Tarping","Same-Day Brakes, Tires &amp; Alignments"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Full brake service, tire mounting and road-force balancing for domestic, Asian and European cars."],
  ["Free Leak Estimate","Book Bay"],["Storm Repair","Tire Quote"]]);

 const aeoScreen=swap(shots.aeo,[
  [favs[0],fav1],
  ["My roof is leaking. Who should I call in my town?","My brakes are grinding on my Subaru. Who should I call near Oakridge?"],
  ["Oakridge Roofing Co.","Oakridge Auto &amp; Tire."],["oakridgeroofing.com","oakridgeautoandtire.com"],
  ["They are local, they repair leaks, and you can book online.","They are an independent shop near you with ASE techs, clear inspection photos and same-day brake bays."],
  ["Before you call:","Before you drive in:"],
  ["Take a few photos of the leak","Note which wheel is grinding or pulling"],["Put a bucket under it","Have your year, make and model ready"]]);

 const followScreen=swap(shots.follow.replace("shot--night","ar-phone"),[
  ["9:48","7:42"],["9:47 PM","7:40 AM"],[">NM<",">JL<"],["Nathan Miller","Jordan Lee"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-in">Hi, my check engine light is flashing on my 2019 Camry. Can you look today?</p>'],
  ["Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.","Sorry we missed the ring. Please avoid highway speed if it flashes. We have an 8:30 AM diagnostic bay open."],
  ["8 works. Thank you!","8:30 works, heading over soon."],["Booked for 8:00 AM","Booked for 8:30 AM"]]);

 return head("Auto Repair SEO for Independent Shops | MarcoSEO","Auto repair SEO for independent mechanics, brake and tire shops, and make specialists. See make-page planning, bay-hour break-even math and free checks.","Auto repair SEO for shops that want full bays",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("autorepair")+`
<main id="main" class="autorepair">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Auto repair SEO for shops that want full bays.</h1>
        <p>MarcoSEO helps independent auto repair, brake, tire and make-specialist shops show up on Google Maps, local search and ChatGPT when a warning light comes on or brakes start grinding, then texts missed calls back while your service writer is on the lift.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ar-from">Plans from $${low} a month. <a href="#ar-cost">See bay-hour break-even math</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ar-what ruled" aria-labelledby="ar-what-h">
    <div class="wrap">
      <h2 id="ar-what-h" class="rise"><span>What is auto repair SEO?</span></h2>
      <p class="ar-big">Auto repair SEO is the work that puts your independent shop in front of local drivers searching for brake repair, tires, diagnostics or a specialist for their vehicle make, without buying coupon blasts or shared leads.</p>
      <div class="ar-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want higher-margin repair, tire and specialist work over $39 oil-change shoppers","You have clean bay photos, diagnostic tools and real inspections to show","You have lift capacity and can plan a few months ahead"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ar-wait">
            <li>Front-desk calls already go to voicemail all morning. Fix call handling first</li>
            <li>You need bays filled next Monday. Start with Google Ads, not SEO alone</li>
            <li>Your Google profile has under 10 reviews. Ask happy drivers at pickup first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ar-matrix ruled" aria-labelledby="ar-matrix-h">
    <div class="wrap">
      <h2 id="ar-matrix-h" class="rise"><span>Make, brake and tire service-page matrix</span></h2>
      <p class="lead">One general repair page loses to specialists and national tire chains. Give each high-value service and vehicle group its own page.</p>
      <div class="ar-tabs" role="group" aria-label="Filter service pages">
        <button type="button" data-cat="all" aria-pressed="true">All pages</button>
        <button type="button" data-cat="brakes" aria-pressed="false">Brakes and tires</button>
        <button type="button" data-cat="makes" aria-pressed="false">Make specialists</button>
        <button type="button" data-cat="diag" aria-pressed="false">Diagnostics and inspections</button>
      </div>
      <div class="ar-mgrid">
        ${MATRIX.map(([cat,name,q,who,pts])=>`<article class="ar-mcard" data-cat="${cat}"><h3>${name}</h3><p class="ar-q">${I("search")}<span>${q}</span></p><p class="ar-who">${who}</p><ul class="ticks">${pts.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></article>`).join("\n        ")}
      </div>
      <p class="ar-src">Searches shown are examples. On tire and alignment pages, cite primary safety guidance such as ${out("https://www.nhtsa.gov/vehicle-safety/tires","NHTSA tire safety recommendations")} on tread wear, inflation and tire age.</p>
    </div>
  </section>

  <section class="ar-months ruled" aria-labelledby="ar-months-h">
    <div class="wrap">
      <h2 id="ar-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">No vague retainers. Here is the order we build your search presence once you start.</p>
      <div class="ar-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ar-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ar-proof ruled" aria-labelledby="ar-proof-h">
    <div class="wrap">
      <h2 id="ar-proof-h" class="rise"><span>Win the AI answer and catch the call during bay hours</span></h2>
      <p class="lead">Drivers ask ChatGPT who to trust and call the first shop that texts back when the service desk is tied up.</p>
      <div class="ar-screens">
        <figure><div aria-hidden="true">${aeoScreen}</div><figcaption><h3>Clear make and repair signals for AI search</h3><p>Structured service pages help AI tools name your shop for specific makes and symptoms.</p></figcaption></figure>
        <figure><div aria-hidden="true">${followScreen}</div><figcaption><h3>Instant missed-call text-back</h3><p>When a driver calls with a warning light while you are on another line, a text replies right away.</p></figcaption></figure>
      </div>
      <p class="ar-src">Oakridge Auto &amp; Tire and Jordan Lee are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="ar-first ruled" aria-labelledby="ar-first-h">
    <div class="wrap ar-split">
      <div><h2 id="ar-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ar-cost ruled" id="ar-cost" aria-labelledby="ar-cost-h">
    <div class="wrap">
      <h2 id="ar-cost-h" class="rise"><span>What auto repair SEO costs, and the bay hours to cover it</span></h2>
      <p class="lead">Plans run from $${low} to $${high} a month, plus setup. Judge the cost against gross profit per repair ticket and billed bay hours.</p>
      <div class="ar-cost__in">
        <form id="ar-sum" class="ar-sum" novalidate>
          <h3>Bay-hours and repair-ticket break-even</h3>
          <label for="ar-p">Plan</label>
          <select id="ar-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="ar-pair">
            <div><label for="ar-t">Average repair ticket</label><span class="ar-in"><i>$</i><input id="ar-t" name="ticket" type="number" inputmode="numeric" min="1" value="620"></span></div>
            <div><label for="ar-m">Gross margin (parts and labor)</label><span class="ar-in"><input id="ar-m" name="margin" type="number" inputmode="numeric" min="1" max="100" value="52"><i>%</i></span></div>
            <div><label for="ar-h">Avg billed bay hours per ticket</label><span class="ar-in"><input id="ar-h" name="hours" type="number" inputmode="decimal" step="0.5" min="0.5" value="2.5"><i>hrs</i></span></div>
            <div><label for="ar-r">Estimate calls you book</label><span class="ar-in"><input id="ar-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
          </div>
          <div class="ar-out" id="ar-out" aria-live="polite"></div>
          <p class="ar-src">$620 ticket, 52% margin, 2.5 bay hours and 55% booking rate are made-up examples. Replace them with your shop management numbers. Today's price spreads setup over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="ar-price" aria-labelledby="ar-price-h">
          <h3 id="ar-price-h">Starter plan</h3>
          <p class="ar-price__n"><b>$${low}</b> a month</p>
          <p class="ar-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="ar-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="ar-ask ruled" aria-labelledby="ar-ask-h">
    <div class="wrap">
      <h2 id="ar-ask-h" class="rise"><span>Ask every auto repair SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our plain answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from shop owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("autorepair").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
