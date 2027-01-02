// The words and layout of senior-care-seo.html. build.js passes in the shared parts of the site.
// Main searches: "senior care seo", "home care seo", "assisted living seo", "home health seo agency".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const STAGES=[
 {id:"early",label:"Early family research",query:"signs mom needs help at home",
  mindset:"An adult child is researching quietly weeks before anyone is ready to call.",
  direct:"Your guide answers daily-living signs, hourly minimums, and caregiver background checks so the family bookmarks your agency directly.",
  broker:"Paid lead brokers ask for a phone number first, then sell that same family's contact info to four or five competing agencies at once.",
  points:[
   "Checklist of everyday safety and memory signs written for adult children",
   "Clear minimum hours per visit and starting hourly or monthly ranges",
   "How caregivers are screened, insured, and matched to each client"
  ]},
 {id:"discharge",label:"Hospital discharge",query:"24 hour home care after surgery near me",
  mindset:"A case manager gave the family 48 hours to arrange safe discharge support.",
  direct:"Your direct discharge page and 24/7 response reach the family in minutes and book an assessment call before anyone else calls back.",
  broker:"Broker directories route urgent discharge forms into generic call queues where whoever dials fastest wins a high-fee referral.",
  points:[
   "Tap-to-call intake number plus an urgent after-hours text line",
   "How quickly your nurse or care coordinator can complete a home assessment",
   "Clear boundary between non-medical personal care and skilled home health"
  ]},
 {id:"tour",label:"Ready to tour or start",query:"assisted living memory care tours near me",
  mindset:"The family has narrowed down two or three local providers and is ready to meet.",
  direct:"Your site shows real staff faces, state licensing, Medicare Care Compare links where applicable, and direct tour or assessment scheduling.",
  broker:"Referral brokers charge a heavy placement fee on move-in even when the family already wanted a neighborhood community near their home.",
  points:[
   "Real photos of common spaces, dining rooms, or local care coordinators",
   "State license numbers, staffing ratios, and memory-care safety details",
   "Direct tour booking without passing through a third-party referral form"
  ]}
];

const MONTHS=[
 ["Month 1","The listing a daughter finds","The right category for home care or assisted living, Yelp matched, missed-call text-back on, and five services agreed."],
 ["Month 2","Plain pages on hard choices","We work pages such as personal care, dementia support and coming home from hospital, with your wording on what you may and may not do."],
 ["Month 3","Which calls became visits","We read the dashboard with you and ask which inquiries became assessments."]
];

const FIRST=[
 ["Say what your caregivers may not do","Companion care, personal care and Medicare home health get confused. Spell out which you are."],
 ["Put your license where a family looks","The state license number, background checks and bonding, near the top."],
 ["Link the public quality record, if you have one",`Medicare-certified home health and hospice agencies appear on ${out("https://www.medicare.gov/care-compare/","Medicare Care Compare")}. Non-medical agencies usually do not, so do not imply it.`],
 ["Keep health details out of public replies",`Follow the ${out("https://www.hhs.gov/hipaa/for-professionals/privacy/index.html","HHS HIPAA Privacy Rule")} where it applies to you. Do not confirm who is a client.`],
 ["Search as a family would","Run our <a href=\"index.html#free-check\">free check</a> for home care, memory care and senior living. Count the broker sites above you."],
 ["Have an evening reply ready","Offer a morning call. Do not ask for medical history by text."]
];

const PAGE_JS=()=>{
 const buttons=[...document.querySelectorAll(".sc-tabs button")];
 const qEl=document.getElementById("sc-s-q"),mEl=document.getElementById("sc-s-mind"),dEl=document.getElementById("sc-s-direct"),bEl=document.getElementById("sc-s-broker"),lEl=document.getElementById("sc-s-list");
 if(buttons.length&&qEl&&mEl&&dEl&&bEl&&lEl){
  const pick=btn=>{
   buttons.forEach(b=>b.setAttribute("aria-pressed",b===btn?"true":"false"));
   qEl.textContent=btn.dataset.query;
   mEl.textContent=btn.dataset.mind;
   dEl.textContent=btn.dataset.direct;
   bEl.textContent=btn.dataset.broker;
   const items=JSON.parse(btn.dataset.list);
   lEl.innerHTML=items.map(x=>`<li>${x}</li>`).join("");
  };
  buttons.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("sc-sum"),say=document.getElementById("sc-out");
 if(f&&say){
  const sum=()=>{
   const p=f.plan.selectedOptions[0].dataset,hr=+f.hourly.value,wk=+f.weekly.value,mo=+f.months.value,rate=+f.rate.value;
   if(hr<=0||wk<=0||mo<=0||rate<=0||rate>100){
    say.innerHTML="<p>Enter a positive profit per caregiver hour, weekly hours, client stay in months, and assessment booking rate from 1 to 100.</p>";
    return;
   }
   const cost=+p.month+p.setup/12;
   const monthlyProfit=hr*wk*4.33;
   const clients=Math.ceil(cost/monthlyProfit);
   const weeklyHours=Math.round(clients*wk);
   const calls=Math.ceil(clients/(rate/100));
   const stayProfit=monthlyProfit*mo;
   say.innerHTML="<p><b>"+clients.toLocaleString("en-US")+(clients==1?" active care client":" active care clients")+"</b> ("+weeklyHours.toLocaleString("en-US")+" caregiver hours a week) breaks even each month.</p><p>That takes about "+calls.toLocaleString("en-US")+(calls==1?" family assessment call":" family assessment calls")+" a month. Over an average "+mo+"-month stay, one client yields about $"+Math.round(stayProfit).toLocaleString("en-US")+" in gross profit.</p>";
  };
  f.addEventListener("input",sum);
  f.addEventListener("submit",e=>e.preventDefault());
  sum();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),topPlan=plans.at(-1);
 const now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(topPlan),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[
  ["starter","Missed-call text-back"],
  ["starter","On-page SEO for 5 service pages"],
  ["growth","AI receptionist for calls and texts 24/7"],
  ["growth","Pages for each city"],
  [topPlan.id,"top 3 on Google Maps in 90 days, or the next month is free"]
 ])if(!plan(id).list.some(x=>x.includes(w)))throw Error("senior-care-seo.js: the "+id+" plan no longer lists: "+w);

 const swap=(t,list)=>list.reduce((x,[a,b])=>{
  if(!x.includes(a))throw Error("senior-care-seo.js: the shared screen no longer has: "+a);
  return x.split(a).join(b);
 },t);

 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M9 16l7-6 7 6v7H9z" fill="none" stroke="#FF9254" stroke-width="2.2" stroke-linejoin="round"/><circle cx="16" cy="17.5" r="2" fill="#FF9254"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#51575E"/><path d="M10 16h12M16 10v12" stroke="#FAFBFB" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","home care near me"],["roofer+near+me","home+care+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","In-Home Senior Care | Oakridge Home Care"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Licensed caregivers for personal care, dementia support and post-hospital recovery. Speak directly with <b>home care near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Home Care"],["oakridgeroofing.com","oakridgehomecare.com"],["Roofing contractor","Home health care service"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Our coordinator met us the morning after hospital discharge and matched Mom with a steady caregiver."],
  ["How do I know if my roof needs a repair?","How much does in-home senior care cost per hour?"],
  ["Can a roof leak be fixed in the rain?","What is the difference between home care and home health?"],
  ["Who do I call for a leaking roof?","How quickly can care start after hospital discharge?"],
  ["How long does a roof repair take?","Are caregivers background checked and insured?"],
  ["Summit Ridge Roofing","Summit Ridge Senior Living"],["summitridgeroofing.com/emergency","summitridgeseniorliving.com/tours"],
  ["Emergency Roof Leak Repair &amp; Tarping","Assisted Living &amp; Memory Care Tours"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Schedule a private community tour directly with our local director without paying broker referral fees."],
  ["Free Leak Estimate","Book Assessment"],["Storm Repair","Schedule Tour"]
 ]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","sc-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  if(!t.includes(clock)||!t.includes(who))throw Error("senior-care-seo.js: the shared phone screen has changed");
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const afterHoursSms=phone("8:18","Rachel Moore","8:15 PM",[[1,"Thank you for calling Oakridge Home Care. Our coordinator is away from the desk. Are you calling for immediate discharge help or future planning?"],[0,"My dad comes home from rehab Friday and needs help mornings."],[1,"We cover that area and can call you at 8:30 AM tomorrow to walk through care options securely. Does 8:30 AM work?"],[0,"Yes, 8:30 AM works. Thank you."]], "Scheduled: 8:30 AM call");
 const tourSms=phone("1:40","David Lin","1:37 PM",[[1,"Hi David, thanks for reaching out to Oakridge Home Care. Would you prefer an in-home assessment this week or an hourly pricing guide first?"],[0,"A quick call and hourly guide first please."],[1,"Sending our hourly minimums and licensing sheet now. Our director has 10:00 AM Thursday open for a 20-minute call."],[0,"Thursday at 10 works."]], "Booked: Thu 10:00 AM");

 const FAQ=[
  ["What does senior care SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five care pages, two articles a month and missed-call text-back. The around-the-clock receptionist and city pages come with Growth. <a href="index.html#pricing">Every plan</a>.`],
  ["Have you worked with a care agency?","Not yet. You would be our first. Oakridge Home Care, Rachel Moore and David Lin are made up."],
  ["Why do this if a broker already sends families?",`A broker may send the same family to several providers and charges for it. A family that finds your own site calls only you.`],
  ["What may a text or review reply say?",`Scheduling, not conditions or care. Ask your own compliance person to approve the wording. We do not give legal advice.`],
  ["How long before families call directly?",`Plan on months. Fixing your profile and categories can help sooner than new city or memory-care pages.`],
  ["Caregivers are waiting for hours. What now?","Local ads and a fast call back this week, with pages building behind them."],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. The top plan has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you take another agency here?","City exclusivity is part of Dominate only."],
  ["What stays ours?","Your website, domain, pages and primary ownership of your Google Business Profile."]
 ];

 const url="https://marcoseo.com/senior-care-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Senior Care and Home Care SEO",serviceType:"Search engine optimization and family inquiry follow-up for home care agencies and senior living communities",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Paid ad spend on our top plan is extra. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which home care agencies or senior communities have you done this for?","None yet. You would be our first senior care client. Oakridge Home Care and every screen on this page are made-up examples. On the call, we inspect your live rankings against lead directories and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of promises of #1 rankings")}. Our top plan covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another agency in my city?","City exclusivity comes with our top plan only. Starter and Growth do not exclude competing agencies nearby, so ask before choosing a plan."],
  ["What do I own if I leave?",`Your website, your domain, your care-guide pages, and primary ownership of your Google Business Profile remain yours.`]
 ];

 return head("Home Care & Senior Living SEO | MarcoSEO","Senior care SEO for home care and senior living: what families ask at each stage, what to say about care and privacy, and what a client is worth.","Senior care SEO for the family doing the searching",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="senior">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Senior care SEO, written for the family doing the searching.</h1>
        <p>MarcoSEO helps sons and daughters comparing care find your agency or community on Google, and send a calm text when you miss their call.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="sc-from">Plans from $${low} a month. <a href="#sc-cost">Work out what one client is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="sc-stages ruled" aria-labelledby="sc-stages-h">
    <div class="wrap">
      <h2 id="sc-stages-h" class="rise"><span>Where is the family in their decision?</span></h2>
      <p class="lead">Pick a stage. Compare your own page with a broker's referral.</p>
      <div class="sc-tabs" role="group" aria-label="Family care-decision stage switcher">
        ${STAGES.map((st,i)=>`<button type="button" aria-pressed="${i==0?"true":"false"}" data-query="${st.query}" data-mind="${st.mindset}" data-direct="${st.direct}" data-broker="${st.broker}" data-list='${JSON.stringify(st.points)}'>${st.label}</button>`).join("")}
      </div>
      <div class="sc-panel" aria-live="polite">
        <div class="sc-panel__head">
          <p class="sc-q">${I("search")}<span id="sc-s-q">${STAGES[0].query}</span></p>
          <p id="sc-s-mind" class="sc-mind">${STAGES[0].mindset}</p>
        </div>
        <div class="sc-compare">
          <div class="sc-box sc-box--own">
            <h3>Your direct website and Google listing</h3>
            <p id="sc-s-direct">${STAGES[0].direct}</p>
          </div>
          <div class="sc-box">
            <h3>Paid lead broker</h3>
            <p id="sc-s-broker">${STAGES[0].broker}</p>
          </div>
        </div>
        <div class="sc-checklist">
          <h4>What your page needs at this stage</h4>
          <ul class="sc-list" id="sc-s-list">${STAGES[0].points.map(x=>`<li>${x}</li>`).join("")}</ul>
        </div>
      </div>
    </div>
  </section>

  <section class="sc-first ruled" aria-labelledby="sc-first-h">
    <div class="wrap sc-split">
      <div><h2 id="sc-first-h" class="rise"><span>Earn trust before you ask for the call</span></h2><p class="lead">Free. Medicare and HHS pages opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="sc-proof ruled" aria-labelledby="sc-proof-h">
    <div class="wrap">
      <h2 id="sc-proof-h" class="rise"><span>The message sent at 8 p.m.</span></h2>
      <p class="lead">People call after visiting a parent. Starter texts them back. Arrange the call, and save health details for it.</p>
      <div class="sc-screens">
        <figure><div aria-hidden="true">${afterHoursSms}</div><figcaption><h3>After-hours discharge inquiry</h3><p>Confirms the area and sets a morning call. No medical history.</p></figcaption></figure>
        <figure><div aria-hidden="true">${tourSms}</div><figcaption><h3>Hourly pricing and assessment check-in</h3><p>Says the license and the hourly minimum plainly.</p></figcaption></figure>
      </div>
      <p class="sc-src">Oakridge Home Care, Rachel Moore, and David Lin are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="sc-cost ruled" id="sc-cost" aria-labelledby="sc-cost-h">
    <div class="wrap">
      <h2 id="sc-cost-h" class="rise"><span>What one client's hours are worth</span></h2>
      <p class="lead">Use profit per caregiver hour, weekly hours and months of care. Plans are $${low} to $${high} a month, plus setup.</p>
      <div class="sc-cost__in">
        <form id="sc-sum" class="sc-sum" novalidate>
          <h3>Would it pay for your agency?</h3>
          <label for="sc-p">Plan</label>
          <select id="sc-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="sc-pair">
            <div><label for="sc-hr">Gross profit per caregiver hour</label><span class="sc-in"><i>$</i><input id="sc-hr" name="hourly" type="number" inputmode="numeric" min="1" value="12"></span></div>
            <div><label for="sc-wk">Weekly hours per client</label><span class="sc-in"><input id="sc-wk" name="weekly" type="number" inputmode="numeric" min="1" value="20"></span></div>
          </div>
          <div class="sc-pair">
            <div><label for="sc-mo">Average months of care</label><span class="sc-in"><input id="sc-mo" name="months" type="number" inputmode="numeric" min="1" value="6"></span></div>
            <div><label for="sc-r">Assessment calls that start care</label><span class="sc-in"><input id="sc-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="45"><i>%</i></span></div>
          </div>
          <div class="sc-out" id="sc-out" aria-live="polite"></div>
          <p class="sc-src">$12 hourly margin, 20 weekly hours, 6-month stay, and 45% start rate are made-up examples. Enter your own agency numbers. Setup is spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="sc-price" aria-labelledby="sc-price-h">
          <h3 id="sc-price-h">Starter plan</h3>
          <p class="sc-price__n"><b>$${low}</b> a month</p>
          <p class="sc-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="sc-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="sc-what ruled" aria-labelledby="sc-what-h">
    <div class="wrap">
      <h2 id="sc-what-h" class="rise"><span>Are you ready for more families?</span></h2>
      <p class="sc-big">Senior care SEO is the work of being found by a family searching for help at home, memory care or support after a hospital stay.</p>
      <div class="sc-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have caregivers or suites available","You can state your license, limits and minimum hours","You want calls that are only yours"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="sc-wait">
            <li>Weekend calls wait until Monday. Fix that first</li>
            <li>You cannot staff more hours. Hire first</li>
            <li>Families you served were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="sc-months ruled" aria-labelledby="sc-months-h">
    <div class="wrap">
      <h2 id="sc-months-h" class="rise"><span>The first three months with us</span></h2>
      <p class="lead">They begin with a free 30-minute call.</p>
      <div class="sc-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="sc-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Care owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
