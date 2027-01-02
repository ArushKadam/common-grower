// The words and layout of daycare-preschool-seo.html. build.js passes in the shared parts of the site.
// Main searches: "daycare seo", "preschool marketing", "montessori marketing agency", "childcare seo", "learning center seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const CHILDCARE="https://www.childcare.gov/";

const CALLS=[
 ["infant daycare near me","Parents are comparing safety and open spots months ahead","They check state licensing, ratios and nap rooms before they call.",["State childcare license number and inspection summary","Infant-to-teacher ratio and feeding or sleep updates","Current availability or how the waitlist deposit works"]],
 ["montessori preschool near me","They are weighing teaching style and daily rhythm","Families want to know what Montessori or play-based actually looks like at 10 AM.",["Age classrooms (toddler, primary, pre-K) and class sizes","A real hour-by-hour sample daily schedule","Photos of classrooms, yards and learning materials"]],
 ["part time preschool for 3 year olds","They need Tuesday/Thursday or morning-only options","Many websites hide part-time schedules or potty-training rules.",["Full-day vs half-day schedules and pickup times","Whether potty training is required for the 3-year-old room","Starting monthly tuition range and sibling policies"]],
 ["licensed childcare center after school","Working parents need reliable pickup and homework care","They search by elementary school pickup route and summer camp continuity.",["Elementary schools on your pickup route","Hours from morning drop-off through late pickup","Holiday break, teacher-in-service and summer camp coverage"]]];

const TRUST=[
 ["Display your state childcare license number in plain text",`Parents verify programs through ${out(CHILDCARE,"ChildCare.gov")} and state licensing portals. Put your license ID in your website footer and on your About and Tour pages.`],
 ["Publish teacher-to-child ratios and classroom age brackets","List exact ratios for infant, toddler, preschool and pre-K rooms so parents do not have to ask on the first call."],
 ["Show daily schedule, meals, allergies and pickup security","Explain keypad entry, sign-in verification, nut-free rules and nap routines cleanly before a family steps inside."],
 ["Use real photos of classrooms, outdoor play yards and teachers","Replace generic stock images with well-lit photos of your own rooms, cubbies and fenced yard (with signed parent photo releases where children appear)."],
 ["State current openings and honest waitlist timing by room","If infant care has a six-month waitlist while the 3-year-old room has two spots open, say so clearly and invite tours for the open room."],
 ["Answer missed tour calls while directors are in classrooms","Send an automatic text offering two tour times and a link to your tour form so working parents do not book the next center."]];

const MONTHS=[
 ["Month 1","Google profile, classroom pages and tour follow-up","We clean up your Google Business Profile and Yelp listing, turn on missed-call text-back for tour requests, and rewrite your core infant, toddler, preschool and tour pages."],
 ["Month 2","Program, schedule and neighborhood pages","We publish honest tuition and schedule guides, build separate pages for Montessori, Pre-K or summer camp programs, and add local town pages where families commute from."],
 ["Month 3","Tour tracking, parent reviews and waitlist balance","We check which searches bring real tour bookings, guide clean parent review requests, and shift focus toward classrooms that have open seats."]];

const FIRST=[
 ["Search like a parent on your street","Use our <a href=\"index.html#free-check\">free check</a> for infant daycare and preschool in your city. See whether directories outrank your own center."],
 ["Verify your state licensing links",`Check your listing through ${out(CHILDCARE,"ChildCare.gov")} so your business name, address and capacity match your Google Business Profile word for word.`],
 ["Put real room photos on Google Business Profile","Upload clear photos of empty, tidy classrooms, reading corners, art shelves and your outdoor playground so families trust the space before touring."],
 ["Separate classrooms and schedules into clear pages","Give infant care, toddler care, preschool and summer camps their own headings and clear starting tuition ranges."],
 ["Ask satisfied parents for reviews cleanly","Share a direct Google review link after a parent-teacher conference or pre-K graduation. Never trade tuition credits or gift cards for reviews."],
 ["Add instant text-back for tour requests","Directors spend mornings helping teachers and greeting families. An automatic text reply holds the parent's spot until lunch break."]];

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
  ["How much does daycare and preschool SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five core program pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["Why invest in SEO if our infant room already has a waitlist?",`Families age up every fall, and preschool or pre-K classrooms often have open seats even when infant care is full. Steady local search demand keeps your higher-capacity rooms filled without paying directory referral fees.`],
  ["Should we list tuition on our childcare website?",`Publishing a starting monthly range or full-time vs part-time structure filters out families outside your budget before they book a 45-minute classroom tour.`],
  ["Can parents verify our license from our website?",`Yes, and making it effortless builds immediate trust. Show your state license number in plain text and refer parents to ${out(CHILDCARE,"ChildCare.gov")} or your state licensing portal.`],
  ["How do we protect children's privacy in photos and reviews?",`Use clear photos of tidy classrooms, outdoor play areas and teachers without children's faces unless you hold written parent photo releases. Never reply to a review with a child's or parent's private details.`],
  ["Can you guarantee first place on Google Maps for preschool near me?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free. That is a promise about your invoice, not a claim about Google.`]];

 const url="https://marcoseo.com/daycare-preschool-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Daycare and Preschool SEO",serviceType:"Search engine optimization and tour-inquiry follow-up for daycares, preschools, Montessori programs and learning centers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is visible on our home page.`],
  ["Which daycares, preschools or learning centers have you done this for?","None yet. You would be our first childcare and early education client. Oakridge Early Learning Center and every screen on this page are made-up examples. On the call, we inspect your live Google rankings and tour booking steps."],
  ["Do you work with Montessori, home daycares and multi-room centers?","Yes, provided you hold active state licensing and want more direct family tours rather than directory leads."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of guarantees of #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["What do I own if I ever leave?",`Your website, your domain, your classroom pages and primary ownership of your Google Business Profile stay yours.`]];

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

 return head("Daycare & Preschool SEO for Childcare & Learning Centers | MarcoSEO","Daycare, preschool, Montessori and learning center SEO that turns local parent searches into classroom tours and waitlists. Includes Tour-to-Enrollment calculator and Parent Trust Checklist.","Daycare and preschool SEO that fills tours and classrooms",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("daycare")+`
<main id="main" class="daycare">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Daycare and preschool SEO that fills tours and classrooms.</h1>
        <p>MarcoSEO helps licensed daycares, preschools, Montessori programs and learning centers show up on Google Maps, local search and ChatGPT when parents search nearby, then texts back tour inquiries while your director is in the classroom.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="dc-from">Plans from $${low} a month. <a href="#dc-cost">Calculate tour and waitlist value</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="dc-what ruled" aria-labelledby="dc-what-h">
    <div class="wrap">
      <h2 id="dc-what-h" class="rise"><span>What is daycare and preschool SEO?</span></h2>
      <p class="dc-big">It is the work that helps local parents find your center directly on Google and AI search when they look for safe, licensed infant care, toddler rooms, preschool or after-school learning, without paying directory referral commissions.</p>
      <div class="dc-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have open seats in toddler, preschool, pre-K or summer rooms","You want steady waitlist inquiries ahead of fall and spring transitions","You hold active state licensing and can host regular morning parent tours"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="dc-wait">
            <li>Every age group has a year-long waitlist and you do not want new tour calls</li>
            <li>You are still waiting on state licensing approval to open</li>
            <li>Your Google Business Profile has no classroom photos or current hours yet. Add those first, they are free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="dc-calls ruled" aria-labelledby="dc-calls-h">
    <div class="wrap">
      <h2 id="dc-calls-h" class="rise"><span>Four parent searches, four different pages</span></h2>
      <p class="lead">Parents of a four-month-old and parents of a four-year-old look for different proof. Put each classroom group on its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="dc-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="dc-cost ruled" id="dc-cost" aria-labelledby="dc-cost-h">
    <div class="wrap">
      <h2 id="dc-cost-h" class="rise"><span>Tour-to-enrollment waitlist calculator</span></h2>
      <p class="lead">Childcare tuition stays on the books for years, not one afternoon. Enter your classroom numbers to see what one filled seat covers.</p>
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

  <section class="dc-trust ruled" aria-labelledby="dc-trust-h">
    <div class="wrap dc-split">
      <div>
        <h2 id="dc-trust-h" class="rise"><span>Parent trust checklist</span></h2>
        <p class="lead">Families check licensing and safety before they ever request a tour. Check off what your site already shows clearly. Nothing leaves your browser.</p>
        <p class="dc-progress" id="dc-count" aria-live="polite">0 of 6 parent trust checks ready</p>
      </div>
      <ul class="dc-checks" id="dc-list">
        ${TRUST.map(([t,p],i)=>`<li><label class="dc-chk"><input type="checkbox" id="dc-c-${i}"><span><b>${t}</b><small>${p}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="dc-months ruled" aria-labelledby="dc-months-h">
    <div class="wrap">
      <h2 id="dc-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Structured around age rooms, licensing proof and steady parent tours.</p>
      <div class="dc-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="dc-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="dc-proof ruled" aria-labelledby="dc-proof-h">
    <div class="wrap dc-proof__in">
      <div>
        <h2 id="dc-proof-h" class="rise"><span>Never miss a parent tour call during classroom hours</span></h2>
        <p class="lead">Your director cannot pick up every call during morning drop-off or nap setup. A calm text reply answers immediately and keeps the family on your tour calendar.</p>
        <dl class="dc-tiers">
          <div><dt>Starter</dt><dd>Missed calls receive an instant text asking which age room they need and sharing your tour booking link.</dd></div>
          <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts 24/7, shares hours and age brackets and books morning tours.</dd></div>
        </dl>
      </div>
      <div class="dc-stage" aria-hidden="true">${smsScreen}</div>
    </div>
    <div class="wrap"><p class="dc-src">Oakridge Early Learning Center and Elena Wright are made-up examples showing how search visibility and tour text-back work.</p></div>
  </section>

  <section class="dc-first ruled" aria-labelledby="dc-first-h">
    <div class="wrap dc-split">
      <div><h2 id="dc-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External ChildCare.gov guidance verified on January 1, 2027.</p></div>
      <ol class="dc-ol">${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="dc-ask ruled" aria-labelledby="dc-ask-h">
    <div class="wrap">
      <h2 id="dc-ask-h" class="rise"><span>Ask every childcare SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from daycare and preschool directors</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("daycare").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
