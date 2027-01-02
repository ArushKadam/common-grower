// The words and layout of dental-seo.html. build.js passes in the shared parts of the site.
// Main searches: "dental seo", "dentist seo", "dental seo agency", "local seo for dentists", "dental marketing seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const INTENTS=[
 {id:"new",label:"New patient",query:"dentist accepting new patients near me",
  mindset:"They just moved, changed jobs, or want a regular family clinic nearby.",
  page:"New patient exam and cleanings",
  checklist:[
   "Which PPO insurance plans and membership plans you accept",
   "What happens on the first visit: X-rays, cleaning, and exam length",
   "Evening or early-morning hours, plus online request or booking"
  ],
  reply:"Hi, thanks for calling Oakridge Dental Care. Are you looking for a cleaning and exam, and do you have dental insurance you want us to check?"},
 {id:"emergency",label:"Toothache emergency",query:"emergency dentist open today",
  mindset:"They are in pain right now and will book the first clinic that answers clearly.",
  page:"Emergency dental care",
  checklist:[
   "A phone number they can tap at the top of the phone screen",
   "Same-day triage rules and the emergency exam fee range",
   "What you handle today: broken tooth, lost crown, swelling, or abscess"
  ],
  reply:"Sorry we missed your call. Are you having tooth pain or a broken tooth today? Reply with a good callback number and we can check our morning urgent slots."},
 {id:"implant",label:"Implant and cosmetic",query:"dental implant cost near me",
  mindset:"They are comparing two or three clinics over several weeks before spending thousands.",
  page:"Dental implants and cosmetic care",
  checklist:[
   "A realistic starting range and what changes it: bone graft, extraction, crown",
   "Who places the implant and whether everything happens in one office",
   "Financing terms and what a consultation includes before any commitment"
  ],
  reply:"Thanks for reaching out about implants or cosmetic care. Would you like a 15-minute consult call or an in-office scan time this week?"}
];

const MONTHS=[
 ["Month 1","Google profile, tracking and core pages","We clean up your Google Business Profile, verify Dentist and Cosmetic Dentist categories, turn on missed-call text-back, and tune your top five service pages around cleanings, emergencies, crowns, and implants."],
 ["Month 2","Treatment, insurance and city pages","We build clear pages for high-value treatments, list accepted insurance and payment options plainly, and add local proof for nearby neighborhoods where patients drive from."],
 ["Month 3","Calls, hygiene recall and review fixes","We review recorded inquiries, tighten pages sitting near page one, and set up HIPAA-safe post-visit review and six-month hygiene recall workflows."]
];

const FIRST=[
 ["Run all three patient searches yourself",`Use our <a href="index.html#free-check">free check</a> three times: once for new patient cleanings, once for emergency toothache care, and once for dental implants in your town.`],
 ["Keep Protected Health Information out of reviews",`Under the ${out("https://www.hhs.gov/hipaa/for-professionals/privacy/index.html","HHS HIPAA Privacy Rule")}, never mention a patient visit, tooth, or treatment when replying to a public review. Thank them generally or invite them to call the front desk.`],
 ["Follow FTC rules on online patient reviews",`Never buy reviews, gate negative feedback, or trade free whitening for a five-star rating. The ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC review guide")} bars misleading or incentivized review practices.`],
 ["Separate emergency care from routine cleanings","Put emergency dentistry, routine hygiene, and dental implants on their own pages so each patient lands on the answers they need."],
 ["List accepted insurance and financing in plain text","Patients search by carrier name and payment plan. Put your in-network PPO list and membership plan terms where Google and patients can read them."],
 ["Text back missed calls during lunch and hygiene hours","Your front desk cannot always catch two lines at once. An immediate text keeps a toothache caller from dialing the next office on Google Maps."]
];

const PAGE_JS=()=>{
 const buttons=[...document.querySelectorAll(".dn-tabs button")];
 const qEl=document.getElementById("dn-i-q"),mEl=document.getElementById("dn-i-mind"),pEl=document.getElementById("dn-i-page"),lEl=document.getElementById("dn-i-list"),rEl=document.getElementById("dn-i-reply");
 if(buttons.length&&qEl&&mEl&&pEl&&lEl&&rEl){
  const pick=btn=>{
   buttons.forEach(b=>b.setAttribute("aria-pressed",b===btn?"true":"false"));
   qEl.textContent=btn.dataset.query;
   mEl.textContent=btn.dataset.mind;
   pEl.textContent=btn.dataset.page;
   rEl.textContent=btn.dataset.reply;
   const items=JSON.parse(btn.dataset.list);
   lEl.innerHTML=items.map(x=>`<li>${x}</li>`).join("");
  };
  buttons.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const f=document.getElementById("dn-sum"),say=document.getElementById("dn-out");
 if(f&&say){
  const sum=()=>{
   const p=f.plan.selectedOptions[0].dataset,val=+f.value.value,recall=+f.recall.value,rate=+f.rate.value;
   if(val<=0||recall<=0||recall>100||rate<=0||rate>100){
    say.innerHTML="<p>Enter a positive first-year patient value, a recall rate from 1 to 100, and a booking rate from 1 to 100.</p>";
    return;
   }
   const cost=+p.month+p.setup/12;
   const patients=Math.ceil(cost/val);
   const calls=Math.ceil(patients/(rate/100));
   const retained=Math.round(patients*(recall/100)*10)/10;
   say.innerHTML="<p><b>"+patients.toLocaleString("en-US")+(patients==1?" new patient":" new patients")+" a month</b> to break even.</p><p>That takes about "+calls.toLocaleString("en-US")+(calls==1?" new inquiry call":" new inquiry calls")+" a month, with "+retained.toLocaleString("en-US")+" staying on your 6-month hygiene recall.</p>";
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
  ["growth","Maintenance reminders"],
  [topPlan.id,"top 3 on Google Maps in 90 days, or the next month is free"]
 ])if(!plan(id).list.some(x=>x.includes(w)))throw Error("dental-seo.js: the "+id+" plan no longer lists: "+w);

 const swap=(t,list)=>list.reduce((x,[a,b])=>{
  if(!x.includes(a))throw Error("dental-seo.js: the shared screen no longer has: "+a);
  return x.split(a).join(b);
 },t);

 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M11 10c2-2 3.5-1 5-1s3-1 5 1c2 2 1.5 6 0 11-.8 2.5-2 2.5-2.6 0-.5-2-1.2-3.5-2.4-3.5s-1.9 1.5-2.4 3.5c-.6 2.5-1.8 2.5-2.6 0-1.5-5-2-9 0-11z" fill="#FF9254"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#51575E"/><path d="M10 14h12v4H10zM14 10h4v12h-4z" fill="#FAFBFB"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","dentist near me"],["roofer+near+me","dentist+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Family &amp; Emergency Dentist | Oakridge Dental Care"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Cleanings, same-day toothache care and implants. Clear pricing, online scheduling. Find a <b>dentist near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Dental Care"],["oakridgeroofing.com","oakridgedentalcare.com"],["Roofing contractor","Dentist"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Gentle cleaning, explained every option clearly, and got my broken tooth seen the same day."],
  ["How do I know if my roof needs a repair?","Do you accept new patients and PPO insurance?"],
  ["Can a roof leak be fixed in the rain?","Can I see an emergency dentist today?"],
  ["Who do I call for a leaking roof?","How much does a dental implant cost?"],
  ["How long does a roof repair take?","How often should I schedule hygiene recall?"],
  ["Summit Ridge Roofing","Summit Ridge Dental"],["summitridgeroofing.com/emergency","summitridgedental.com/emergency"],
  ["Emergency Roof Leak Repair &amp; Tarping","Same-Day Toothache &amp; Crown Repair"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Sudden tooth pain or chipped crown? Our dental team holds daily urgent spots and verifies coverage before treatment."],
  ["Free Leak Estimate","New Patients"],["Storm Repair","Emergency Care"]
 ]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","dn-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  if(!t.includes(clock)||!t.includes(who))throw Error("dental-seo.js: the shared phone screen has changed");
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const emergencySms=phone("6:42","Chris Taylor","6:40 PM",[[1,"Sorry we missed your call at Oakridge Dental Care. Are you calling about tooth pain or a routine visit?"],[0,"Tooth pain on my upper right molar. Started an hour ago."],[1,"We hold urgent slots at 8:30 AM tomorrow. Please call us or use our secure intake link so we do not collect health details by text."],[0,"8:30 AM works. Thank you."]], "Held: tomorrow 8:30 AM");
 const recallSms=phone("4:18","Maya Patel","4:15 PM",[[1,"Hi Maya, thank you for visiting Oakridge Dental Care today. If you have a moment, would you share a quick Google review about our office?"],[0,"Happy to. Everyone at the front desk was kind."],[1,"Thank you. Remember you can reply here anytime if you need to reschedule your 6-month visit."],[0,"Sounds good."]], "HIPAA-safe review request");

 const FAQ=[
  ["How much does dental SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five service pages, two articles a month, and missed-call text-back. Ad spend on our top plan is extra.`],
  ["How long does dental SEO take to bring new patients?",`Plan on months, not days. Google Business Profile fixes can lift Maps calls sooner, while competitive implant, cosmetic, and family dentist pages often take several months.`],
  ["How do you handle patient reviews and missed-call texts without risking HIPAA rules?",`Public review invites and missed-call texts never name a diagnosis, tooth, or procedure. Review replies thank the reviewer generally, and detailed health history goes through your secure patient intake portal or phone line.`],
  ["Do emergency dentistry, cleanings, and dental implants need separate pages?",`Yes. A patient searching for an urgent toothache, a family looking for a PPO dentist, and someone comparing implant costs ask completely different questions.`],
  ["Should a dental clinic run Google Ads or SEO first?",`If your hygiene schedule has open chairs next week, run targeted ads with fast phone follow-up. Build SEO at the same time so you stop paying for every routine patient click.`],
  ["Can you guarantee first place on Google for dentist searches?",`No. Nobody controls Google rankings. Our top plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]
 ];

 const url="https://marcoseo.com/dental-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Dental SEO",serviceType:"Search engine optimization and patient lead follow-up for dental practices",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on our top tier. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which dental practices have you done this for?","None yet. You would be our first dental client. Oakridge Dental Care and every screen on this page are made-up examples. On our call, we audit your live Map pack and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central advises clinics to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of anyone promising #1 rankings")}. Our top plan covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another dentist in my town?","City exclusivity comes with our top plan only. Starter and Growth do not lock out another practice across town, so ask before picking a plan."],
  ["What do I own if I leave?",`Your website, your domain, your service pages, and primary ownership of your Google Business Profile stay with your practice.`]
 ];

 return head("Dental SEO Agency for Dentists | MarcoSEO","Dental SEO that turns new patient, toothache emergency and implant searches into booked chairs. See HIPAA-safe review steps, chair-value math and real plan prices.","Dental SEO for practices that want booked chairs",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="dental">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Dental SEO for practices that want booked chairs.</h1>
        <p>MarcoSEO helps general, family and cosmetic dental practices show up on Google Maps, local search and ChatGPT when a patient needs a cleaning, breaks a tooth or prices implants, then answers missed calls by text while your front desk is busy.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="dn-from">Plans from $${low} a month. <a href="#dn-cost">See what it has to earn</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="dn-what ruled" aria-labelledby="dn-what-h">
    <div class="wrap">
      <h2 id="dn-what-h" class="rise"><span>What is dental SEO?</span></h2>
      <p class="dn-big">Dental SEO is the work that puts your practice in front of nearby patients when they search for a family dentist, same-day toothache relief, or dental implants, without paying an aggregator for shared leads.</p>
      <div class="dn-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have open hygiene or doctor chairs you want filled directly","Your front desk can follow up on text and call inquiries the same day","You can plan a few months ahead for steady local growth"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="dn-wait">
            <li>Calls already ring out during check-in hours. Fix phone pickup first</li>
            <li>You need chairs filled next Tuesday. Start with search ads, not SEO alone</li>
            <li>Your Google profile has under 15 reviews. Ask recent patients safely first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="dn-intent ruled" aria-labelledby="dn-intent-h">
    <div class="wrap">
      <h2 id="dn-intent-h" class="rise"><span>Three patient intents, three different pages</span></h2>
      <p class="lead">A single Services page cannot convert a toothache caller and an implant shopper at once. Pick an intent below to see what each patient needs.</p>
      <div class="dn-tabs" role="group" aria-label="Patient intent splitter">
        ${INTENTS.map((x,i)=>`<button type="button" aria-pressed="${i==0?"true":"false"}" data-query="${x.query}" data-mind="${x.mindset}" data-page="${x.page}" data-reply="${x.reply}" data-list='${JSON.stringify(x.checklist)}'>${x.label}</button>`).join("")}
      </div>
      <div class="dn-panel" aria-live="polite">
        <div class="dn-panel__head">
          <p class="dn-q">${I("search")}<span id="dn-i-q">${INTENTS[0].query}</span></p>
          <div>
            <h3 id="dn-i-page">${INTENTS[0].page}</h3>
            <p id="dn-i-mind">${INTENTS[0].mindset}</p>
          </div>
        </div>
        <div class="dn-panel__body">
          <div>
            <h4>Put these on the page</h4>
            <ul class="dn-list" id="dn-i-list">${INTENTS[0].checklist.map(x=>`<li>${x}</li>`).join("")}</ul>
          </div>
          <div class="dn-reply-box">
            <h4>First missed-call text</h4>
            <p id="dn-i-reply">${INTENTS[0].reply}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="dn-months ruled" aria-labelledby="dn-months-h">
    <div class="wrap">
      <h2 id="dn-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Clear steps from day one, built around dental schedules and front-desk handoffs.</p>
      <div class="dn-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="dn-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="dn-proof ruled" aria-labelledby="dn-proof-h">
    <div class="wrap">
      <h2 id="dn-proof-h" class="rise"><span>HIPAA-safe reviews and fast front-desk follow-up</span></h2>
      <p class="lead">Keep Protected Health Information out of public review replies and initial text messages. Confirm availability first, then move clinical details to your secure portal or phone call.</p>
      <div class="dn-screens">
        <figure><div aria-hidden="true">${emergencySms}</div><figcaption><h3>Emergency call caught at 6:40 PM</h3><p>Offers an 8:30 AM triage spot and directs health intake to your secure portal instead of SMS.</p></figcaption></figure>
        <figure><div aria-hidden="true">${recallSms}</div><figcaption><h3>HIPAA-safe review and recall text</h3><p>Never names the visit type or tooth, and keeps the six-month checkup top of mind.</p></figcaption></figure>
      </div>
      <p class="dn-src">Oakridge Dental Care, Chris Taylor, and Maya Patel are made-up examples showing how the workflow looks.</p>
    </div>
  </section>

  <section class="dn-first ruled" aria-labelledby="dn-first-h">
    <div class="wrap dn-split">
      <div><h2 id="dn-first-h" class="rise"><span>Six free things before you pay anyone</span></h2><p class="lead">All free. External HHS and FTC guidance verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="dn-cost ruled" id="dn-cost" aria-labelledby="dn-cost-h">
    <div class="wrap">
      <h2 id="dn-cost-h" class="rise"><span>Hygiene recall and chair-value break-even</span></h2>
      <p class="lead">Our dental SEO plans run from $${low} to $${high} a month, plus setup. Measure against first-year chair value and six-month hygiene retention, not one cleaning fee.</p>
      <div class="dn-cost__in">
        <form id="dn-sum" class="dn-sum" novalidate>
          <h3>Would it pay for your chairs?</h3>
          <label for="dn-p">Plan</label>
          <select id="dn-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="dn-pair">
            <div><label for="dn-v">First-year net value per patient</label><span class="dn-in"><i>$</i><input id="dn-v" name="value" type="number" inputmode="numeric" min="1" value="950"></span></div>
            <div><label for="dn-rec">Patients kept on 6-month recall</label><span class="dn-in"><input id="dn-rec" name="recall" type="number" inputmode="numeric" min="1" max="100" value="70"><i>%</i></span></div>
          </div>
          <label for="dn-r">New patient calls booked</label>
          <span class="dn-in"><input id="dn-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="65"><i>%</i></span>
          <div class="dn-out" id="dn-out" aria-live="polite"></div>
          <p class="dn-src">$950 first-year value, 70% recall, and 65% booking rate are made-up examples. Enter your own practice numbers. Setup is spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="dn-price" aria-labelledby="dn-price-h">
          <h3 id="dn-price-h">Starter plan</h3>
          <p class="dn-price__n"><b>$${low}</b> a month</p>
          <p class="dn-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="dn-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="dn-ask ruled" aria-labelledby="dn-ask-h">
    <div class="wrap">
      <h2 id="dn-ask-h" class="rise"><span>Ask every dental SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from dental practice owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
