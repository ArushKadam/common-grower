// The words and layout of restoration-seo.html. build.js passes in the shared parts of the site.
// Main searches: "water damage restoration seo", "restoration seo", "mold remediation seo", "fire damage seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TIMELINE=[
 {
  id:"voicemail",
  label:"Voicemail only",
  at15:"Homeowner reaches voicemail while water runs through the kitchen ceiling.",
  at4:"Caller hangs up and dials the second emergency restoration listing on Google Maps.",
  at18:"Competitor answers live, asks for the shutoff valve status, and dispatches a drying truck.",
  at60:"Competitor van is setting air movers. You see a missed call at 7:00 AM.",
  verdict:"Lost loss-mitigation job"
 },
 {
  id:"textback",
  label:"Text-back (Starter)",
  at15:"Instant SMS goes out: Is the main water valve shut off? Text your address and a photo.",
  at4:"Homeowner replies with photos of the wet drywall and stops dialing other numbers.",
  at18:"On-call project manager sees the photos and texts a firm arrival window.",
  at60:"Crew arrives with extractors and moisture meters while standing water is contained.",
  verdict:"Caller still talking to you"
 },
 {
  id:"ai24",
  label:"24/7 AI dispatch (Growth)",
  at15:"AI receptionist answers immediately, walks caller through shutting off the main valve.",
  at4:"Captures street address, room count, insurance carrier, and confirms safety.",
  at18:"Emergency dispatch window is confirmed on your calendar and sent to the on-call tech.",
  at60:"Extraction equipment is unloading on-site within the first hour.",
  verdict:"Booked and dispatched in minutes"
 }
];

const CALLS=[
 ["water damage restoration near me","Water is still moving","They tap the first local company that looks open.",["A call button they cannot miss","24/7 shown only if someone really answers","What you do first when you arrive"]],
 ["burst pipe water extraction","A line or a heater let go","The water is off. Now they worry about the floor and the drywall.",["Shutoff steps at the top, for those who have not","What the fans and dehumidifiers are for, and the daily moisture log","What you send their insurer"]],
 ["mold inspection and remediation","A dark patch or a smell","They are not in a rush, and they distrust scare talk.",["How you find the moisture behind it","How testing, repair and removal differ","What you will not claim before you have looked"]],
 ["fire and smoke damage cleanup","After the trucks leave","An owner or an adjuster needs the building closed up and the soot handled.",["How soon you can board up and tarp","What you do for the structure, and what for belongings","The training your technicians hold, such as IICRC"]]];

const MONTHS=[
 ["Month 1","The night call","Missed-call text-back goes on first. Then your Google and Yelp profiles, with honest hours, and a choice of five losses to build around."],
 ["Month 2","A page for each loss","Work on the five pages, such as water, fire, mold, sewage and structural drying, plus two articles."],
 ["Month 3","Read the nights back","We go through the dashboard with you: which calls came after hours, which became jobs, and what to change."]];

const FIRST=[
 ["Call your own line at 2 a.m.","Have someone else dial it. Write down what they hear and how long it takes to reach a person."],
 ["Mark 24 hours only if it is true","If the night line goes to voicemail, your Google hours should not promise otherwise."],
 ["Use the federal drying advice",`The ${out("https://www.epa.gov/mold","EPA's mold pages")} say to dry water-damaged areas and items within 24 to 48 hours to help prevent mold. Link it on your water pages.`],
 ["Put a call button where the form is","A person under a dripping ceiling will not fill in six boxes."],
 ["Split water, fire, sewage and mold","One short page for all four tells a homeowner you may do none of them well."],
 ["Ask for reviews after the final walkthrough","Once the equipment is out and the logs are signed. No gift cards and nothing off the deductible."]];

const PAGE_JS=()=>{
 const modes=[...document.querySelectorAll(".rs-mbtn")];
 const steps=[...document.querySelectorAll(".rs-step")];
 const s15=document.getElementById("rs-t15"),s4=document.getElementById("rs-t4"),s18=document.getElementById("rs-t18"),s60=document.getElementById("rs-t60"),verd=document.getElementById("rs-verdict"),playBtn=document.getElementById("rs-play");
 let activeStep=3,timer=0;
 const paintStep=idx=>{
  activeStep=idx;
  steps.forEach((el,i)=>{
   el.setAttribute("aria-pressed",i===idx?"true":"false");
   el.classList.toggle("on",i<=idx);
  });
 };
 if(modes.length&&s15){
  const pickMode=b=>{
   modes.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const d=b.dataset;
   s15.textContent=d.at15;s4.textContent=d.at4;s18.textContent=d.at18;s60.textContent=d.at60;verd.textContent=d.verdict;
  };
  modes.forEach(b=>b.addEventListener("click",()=>pickMode(b)));
 }
 steps.forEach((el,i)=>el.addEventListener("click",()=>{clearInterval(timer);paintStep(i)}));
 if(playBtn){
  playBtn.addEventListener("click",()=>{
   clearInterval(timer);
   if(matchMedia("(prefers-reduced-motion: reduce)").matches){paintStep(3);return}
   let i=0;paintStep(0);
   timer=setInterval(()=>{i++;paintStep(i);if(i>=3)clearInterval(timer)},900);
  });
 }
 const f=document.getElementById("rs-sum"),say=document.getElementById("rs-out"),presets=[...document.querySelectorAll(".rs-preset")];
 if(f&&say){
  const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
   if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your profit per mitigation job, and a dispatch rate from 1 to 100.</p>";return}
   const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
   say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra mitigation job":" extra mitigation jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more emergency call":" more emergency calls")+" a month.</p>"};
  presets.forEach(b=>b.addEventListener("click",()=>{
   presets.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   f.profit.value=b.dataset.profit;sum();
  }));
  f.profit.addEventListener("input",()=>presets.forEach(x=>x.setAttribute("aria-pressed","false")));
  f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("restoration-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["Can I see where we stand first?","Yes. Run the <a href=\"index.html#free-check\">free check</a> for water damage or fire cleanup in your town before you call anyone."],
  ["What does restoration SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: your profiles, five service pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Full plan list</a>.`],
  ["Have you done this for a restoration company?","No. You would be our first. The timer, the texts and the job figures are made-up examples."],
  ["Can this get us off TPA work?",`Not quickly. Your own homeowner and property manager calls build over months. Keep the program work until they do.`],
  ["Is a text-back enough at night?",`It holds some callers. It does not dispatch anyone. A person still has to read it, or you need the AI receptionist on Growth.`],
  ["Do you write for property managers too?",`Yes. A facility manager or an HOA board gets its own page, apart from the homeowner with a wet kitchen.`],
  ["Can you promise us the top of Maps?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google warns against that promise")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Do you take on a second restorer here?","On Starter and Growth we may. City exclusivity is part of Dominate only."],
  ["What is ours if we stop?","Your website, domain, written pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/restoration-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Restoration SEO",serviceType:"Local SEO and 24/7 dispatch lead capture for water, fire and mold restoration companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","rs-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const waterSms=phone("11:43","Jordan Vance","11:42 PM",[[1,"Sorry we missed your call. Is water still flowing, and have you located the main shutoff valve?"],[0,"Turned off the main valve. Ceiling over kitchen island is dripping."],[1,"Good job shutting it off. Text your street address and our tech can arrive within 45 minutes."],[0,"742 Oak Ridge Rd, thank you."]],"Dispatched: 11:48 PM");
 const moldSms=phone("9:18","Claire Bennett","9:15 AM",[[1,"Sorry we missed your call. Is this an active leak or a mold concern after a past leak?"],[0,"Past leak behind laundry wall, drywall looks dark."],[1,"Understood. We inspect moisture behind the wall before quoting containment. Is 1:30 PM today open?"],[0,"1:30 PM works."]],"Booked: today 1:30 PM");

 const t0=TIMELINE[1];
 const timerSim=`<aside class="rs-sim" aria-labelledby="rs-sim-h">
        <div class="rs-sim__head">
          <div>
            <h2 id="rs-sim-h">The first hour after an 11:42 p.m. call</h2>
            <p>Pick how the phone is answered.</p>
          </div>
          <button type="button" class="rs-play" id="rs-play">Replay 60 min</button>
        </div>
        <div class="rs-modes" role="group" aria-label="Choose response setup">
          ${TIMELINE.map((m,i)=>`<button type="button" class="rs-mbtn" aria-pressed="${i===1?"true":"false"}" data-at15="${m.at15}" data-at4="${m.at4}" data-at18="${m.at18}" data-at60="${m.at60}" data-verdict="${m.verdict}">${m.label}</button>`).join("")}
        </div>
        <ol class="rs-steps" aria-live="polite">
          <li><button type="button" class="rs-step on" aria-pressed="false"><b>00:15</b><span id="rs-t15">${t0.at15}</span></button></li>
          <li><button type="button" class="rs-step on" aria-pressed="false"><b>04:00</b><span id="rs-t4">${t0.at4}</span></button></li>
          <li><button type="button" class="rs-step on" aria-pressed="false"><b>18:00</b><span id="rs-t18">${t0.at18}</span></button></li>
          <li><button type="button" class="rs-step on" aria-pressed="true"><b>60:00</b><span id="rs-t60">${t0.at60}</span></button></li>
        </ol>
        <p class="rs-verdict">${I("check")}<span id="rs-verdict">${t0.verdict}</span></p>
        <p class="rs-sim__note">A made-up call. Real nights differ.</p>
      </aside>`;

 return head("Restoration SEO for Water, Fire & Mold Companies | MarcoSEO","Restoration SEO for water, fire and mold companies: what happens to a midnight call, what each loss page needs and what a job has to earn.","Restoration SEO for water, fire and mold calls",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("restoration")+`
<main id="main" class="restoration">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Restoration SEO for water, fire and mold calls, day or night.</h1>
        <p>MarcoSEO helps restoration companies get found on Google, and text back a missed call before the caller has dialed the next one.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="rs-from">Plans from $${low} a month. <a href="#rs-cost">See what one job covers</a></p>
      </div>
      ${timerSim}
    </div>
  </section>

  <section class="rs-proof ruled" aria-labelledby="rs-proof-h">
    <div class="wrap">
      <h2 id="rs-proof-h" class="rise"><span>What your phone says when you are asleep</span></h2>
      <p class="lead">No one with water on the counters waits for 8 a.m. Starter sends the first text. Someone on your side answers the reply.</p>
      <div class="rs-phones">
        <figure><div aria-hidden="true">${waterSms}</div><figcaption><h3>Ceiling leak at night</h3><p>Is the water off? Where are you? Those two come first.</p></figcaption></figure>
        <figure><div aria-hidden="true">${moldSms}</div><figcaption><h3>Mold after an old leak</h3><p>Say you look before you quote, and give a time.</p></figcaption></figure>
      </div>
      <p class="rs-src">Jordan Vance and Claire Bennett are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="rs-calls ruled" aria-labelledby="rs-calls-h">
    <div class="wrap">
      <h2 id="rs-calls-h" class="rise"><span>Four losses, and a different person each time</span></h2>
      <p class="lead">Write for the state they are in when they search.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="rs-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rs-first ruled" aria-labelledby="rs-first-h">
    <div class="wrap rs-split">
      <div><h2 id="rs-first-h" class="rise"><span>Six checks for this week, none of them paid</span></h2><p class="lead">Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rs-cost ruled" id="rs-cost" aria-labelledby="rs-cost-h">
    <div class="wrap">
      <h2 id="rs-cost-h" class="rise"><span>One mitigation job against one month of fees</span></h2>
      <p class="lead">Use profit after labor, equipment days and disposal. Plans cost $${low} to $${high} a month, plus setup.</p>
      <div class="rs-cost__in">
        <form id="rs-sum" class="rs-sum" novalidate>
          <h3>Pick a loss, or type your own</h3>
          <p class="rs-presets__lbl">Test an example loss type or enter your own job profit:</p>
          <div class="rs-presets" role="group" aria-label="Example restoration job profit presets">
            <button type="button" class="rs-preset" aria-pressed="true" data-profit="2800">Water Mitigation ($2,800)</button>
            <button type="button" class="rs-preset" aria-pressed="false" data-profit="2200">Mold Remediation ($2,200)</button>
            <button type="button" class="rs-preset" aria-pressed="false" data-profit="4500">Fire &amp; Smoke ($4,500)</button>
          </div>
          <label for="rs-p">Plan</label>
          <select id="rs-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="rs-pair">
            <div><label for="rs-g">Profit per mitigation job</label><span class="rs-in"><i>$</i><input id="rs-g" name="profit" type="number" inputmode="numeric" min="1" value="2800"></span></div>
            <div><label for="rs-r">Emergency calls dispatched</label><span class="rs-in"><input id="rs-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="60"><i>%</i></span></div>
          </div>
          <div class="rs-out" id="rs-out" aria-live="polite"></div>
          <p class="rs-src">$2,800, $2,200, $4,500, and 60% dispatch rate are made-up examples. Replace them with your own crew figures. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="rs-price" aria-labelledby="rs-price-h">
          <h3 id="rs-price-h">Starter plan</h3>
          <p class="rs-price__n"><b>$${low}</b> a month</p>
          <p class="rs-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="rs-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="rs-what ruled" aria-labelledby="rs-what-h">
    <div class="wrap">
      <h2 id="rs-what-h" class="rise"><span>Where restoration SEO fits</span></h2>
      <p class="rs-big">Restoration SEO is the work of showing up when someone searches about a loss in your area. It does not answer the phone for you, and that is where jobs are won.</p>
      <div class="rs-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want losses that come to you, not through a program","Someone answers at night","Your crews have room for more jobs"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="rs-wait">
            <li>Night calls go to voicemail. Fix that before anything</li>
            <li>Trucks must roll tomorrow. That is an ad, not SEO</li>
            <li>Past homeowners have not been asked for reviews. Ask</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="rs-months ruled" aria-labelledby="rs-months-h">
    <div class="wrap">
      <h2 id="rs-months-h" class="rise"><span>What we would do first</span></h2>
      <p class="lead">After a free 30-minute call, in this order.</p>
      <div class="rs-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="rs-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Restoration owners want to know</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("restoration").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
