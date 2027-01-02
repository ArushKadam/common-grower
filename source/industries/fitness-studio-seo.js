// The words and layout of fitness-studio-seo.html. build.js passes in the shared parts of the site.
// Main searches: "fitness studio seo", "gym seo", "martial arts studio marketing", "dance studio seo", "yoga studio marketing".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const CDC="https://www.cdc.gov/physical-activity-basics/benefits/index.html";

const CALLS=[
 ["kids martial arts classes near me","Parents want structure, age brackets and a trial","They are comparing confidence, discipline and schedule fit against soccer or tutoring.",["Exact age groups (4 to 6, 7 to 12, teens) and class times","How an intro class works and what to wear","Uniform fees and sibling discounts explained upfront"]],
 ["beginner yoga studio near me","They feel nervous walking into a room of regulars","One welcoming beginner page removes the fear of looking out of place.",["Which classes fit true beginners with zero experience","Whether mats and props are included on the first visit","New-student intro pass price and how to book in two taps"]],
 ["adult ballet and dance classes","They are looking for level and class atmosphere","Adult dancers want to know whether a class is drop-in or recital-track.",["Clear skill levels (absolute beginner, intermediate, open)","Drop-in rate vs monthly class pack or unlimited membership","Instructor backgrounds and parking or transit access"]],
 ["small group strength gym near me","They want coaching, not rows of empty treadmills","They are comparing personal attention against a $20 big-box gym.",["Coach-to-member ratio and how onboarding works","Real photos of the floor, turf, mats or equipment","How billing, freezes and cancellations work"]]];

const MONTHS=[
 ["Month 1","Google profile, class pages and intro text-back","We clean up your Google Business Profile and Yelp listing, split out your top five class or program pages, and turn on missed-call text-back for evening trial inquiries."],
 ["Month 2","Age, level and neighborhood pages","We build separate pages for kids vs adults, beginner onboarding, schedule and intro-pass pricing, plus local town pages only where members actually drive from."],
 ["Month 3","Trial bookings, reviews and retention checks","We track which searches bring intro passes, expand post-trial review requests, and tune the pages that bring long-term members."]];

const FIRST=[
 ["Run two neighborhood searches","Use our <a href=\"index.html#free-check\">free check</a> for your main discipline (such as kids karate, hot yoga or strength training) and your town. Look at which studios sit in the top three on Google Maps."],
 ["Connect classes to real health goals",`Write about strength, balance, stress relief and everyday mobility in plain language. The ${out(CDC,"CDC Physical Activity Basics guide")} documents how regular activity improves brain health, weight management, bone and muscle strength, and daily function.`],
 ["Take the class schedule out of an image PDF","Put your weekly schedule in plain HTML text with age brackets, skill levels and studio room names so Google and parents can read it on a phone."],
 ["Show the intro offer and next step clearly","State what the first week or intro class includes, what comes next when it ends, and how cancellation works. Mystery pricing brings price-only shoppers."],
 ["Text back missed inquiries after evening classes","Families search at 8:30 PM while you are cleaning mats. Set an instant text asking who the class is for and offering two trial times this week."],
 ["Ask for reviews after week three, not day one","Send a Google review link once a new member hits their fourth class or a parent sees their child smile after belt testing. Never offer a free month for a review."]];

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
  ["How much does fitness studio SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers your Google and Yelp profiles, five core program pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does gym or studio SEO take to fill classes?",`Plan on months, not days. Updating your Google Business Profile categories, schedule links and reviews can bring trial calls sooner, while competitive search terms like gym near me or yoga studio take several months.`],
  ["Should kids programs and adult classes have separate pages?",`Yes. A parent searching for kids martial arts or ballet cares about safety, schedule times and confidence. An adult searching for morning kettlebells or evening vinyasa asks different questions.`],
  ["Should we run Meta or Google Ads alongside SEO?",`If you are launching a new studio or a seasonal 6-week challenge and need mat spots filled next week, ads bring faster clicks while SEO builds steady organic trial traffic you do not pay per click for.`],
  ["What should we say about health benefits on our website?",`Keep claims grounded and practical. Point visitors to trusted guidance such as the ${out(CDC,"CDC Physical Activity Basics")} page rather than promising rapid weight loss or medical cures.`],
  ["Can you guarantee first place on Google Maps for my studio?",`No. Nobody controls Google rankings. Our Dominate plan carries a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free. That is a promise about your invoice, not a claim about Google.`]];

 const url="https://marcoseo.com/fitness-studio-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Fitness Studio SEO",serviceType:"Search engine optimization and trial-lead follow-up for gyms, martial arts, dance, yoga and wellness studios",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which gyms, martial arts or yoga studios have you done this for?","None yet. You would be our first fitness and wellness studio client. Oakridge Martial Arts &amp; Fitness and every screen on this page are made-up examples. On the call, we audit your live Map Pack rankings and trial booking flow."],
  ["Do you replace Mindbody, Zen Planner or Wodify?","No. We link your website buttons and missed-call text replies straight to your existing intro-pass checkout or trial calendar so your front desk keeps one system."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central advises business owners to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","avoid agencies that guarantee #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["What do I own if I ever leave?",`Your website, your domain, your program pages and primary ownership of your Google Business Profile stay yours.`]];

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

 return head("Fitness Studio SEO for Gyms, Martial Arts, Dance & Yoga | MarcoSEO","Fitness studio SEO for gyms, martial arts schools, dance studios and yoga spaces. Calculate intro-trial retention math, see months 1 to 3 work and free steps.","Fitness studio SEO that turns trial searches into members",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("fitness")+`
<main id="main" class="fitness">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Fitness studio SEO that turns trial searches into members.</h1>
        <p>MarcoSEO helps independent gyms, martial arts schools, dance studios, yoga spaces and wellness studios show up on Google Maps, local search and ChatGPT, then texts back evening trial inquiries while you are on the floor.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ft-from">Plans from $${low} a month. <a href="#ft-cost">Run your trial retention math</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ft-what ruled" aria-labelledby="ft-what-h">
    <div class="wrap">
      <h2 id="ft-what-h" class="rise"><span>What is fitness studio SEO?</span></h2>
      <p class="ft-big">Fitness studio SEO puts your classes in front of local residents and parents searching for strength, mobility, stress relief or kids activities, without paying for every click on social media.</p>
      <p class="ft-sub">Adults and families look for steady routines they can stick with. The ${out(CDC,"CDC Physical Activity Basics guide")} outlines how regular activity strengthens bones and muscles, improves brain health and makes daily tasks easier. Clear local pages help the right neighbors find the class that fits them.</p>
      <div class="ft-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have open spots in off-peak or starter classes","Your trial-to-member onboarding is ready once someone walks in","You have real class photos, teacher bios and clear age or skill levels"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ft-wait">
            <li>Your schedule page is an outdated image and online trial booking is broken</li>
            <li>You need twenty signups before next Monday. Start with ads, not SEO alone</li>
            <li>You have fewer than 10 Google reviews. Ask current regulars first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ft-calls ruled" aria-labelledby="ft-calls-h">
    <div class="wrap">
      <h2 id="ft-calls-h" class="rise"><span>Four searches, four different pages</span></h2>
      <p class="lead">A parent looking for kids karate and an adult looking for beginner yoga should not land on the same vague page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="ft-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ft-cost ruled" id="ft-cost" aria-labelledby="ft-cost-h">
    <div class="wrap">
      <h2 id="ft-cost-h" class="rise"><span>Intro-trial to monthly membership retention calculator</span></h2>
      <p class="lead">Recurring dues compound fast. See how many active members cover a plan when intro trials stay for months instead of dropping after a single coupon.</p>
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

  <section class="ft-months ruled" aria-labelledby="ft-months-h">
    <div class="wrap">
      <h2 id="ft-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Built around class schedules, intro passes and consistent follow-up.</p>
      <div class="ft-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ft-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ft-proof ruled" aria-labelledby="ft-proof-h">
    <div class="wrap ft-proof__in">
      <div>
        <h2 id="ft-proof-h" class="rise"><span>Answer trial questions while you are teaching on the mat</span></h2>
        <p class="lead">Most parents and new members call or message right before or after work, when your coaches are leading a class. An instant reply keeps them from booking the next studio on Google Maps.</p>
        <dl class="ft-tiers">
          <div><dt>Starter</dt><dd>Missed calls receive a text back right away with your intro-class link and a quick question.</dd></div>
          <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts 24/7, shares class times and books intro trials directly.</dd></div>
        </dl>
      </div>
      <div class="ft-stage" aria-hidden="true">${smsScreen}</div>
    </div>
    <div class="wrap"><p class="ft-src">Oakridge Martial Arts &amp; Fitness and Maya Patel are made-up examples showing how search results and text follow-up look.</p></div>
  </section>

  <section class="ft-first ruled" aria-labelledby="ft-first-h">
    <div class="wrap ft-split">
      <div><h2 id="ft-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External CDC guidance verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ft-ask ruled" aria-labelledby="ft-ask-h">
    <div class="wrap">
      <h2 id="ft-ask-h" class="rise"><span>Ask every fitness studio SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from gym and studio owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("fitness").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
