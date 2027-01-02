// The words and layout of plumber-seo.html. build.js passes in the shared parts of the site.
// Main searches: "plumber seo", "plumbing seo agency", "local seo for plumbers", "seo for drain cleaning".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRIAGE=[
 {
  id:"burst",
  label:"Burst pipe",
  time:"7:14 AM",
  caller:"Water pouring under kitchen sink. Shutoff stuck.",
  reply:"Turn the main shutoff clockwise, near the meter or the basement wall. We can be there between 8:00 and 9:30. Reply YES to hold it.",
  load:"Load: 1/2-inch copper and PEX couplings, ball valve, wet vac",
  slot:"Held: 8:00 to 9:30 AM"
 },
 {
  id:"heater",
  label:"Water heater leak",
  time:"12:28 PM",
  caller:"Garage tank is 11 years old and dripping onto the pan.",
  reply:"Shut off the cold supply valve above the tank and turn the gas control or breaker off. Share a photo of the label so we can price a tank or tankless swap before arriving.",
  load:"Load: 50-gallon gas/electric quote sheet, expansion tank, pan",
  slot:"Held: today, 2:30 to 4:00 PM"
 },
 {
  id:"sewer",
  label:"Sewer backup",
  time:"6:42 PM",
  caller:"Both downstairs toilets gurgled and tub backed up.",
  reply:"Hold off on running laundry or showers for now. Do you see a white or black cleanout cap outside near the foundation? We have an evening camera truck open at 7:30 PM.",
  load:"Load: Drain cable machine, sewer camera, hydro-jetting rig",
  slot:"Held: tonight, 7:30 PM"
 },
 {
  id:"slow",
  label:"Slow sink drain",
  time:"3:05 PM",
  caller:"Guest bathroom sink drains slowly, no overflow.",
  reply:"Thanks for letting us know. Since water is not backing up, we can keep your cost at our standard weekday rate tomorrow between 10:00 AM and noon. Does that work?",
  load:"Load: Standard hand snake, P-trap kit",
  slot:"Held: tomorrow, 10:00 AM to noon"
 }
];

const CALLS=[
 ["emergency plumber near me","Water is on the floor","They want a person on the phone, not the story of your company.",["A phone number they can tap at the top","Whether you can come today","Your trip fee, and what it is after hours"]],
 ["water heater replacement cost","The tank is leaking","They are comparing tank and tankless, and what it costs installed.",["What is included: permit, haul-away, pan and expansion tank","What changes between gas, electric and heat pump","Photos of heaters you installed, in garages and closets"]],
 ["main sewer line cleaning","Two drains back up at once","They are afraid someone will want to dig.",["When you run a camera before you jet","Whether there is a cleanout, and what it costs if there is none","That they see the footage before you quote a dig"]],
 ["slab leak detection","A warm spot on the floor","They want proof before anyone breaks concrete.",["How you find the leak before you open the floor","A spot repair or a repipe, and when you would pick each","What they can check before you arrive, such as the water meter"]]];

const MONTHS=[
 ["Month 1","Your profiles and your phone","We set up your Google and Yelp profiles, turn on missed-call text-back and pick the five services you want more of."],
 ["Month 2","A page for each service","We work on the page for each of those services and start two articles a month."],
 ["Month 3","What is not moving","We go through your calls, reviews and rankings with you, then fix what is not moving."]];

const FIRST=[
 ["Search for your two best jobs","Use our <a href=\"index.html#free-check\">free check</a> for emergency plumber and water heater installation in your town. See if you show up for one and not the other."],
 ["Say where your leak numbers come from",`If your page says leaks waste water, say who says so. ${out("https://www.epa.gov/watersense/fix-leak-week","EPA puts household leaks")} at nearly 1 trillion gallons a year across the country.`],
 ["Show your license number",`Put it where a homeowner can see it. In California a plumbing contractor holds a ${out("https://www.cslb.ca.gov/About_Us/Library/Licensing_Classifications/","C-36 license")}. Say which jobs need a permit in your town.`],
 ["Split drain cleaning from sewer replacement","A slow sink and a dug-up yard are not the same caller. Give each its own page."],
 ["Ask for the review before you leave",`Send the link once the leak is fixed and the floor is dry. Do not offer money off. ${out("https://support.google.com/business/answer/3474122","Google does not allow that")}.`],
 ["Set up a missed-call text","Many phones can send a quick reply when you cannot pick up. Ask if the water is off, and ask for a photo."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".pl-tbtn")];
 const tm=document.getElementById("pl-t-time"),cal=document.getElementById("pl-t-call"),rep=document.getElementById("pl-t-reply"),ld=document.getElementById("pl-t-load"),sl=document.getElementById("pl-t-slot");
 if(tabs.length&&tm){
  const pick=b=>{
   tabs.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
   const d=b.dataset;
   tm.textContent=d.time;cal.textContent=d.caller;rep.textContent=d.reply;ld.textContent=d.load;sl.textContent=d.slot;
  };
  tabs.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("pl-sum"),say=document.getElementById("pl-out");
 if(f&&say){
  const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
   if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your gross profit per truck roll, and a booking rate from 1 to 100.</p>";return}
   const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
   say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra truck job":" extra truck jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more qualified call":" more qualified calls")+" a month.</p>"};
  f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("plumber-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How much does plumber SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers your Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does it take?",`Often months. Fixes to your Google profile can show sooner than new pages. If you need calls this week, buy ads, and make sure someone picks up.`],
  ["Do water heaters, drains and slab leaks need separate pages?",`Yes. Someone with a leaking tank and someone with a backed-up sewer line ask different things. One shared page answers neither well.`],
  ["How do I get fewer calls for tiny jobs?",`Put your trip fee, your service area and your smallest job on the page. Some of those callers will read it and not call.`],
  ["Do you also work with the plumber across town?",`City exclusivity comes with Dominate only. On Starter and Growth we do not promise it, so ask us before you sign.`],
  ["Can I do this myself?",`A lot of it. Your Google profile, your photos and your reviews cost nothing but time. Start with the six jobs on this page.`]];

 const url="https://marcoseo.com/plumber-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Plumber SEO",serviceType:"Local SEO and missed-call text triage for plumbers, drain and water heater contractors",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra. <a href="index.html#pricing">Every plan and its full list</a> is on our home page.`],
  ["Which plumbing companies have you done this for?","None yet. You would be our first plumbing client. The names and messages on this page are made up. On the call, we show you what we would fix first for your company, and why."],
  ["Will you guarantee first place on Google?",`${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says nobody can")}. Our Dominate plan has a results guarantee: top 3 on Google Maps in 90 days, or the next month is free. That is a promise about your bill, not about what Google will do.`],
  ["Which jobs will you write about first?","The ones you want more of. If repipes pay you better than drain calls, say so on the call and that page comes first."],
  ["What do I keep if I leave?",`Your website, your domain, the pages we write and primary ownership of your Google Business Profile.`]];

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","pl-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const burstSms=phone("7:16","Caleb Ortiz","7:14 AM",[[1,"Sorry we missed your call. Is water still running, or is the main shutoff closed?"],[0,"Turned off the main valve. Puddle under the kitchen sink."],[1,"Good move. We have an 8:30 AM slot open for a copper repair. Should we put you down?"],[0,"Yes please, thank you."]],"Booked: today 8:30 AM");
 const heaterSms=phone("1:12","Hannah Cho","1:09 PM",[[1,"Sorry we missed your call. Is your water heater leaking from the tank, or just no hot water?"],[0,"Leaking from the bottom, unit is 12 years old, gas."],[1,"Got it. Can you text a quick photo of the rating sticker so we bring the right 50-gal tank?"],[0,"Just sent it. Can someone come today?"]],"Booked: today 3:00 PM");

 const t0=TRIAGE[0];
 const simulator=`<aside class="pl-sim" aria-labelledby="pl-sim-h">
        <div class="pl-sim__head">
          <h2 id="pl-sim-h">Four missed calls, four replies</h2>
          <p>Tap a call to see what a good reply asks first.</p>
        </div>
        <div class="pl-tabs" role="group" aria-label="Pick a plumbing call scenario">
          ${TRIAGE.map((t,i)=>`<button type="button" class="pl-tbtn" aria-pressed="${i===0?"true":"false"}" data-time="${t.time}" data-caller="${t.caller}" data-reply="${t.reply}" data-load="${t.load}" data-slot="${t.slot}">${t.label}</button>`).join("")}
        </div>
        <div class="pl-sim__card" aria-live="polite">
          <p class="pl-sim__meta"><span>Missed call</span><b id="pl-t-time">${t0.time}</b></p>
          <p class="pl-sim__in" id="pl-t-call">${t0.caller}</p>
          <p class="pl-sim__out" id="pl-t-reply">${t0.reply}</p>
          <div class="pl-sim__foot">
            <p id="pl-t-load">${t0.load}</p>
            <p class="pl-sim__slot">${I("check")}<span id="pl-t-slot">${t0.slot}</span></p>
          </div>
        </div>
        <p class="pl-sim__note">Made-up examples. Starter sends the first text when you miss a call, and you take it from there. An AI receptionist comes with Growth.</p>
      </aside>`;

 return head("Plumber SEO for Plumbing, Drain & Water Heater Contractors | MarcoSEO","Plumber SEO for drain, water heater and emergency work: what each page needs, what it costs, what it has to earn and what to do free first.","Plumber SEO for drain, water heater and emergency calls",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("plumber")+`
<main id="main" class="plumber">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Plumber SEO for drain, water heater and emergency calls.</h1>
        <p>We help homeowners nearby find your plumbing company on Google, then text back the calls you miss while you are under a sink.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="pl-from">Plans from $${low} a month. <a href="#pl-cost">See if it pays for you</a></p>
      </div>
      ${simulator}
    </div>
  </section>

  <section class="pl-what ruled" aria-labelledby="pl-what-h">
    <div class="wrap">
      <h2 id="pl-what-h" class="rise"><span>What is plumber SEO?</span></h2>
      <p class="pl-big">Plumber SEO helps homeowners nearby find your company on Google when a pipe bursts, a drain backs up or a water heater fails. Most of it is local SEO for plumbers: your Google profile, your reviews and a page for each job. You do not pay Google for these spots.</p>
      <div class="pl-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more drain, water heater or repipe work, and have room for it","You have photos of your own installs","You can give it months, not days"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="pl-wait">
            <li>Calls already go to voicemail. Fix the phone first</li>
            <li>You need trucks busy next Monday. Run ads instead</li>
            <li>You have only a few reviews. Start with those, they are free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="pl-calls ruled" aria-labelledby="pl-calls-h">
    <div class="wrap">
      <h2 id="pl-calls-h" class="rise"><span>Four searches, four different homeowners</span></h2>
      <p class="lead">One "Plumbing Services" page cannot answer all four. Give each its own page, and put these first.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="pl-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="pl-months ruled" aria-labelledby="pl-months-h">
    <div class="wrap">
      <h2 id="pl-months-h" class="rise"><span>Your first three months</span></h2>
      <p class="lead">It starts with a free 30-minute call, where we tell you what to fix first.</p>
      <div class="pl-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="pl-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="pl-proof ruled" aria-labelledby="pl-proof-h">
    <div class="wrap">
      <h2 id="pl-proof-h" class="rise"><span>Answer by text before they call the next plumber</span></h2>
      <p class="lead">Someone with water on the floor may not leave a voicemail. They call the next name on the list.</p>
      <div class="pl-phones">
        <figure><div aria-hidden="true">${burstSms}</div><figcaption><h3>A leak under the sink</h3><p>The first question is whether the water is off. Then a time.</p></figcaption></figure>
        <figure><div aria-hidden="true">${heaterSms}</div><figcaption><h3>A leaking water heater</h3><p>A photo of the rating sticker tells you which tank to bring.</p></figcaption></figure>
      </div>
      <p class="pl-src">Caleb Ortiz and Hannah Cho are made-up examples showing how missed-call text-back works.</p>
    </div>
  </section>

  <section class="pl-first ruled" aria-labelledby="pl-first-h">
    <div class="wrap pl-split">
      <div><h2 id="pl-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="pl-cost ruled" id="pl-cost" aria-labelledby="pl-cost-h">
    <div class="wrap">
      <h2 id="pl-cost-h" class="rise"><span>What plumber SEO costs, and what it has to earn</span></h2>
      <p class="lead">Our plans run from $${low} to $${high} a month, plus setup. Use your profit on a job, after parts and pay, not the invoice total.</p>
      <div class="pl-cost__in">
        <form id="pl-sum" class="pl-sum" novalidate>
          <h3>How many extra jobs pay for it?</h3>
          <label for="pl-p">Plan</label>
          <select id="pl-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="pl-pair">
            <div><label for="pl-g">Gross profit per average plumbing job</label><span class="pl-in"><i>$</i><input id="pl-g" name="profit" type="number" inputmode="numeric" min="1" value="420"></span></div>
            <div><label for="pl-r">Inbound calls you book</label><span class="pl-in"><input id="pl-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="65"><i>%</i></span></div>
          </div>
          <div class="pl-out" id="pl-out" aria-live="polite"></div>
          <p class="pl-src">$420 profit and a 65% booking rate are made-up examples. Type your own. Today's price is shown with setup spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="pl-price" aria-labelledby="pl-price-h">
          <h3 id="pl-price-h">Starter plan</h3>
          <p class="pl-price__n"><b>$${low}</b> a month</p>
          <p class="pl-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="pl-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="pl-ask ruled" aria-labelledby="pl-ask-h">
    <div class="wrap">
      <h2 id="pl-ask-h" class="rise"><span>Ask any agency these five questions</span></h2>
      <p class="lead">Ask us too. Here is what we would say.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from plumbers</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("plumber").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
