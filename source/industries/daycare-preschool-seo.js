// The words and layout of daycare-preschool-seo.html. build.js passes in the shared parts of the site.
// Main searches: "daycare seo", "preschool marketing", "montessori marketing agency", "childcare seo", "learning center seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const CHILDCARE="https://www.childcare.gov/";

const CALLS=[
 ["infant daycare near me","Expecting, or back to work soon","They look months ahead and safety comes first.",["License number and inspection record","Ratios, naps and feeding updates","Open spots, or how the waitlist deposit works"]],
 ["montessori preschool near me","Choosing a way of learning","They want to picture their child there at 10 a.m.",["Ages and class sizes in each room","One real day, hour by hour","Your rooms, yard and materials in photos"]],
 ["part time preschool for 3 year olds","Two mornings a week","Their first question is often about potty training.",["Half-day and full-day times","Whether a child must be potty trained","Starting tuition and sibling rate"]],
 ["licensed childcare center after school","Work ends after school does","Pickup is the whole problem.",["Which schools you pick up from","Latest pickup time","Cover on holidays, teacher days and summer"]]];

const TRUST=[
 ["Display your state childcare license number in plain text",`Parents verify programs through ${out(CHILDCARE,"ChildCare.gov")} and state licensing portals. Put your license ID in your website footer and on your About and Tour pages.`],
 ["Publish teacher-to-child ratios and classroom age brackets","List exact ratios for infant, toddler, preschool and pre-K rooms so parents do not have to ask on the first call."],
 ["Show daily schedule, meals, allergies and pickup security","Explain keypad entry, sign-in verification, nut-free rules and nap routines cleanly before a family steps inside."],
 ["Use real photos of classrooms, outdoor play yards and teachers","Replace generic stock images with well-lit photos of your own rooms, cubbies and fenced yard (with signed parent photo releases where children appear)."],
 ["State current openings and honest waitlist timing by room","If infant care has a six-month waitlist while the 3-year-old room has two spots open, say so clearly and invite tours for the open room."],
 ["Answer missed tour calls while directors are in classrooms","Send an automatic text offering two tour times and a link to your tour form so working parents do not book the next center."]];

const MONTHS=[
 ["Month 1","Tours first","Google and Yelp profiles, missed-call text-back for tour calls, and five pages chosen around the rooms with open seats."],
 ["Month 2","A page per room or program","We work infant, toddler, preschool and summer pages with your schedules and ratios, plus two articles."],
 ["Month 3","Which rooms got tours?","We go through the dashboard with you and shift attention from full rooms to open ones."]];

const PAGE_JS=()=>{
 const f=document.getElementById("dc-sum"),say=document.getElementById("dc-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset;
  const tours=+f.tours.value,rate=+f.rate.value,tuition=+f.tuition.value,stay=+f.stay.value;
  if(!(tours>0)||!(rate>0&&rate<=100)||!(tuition>0)||!(stay>0)){
   say.innerHTML="<p>Enter monthly tour requests, tour-to-enrollment rate (1 to 100%), monthly tuition, and average months enrolled.</p>";
   return;
  }
  const enrolledMo=Math.max(1,Math.round(tours*(rate/100)));
  const ltv=Math.round(tuition*stay);
  const planMo=Math.round(+p.month+p.setup/12);
  const activeToCover=Math.ceil(planMo/tuition);
  const toursNeeded=Math.ceil(activeToCover/(rate/100));
  const annualWaitlist=enrolledMo*tuition*12;
  say.innerHTML=
   "<p><b>"+enrolledMo.toLocaleString("en-US")+(enrolledMo==1?" new enrollment":" new enrollments")+" a month</b> at "+rate+"% tour conversion, worth <b>$"+ltv.toLocaleString("en-US")+" each</b> over "+stay+" months ($"+annualWaitlist.toLocaleString("en-US")+" in annualized tuition per monthly cohort).</p>"+
   "<p>It takes <b>"+activeToCover.toLocaleString("en-US")+" enrolled "+ (activeToCover==1?"child":"children")+"</b> at $"+tuition.toLocaleString("en-US")+"/mo (about "+toursNeeded.toLocaleString("en-US")+" tour inquiries at "+rate+"%) to cover "+p.name+" ($"+planMo.toLocaleString("en-US")+"/mo with setup spread over 12 months).</p>"+
   "<p>Keeping a qualified waitlist protects open seats the week a family moves or ages up to kindergarten.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();

 const box=document.getElementById("dc-list"),count=document.getElementById("dc-count");
 if(box&&count){
  const boxes=[...box.querySelectorAll("input[type='checkbox']")];
  const upd=()=>{const n=boxes.filter(c=>c.checked).length;count.textContent=n+" of "+boxes.length+" parent trust checks ready";};
  box.addEventListener("change",upd);upd();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("daycare-preschool-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["Do parents find us or a directory?","Run the <a href=\"index.html#free-check\">free check</a> for infant daycare or preschool in your city and see what sits above you."],
  ["What does daycare and preschool SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five program pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Have you worked with a childcare center?","No. You would be our first. Oakridge Early Learning Center and Elena Wright are made up."],
  ["Our infant room has a waitlist. Why bother?",`Because children age up and preschool rooms may have seats. Point the work at the room you need to fill.`],
  ["Should we post tuition?",`A starting monthly figure saves a family, and your director, a tour that cannot lead anywhere.`],
  ["How do we show the center without showing children?",`Photograph tidy rooms, the yard and teachers. Show a child's face only with a signed release, and never answer a review with family details.`],
  ["How soon will tours increase?",`We cannot promise a date. Plan on months, and start before fall enrollment.`],
  ["Can you promise first place on Maps?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you also work with the preschool nearby?","City exclusivity comes only with Dominate."],
  ["What is ours if we stop?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/daycare-preschool-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Daycare and Preschool SEO",serviceType:"Search engine optimization and tour-inquiry follow-up for daycares, preschools, Montessori programs and learning centers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("daycare-preschool-seo.js: shared screen no longer has: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><circle cx="16" cy="13" r="4" fill="#FF9254"/><path d="M9 24c1.5-4 12.5-4 14 0" fill="none" stroke="#FF9254" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><rect x="10" y="10" width="12" height="12" rx="3" fill="#fff"/></svg>';
 const baseSerp=serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,"");
 const favs=baseSerp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(baseSerp,[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","preschool and daycare near me"],
  ["roofer+near+me","preschool+and+daycare+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Licensed Care &amp; Tours | Oakridge Early Learning Center"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Infant, toddler and Montessori preschool rooms. View ratios, state licensing, daily schedule and book a morning tour."],
  ["Oakridge Roofing Co.","Oakridge Early Learning Center"],
  ["oakridgeroofing.com","oakridgelearning.com"],
  ["(142 Google reviews)","(96 Google reviews)"],
  ["Roofing contractor","Child care agency &amp; preschool"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Clear ratios, honest waitlist updates and touring the toddler room put us at ease."],
  ["How do I know if my roof needs a repair?","What ages does Oakridge Early Learning accept?"],
  ["Can a roof leak be fixed in the rain?","Are part-time morning preschool spots open?"],
  ["Who do I call for a leaking roof?","Where can parents verify their childcare license?"],
  ["How long does a roof repair take?","How do I schedule a classroom tour?"],
  ["Summit Ridge Roofing","Summit Ridge Montessori"],
  ["summitridgeroofing.com/emergency","summitridgemontessori.com/tours"],
  ["Emergency Roof Leak Repair &amp; Tarping","Montessori Primary &amp; Pre-K"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Full-day and school-year Montessori classrooms for ages 2 to 6. Schedule a private parent tour online."],
  ["Free Leak Estimate","Book a Tour"],
  ["Storm Repair","Tuition &amp; Hours"]]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","dc-phone");
 const bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const smsScreen=top.replace("9:48","10:15").replace(">NM<",">EW<").replace("Nathan Miller","Elena Wright")+
  `<p class="i-when">Text message<br><b>Today</b> 10:12 AM</p>`+
  `<p class="bub-out">Sorry we missed your call. Our director is in a classroom. Which age group are you touring for?</p>`+
  `<p class="i-sent">Delivered</p>`+
  `<p class="bub-in">Looking for a 3-year-old preschool spot starting in August.</p>`+
  `<p class="bub-out">We have two openings in our 3-year-old room. Would Thursday at 9:30 AM or Friday at 10:00 AM work for a parent tour?</p>`+
  `<p class="booked">${I("check")}Tour booked: Thu 9:30 AM</p>`+bottom;

 return head("Daycare & Preschool SEO for Childcare & Learning Centers | MarcoSEO","Daycare and preschool SEO: what parents check before a tour, a page for each room and program, and what one filled seat is worth.","Daycare and preschool SEO for the rooms you need to fill",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("daycare")+`
<main id="main" class="daycare">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Daycare and preschool SEO for the rooms you need to fill.</h1>
        <p>MarcoSEO helps parents nearby find your center on Google, and text back a tour call your director cannot take.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="dc-from">Plans from $${low} a month. <a href="#dc-cost">See what one filled seat is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="dc-trust ruled" aria-labelledby="dc-trust-h">
    <div class="wrap dc-split">
      <div>
        <h2 id="dc-trust-h" class="rise"><span>Could a parent trust you from your website alone?</span></h2>
        <p class="lead">Tick what your site shows today. Nothing leaves your browser.</p>
        <p class="dc-progress" id="dc-count" aria-live="polite">0 of 6 parent trust checks ready</p>
      </div>
      <ul class="dc-checks" id="dc-list">
        ${TRUST.map(([t,p],i)=>`<li><label class="dc-chk"><input type="checkbox" id="dc-c-${i}"><span><b>${t}</b><small>${p}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="dc-calls ruled" aria-labelledby="dc-calls-h">
    <div class="wrap">
      <h2 id="dc-calls-h" class="rise"><span>Four parents, four first questions</span></h2>
      <p class="lead">A four-month-old's parent and a four-year-old's parent need different pages.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="dc-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="dc-cost ruled" id="dc-cost" aria-labelledby="dc-cost-h">
    <div class="wrap">
      <h2 id="dc-cost-h" class="rise"><span>A seat pays for months</span></h2>
      <p class="lead">Put in your tours, tuition and how long children stay.</p>
      <div class="dc-cost__in">
        <form id="dc-sum" class="dc-sum" novalidate>
          <h3>How many enrollments pay for SEO?</h3>
          <label for="dc-p">MarcoSEO plan</label>
          <select id="dc-p" name="plan">${plans.map(p=>`<option data-name="${p.name}" data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}/mo</option>`).join("")}</select>
          <div class="dc-pair">
            <div><label for="dc-t">Tour requests per month</label><span class="dc-in"><input id="dc-t" name="tours" type="number" inputmode="numeric" min="1" value="18"></span></div>
            <div><label for="dc-r">Tours that enroll</label><span class="dc-in"><input id="dc-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
            <div><label for="dc-u">Monthly tuition per child</label><span class="dc-in"><i>$</i><input id="dc-u" name="tuition" type="number" inputmode="numeric" min="1" value="1350"></span></div>
            <div><label for="dc-s">Average months enrolled</label><span class="dc-in"><input id="dc-s" name="stay" type="number" inputmode="numeric" min="1" value="18"></span></div>
          </div>
          <div class="dc-out" id="dc-out" aria-live="polite"></div>
          <p class="dc-src">18 tours, 55% enrollment rate, $1,350 monthly tuition and 18 months are made-up examples. Replace them with your center's numbers. Plan cost spreads setup over 12 months. Ad spend on Dominate is extra.</p>
        </form>
        <aside class="dc-price" aria-labelledby="dc-price-h">
          <h3 id="dc-price-h">Starter plan</h3>
          <p class="dc-price__n"><b>$${low}</b> a month</p>
          <p class="dc-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="dc-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="dc-proof ruled" aria-labelledby="dc-proof-h">
    <div class="wrap dc-proof__in">
      <div>
        <h2 id="dc-proof-h" class="rise"><span>Drop-off, naps and the phone</span></h2>
        <p class="lead">Nobody can answer during nap setup. Starter sends a calm text, and you offer the tour time.</p>
        <dl class="dc-tiers">
          <div><dt>Starter</dt><dd>Missed calls receive an instant text asking which age room they need and sharing your tour booking link.</dd></div>
          <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts 24/7, shares hours and age brackets and books morning tours.</dd></div>
        </dl>
      </div>
      <div class="dc-stage" aria-hidden="true">${smsScreen}</div>
    </div>
    <div class="wrap"><p class="dc-src">Oakridge Early Learning Center and Elena Wright are made-up examples showing how search visibility and tour text-back work.</p></div>
  </section>

  <section class="dc-what ruled" aria-labelledby="dc-what-h">
    <div class="wrap">
      <h2 id="dc-what-h" class="rise"><span>Do you need more families now?</span></h2>
      <p class="dc-big">Daycare SEO is the work of being found when a parent nearby searches for care, without a directory in between.</p>
      <div class="dc-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have seats in some rooms","You want a waitlist before fall","You are licensed and can give tours"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="dc-wait">
            <li>Every room has a year-long waitlist</li>
            <li>Your license is not approved yet</li>
            <li>Your Google profile has no photos or hours. Add them free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="dc-months ruled" aria-labelledby="dc-months-h">
    <div class="wrap">
      <h2 id="dc-months-h" class="rise"><span>Three months, starting with tours</span></h2>
      <p class="lead">After a free 30-minute call.</p>
      <div class="dc-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="dc-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Directors ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("daycare").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
