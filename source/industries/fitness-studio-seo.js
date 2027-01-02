// The words and layout of fitness-studio-seo.html. build.js passes in the shared parts of the site.
// Main searches: "fitness studio seo", "gym seo", "martial arts studio marketing", "dance studio seo", "yoga studio marketing".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const CDC="https://www.cdc.gov/physical-activity-basics/benefits/index.html";

const CALLS=[
 ["beginner yoga studio near me","Scared of looking lost","One page for first-timers can settle that.",["Which classes take people who have never tried","Whether mats and props are there","The intro pass price and how to book it"]],
 ["kids martial arts classes near me","A parent weighing after-school hours","It is you against soccer and tutoring.",["Age groups and class times","What the first class is like and what to wear","Uniform cost and sibling discount"]],
 ["adult ballet and dance classes","An adult going back, or starting","They worry about the level.",["Beginner, intermediate and open, explained","Drop-in, class pack or unlimited","Teachers, parking and transit"]],
 ["small group strength gym near me","Tired of a $20 gym alone","They will pay more for coaching, if you show it.",["Members per coach and how you start someone","Photos of your own floor and kit","How to freeze or cancel"]]];

const MONTHS=[
 ["Month 1","Schedule and five programs","Google and Yelp profiles, missed-call text-back for evenings and five class or program pages you choose."],
 ["Month 2","Ages and levels, spelled out","We work those pages with your times, levels and intro offer, and start two articles a month."],
 ["Month 3","Who stayed past the trial?","We look at the dashboard with you and ask which trial callers joined."]];

const FIRST=[
 ["Put the timetable in real text","Not a picture or a PDF. Include ages, levels and rooms."],
 ["Write what happens at a first class","Where to stand, what to wear, who says hello."],
 ["State the intro offer and what follows","The price after the first week, and how cancelling works."],
 ["Look up your discipline and town","Use our <a href=\"index.html#free-check\">free check</a> for kids karate, hot yoga, strength or whatever you teach."],
 ["Keep health claims modest",`The ${out(CDC,"CDC's physical activity basics")} lists benefits such as stronger bones and muscles and better brain health. Do not promise weight loss or cures.`],
 ["Ask after the fourth class","By then they know you. No free month for a review."]];

const PAGE_JS=()=>{
 const f=document.getElementById("ft-sum"),say=document.getElementById("ft-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset;
  const trials=+f.trials.value,conv=+f.conv.value,dues=+f.dues.value,months=+f.months.value;
  if(!(trials>0)||!(conv>0&&conv<=100)||!(dues>0)||!(months>0)){
   say.innerHTML="<p>Enter monthly intro trials, trial-to-member rate (1 to 100%), monthly dues, and average months retained.</p>";
   return;
  }
  const newMembers=Math.max(1,Math.round(trials*(conv/100)));
  const ltv=Math.round(dues*months);
  const monthlyAddedRev=newMembers*dues;
  const planMo=Math.round(+p.month+p.setup/12);
  const breakEvenActive=Math.ceil(planMo/dues);
  const breakEvenTrials=Math.ceil(breakEvenActive/(conv/100));
  const annualCohort=newMembers*ltv;
  say.innerHTML=
   "<p><b>"+newMembers.toLocaleString("en-US")+(newMembers==1?" new member":" new members")+" a month</b> at "+conv+"% conversion, worth <b>$"+ltv.toLocaleString("en-US")+" each</b> over "+months+" months ($"+annualCohort.toLocaleString("en-US")+" lifetime cohort value per month of trials).</p>"+
   "<p>It takes <b>"+breakEvenActive.toLocaleString("en-US")+" active monthly "+ (breakEvenActive==1?"member":"members")+"</b> at $"+dues.toLocaleString("en-US")+"/mo (about "+breakEvenTrials.toLocaleString("en-US")+" intro trials at "+conv+"%) to cover "+p.name+" ($"+planMo.toLocaleString("en-US")+"/mo with setup spread over 12 months).</p>"+
   "<p>One month of retained new trials adds about $"+monthlyAddedRev.toLocaleString("en-US")+" in recurring monthly dues before referrals.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("fitness-studio-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does fitness studio SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: your profiles, five program pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Have you worked with a studio?","Not yet. You would be our first. Oakridge Martial Arts & Fitness and Maya Patel are made up."],
  ["How long before classes fill?",`Plan on months. Categories, schedule links and reviews can help sooner than broad searches like gym near me.`],
  ["Do kids and adult classes need separate pages?",`Yes. A parent reads for safety and times. An adult reads for level and whether they will fit in.`],
  ["We open next week. Is this the right tool?","Use ads for the opening and let pages build behind them."],
  ["Can you promise first place on Maps?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you take the studio down the street?","City exclusivity is part of Dominate only."],
  ["What do we keep if we cancel?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/fitness-studio-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Fitness Studio SEO",serviceType:"Search engine optimization and trial-lead follow-up for gyms, martial arts, dance, yoga and wellness studios",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("fitness-studio-seo.js: shared screen no longer has: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M9 16h14M12 11v10M20 11v10" stroke="#FF9254" stroke-width="2.6" stroke-linecap="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><circle cx="16" cy="16" r="6" fill="none" stroke="#fff" stroke-width="2.5"/></svg>';
 const baseSerp=serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,"");
 const favs=baseSerp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(baseSerp,[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","martial arts and fitness classes near me"],
  ["roofer+near+me","martial+arts+and+fitness+classes+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Intro Trial &amp; Schedule | Oakridge Martial Arts &amp; Fitness"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Kids martial arts, adult kickboxing and beginner strength classes. View times and book your first week online."],
  ["Oakridge Roofing Co.","Oakridge Martial Arts &amp; Fitness"],
  ["oakridgeroofing.com","oakridgefitness.com"],
  ["(142 Google reviews)","(168 Google reviews)"],
  ["Roofing contractor","Martial arts &amp; fitness studio"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Coaches corrected my form on day one and kept the group moving."],
  ["How do I know if my roof needs a repair?","What ages can start kids martial arts?"],
  ["Can a roof leak be fixed in the rain?","Are beginners welcome in evening classes?"],
  ["Who do I call for a leaking roof?","How much is a monthly membership after the intro week?"],
  ["How long does a roof repair take?","Do I need my own gloves or gear on day one?"],
  ["Summit Ridge Roofing","Summit Ridge Yoga &amp; Movement"],
  ["summitridgeroofing.com/emergency","summitridgeyoga.com/intro"],
  ["Emergency Roof Leak Repair &amp; Tarping","Beginner Yoga &amp; Mobility"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Morning vinyasa, restorative stretch and small-group Pilates. Two-week intro pass with mats included."],
  ["Free Leak Estimate","Book Intro Pass"],
  ["Storm Repair","Class Schedule"]]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","ft-phone");
 const bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const smsScreen=top.replace("9:48","8:12").replace(">NM<",">MR<").replace("Nathan Miller","Maya Patel")+
  `<p class="i-when">Text message<br><b>Today</b> 8:10 PM</p>`+
  `<p class="bub-out">Sorry we missed your call while teaching class. Are you looking for kids classes or adult training?</p>`+
  `<p class="i-sent">Delivered</p>`+
  `<p class="bub-in">Kids martial arts for my 7 year old, beginner level.</p>`+
  `<p class="bub-out">Great age to start. We have trial spots Tuesday at 4:30 PM or Saturday at 10:00 AM. Which fits better?</p>`+
  `<p class="booked">${I("check")}Trial booked: Tue 4:30 PM</p>`+bottom;

 return head("Fitness Studio SEO for Gyms, Martial Arts, Dance & Yoga | MarcoSEO","SEO for gyms, martial arts, dance and yoga: pages that settle a nervous beginner, a timetable people can read and what a member who stays is worth.","Gym and studio SEO for first-timers who stay",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("fitness")+`
<main id="main" class="fitness">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Fitness studio SEO that welcomes the first-timer.</h1>
        <p>MarcoSEO helps people nearby find your classes on Google, and text back the trial questions that come in while you are teaching.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ft-from">Plans from $${low} a month. <a href="#ft-cost">See what a member who stays is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ft-calls ruled" aria-labelledby="ft-calls-h">
    <div class="wrap">
      <h2 id="ft-calls-h" class="rise"><span>Four people who have not walked in yet</span></h2>
      <p class="lead">Each needs to hear something different.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="ft-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ft-first ruled" aria-labelledby="ft-first-h">
    <div class="wrap ft-split">
      <div><h2 id="ft-first-h" class="rise"><span>Make the first visit easy, free of charge</span></h2><p class="lead">Free. CDC page opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ft-cost ruled" id="ft-cost" aria-labelledby="ft-cost-h">
    <div class="wrap">
      <h2 id="ft-cost-h" class="rise"><span>A member who stays eight months</span></h2>
      <p class="lead">Put in your trials, dues and how long people stay.</p>
      <div class="ft-cost__in">
        <form id="ft-sum" class="ft-sum" novalidate>
          <h3>How many retained members pay for SEO?</h3>
          <label for="ft-p">MarcoSEO plan</label>
          <select id="ft-p" name="plan">${plans.map(p=>`<option data-name="${p.name}" data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}/mo</option>`).join("")}</select>
          <div class="ft-pair">
            <div><label for="ft-t">Intro trials per month</label><span class="ft-in"><input id="ft-t" name="trials" type="number" inputmode="numeric" min="1" value="35"></span></div>
            <div><label for="ft-c">Trials that join monthly</label><span class="ft-in"><input id="ft-c" name="conv" type="number" inputmode="numeric" min="1" max="100" value="40"><i>%</i></span></div>
            <div><label for="ft-d">Monthly membership dues</label><span class="ft-in"><i>$</i><input id="ft-d" name="dues" type="number" inputmode="numeric" min="1" value="145"></span></div>
            <div><label for="ft-m">Average member stay (months)</label><span class="ft-in"><input id="ft-m" name="months" type="number" inputmode="numeric" min="1" value="8"></span></div>
          </div>
          <div class="ft-out" id="ft-out" aria-live="polite"></div>
          <p class="ft-src">35 trials, 40% conversion, $145 dues and 8 months are made-up examples. Enter your own studio numbers. Plan cost spreads setup over 12 months. Ad spend on Dominate is extra.</p>
        </form>
        <aside class="ft-price" aria-labelledby="ft-price-h">
          <h3 id="ft-price-h">Starter plan</h3>
          <p class="ft-price__n"><b>$${low}</b> a month</p>
          <p class="ft-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="ft-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="ft-proof ruled" aria-labelledby="ft-proof-h">
    <div class="wrap ft-proof__in">
      <div>
        <h2 id="ft-proof-h" class="rise"><span>The question sent at 8:30 p.m.</span></h2>
        <p class="lead">Your coaches are teaching. Starter sends a text, and you offer two times later.</p>
        <dl class="ft-tiers">
          <div><dt>Starter</dt><dd>Missed calls receive a text back right away with your intro-class link and a quick question.</dd></div>
          <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts 24/7, shares class times and books intro trials directly.</dd></div>
        </dl>
      </div>
      <div class="ft-stage" aria-hidden="true">${smsScreen}</div>
    </div>
    <div class="wrap"><p class="ft-src">Oakridge Martial Arts &amp; Fitness and Maya Patel are made-up examples showing how search results and text follow-up look.</p></div>
  </section>

  <section class="ft-months ruled" aria-labelledby="ft-months-h">
    <div class="wrap">
      <h2 id="ft-months-h" class="rise"><span>What the first term looks like</span></h2>
      <p class="lead">After a free 30-minute call.</p>
      <div class="ft-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ft-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ft-what ruled" aria-labelledby="ft-what-h">
    <div class="wrap">
      <h2 id="ft-what-h" class="rise"><span>Should you work on this now?</span></h2>
      <p class="ft-big">Fitness studio SEO is the work of being found when someone nearby searches for a class, without paying for each click.</p>
      <p class="ft-sub">Adults and families look for steady routines they can stick with. The ${out(CDC,"CDC Physical Activity Basics guide")} outlines how regular activity strengthens bones and muscles, improves brain health and makes daily tasks easier. Clear local pages help the right neighbors find the class that fits them.</p>
      <div class="ft-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["Some classes have room","Someone greets and follows up with trial visitors","You have photos, teacher bios and clear levels"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ft-wait">
            <li>Your timetable is out of date or trial booking is broken</li>
            <li>You need twenty sign-ups by Monday. Use ads</li>
            <li>Your regulars were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Studio owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("fitness").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
