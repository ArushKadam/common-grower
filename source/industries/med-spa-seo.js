// The words and layout of med-spa-seo.html. build.js passes in the shared parts of the site.
// Main searches: "med spa seo", "med spa seo agency", "medical spa seo", "aesthetic clinic seo", "local seo for med spas".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRACKS=[
 ["Injectables","botox and lip filler near me","Clients check injector credentials, unit pricing, and swelling downtime.",
  ["Who injects: MD, NP, PA, or RN credentials next to each treatment","Dermal filler brand names and FDA-approved treatment areas","Realistic unit ranges and what the consultation deposit covers"]],
 ["Laser treatments","laser hair removal and ipl near me","Clients want to know if a device is safe for their skin tone and how many sessions it takes.",
  ["Device name and which Fitzpatrick skin types it treats safely","Expected redness or peeling days before work or travel","Single-session price next to multi-session package terms"]],
 ["Body contouring","non surgical body contouring cost","Clients compare realistic inch loss, session count, and maintenance before booking.",
  ["Who is a candidate and who gets better results from another option","How many visits it takes before visible changes show","Clear before and after photos shot in identical lighting"]]
];

const MONTHS=[
 ["Month 1","Category and five treatments","Your Google profile set to the right categories, Yelp matched, missed-call text-back for treatment hours, and five treatments you want to grow."],
 ["Month 2","Careful claims, real photos","We work those five pages with your providers' wording on downtime and side effects, and start two articles a month."],
 ["Month 3","Consultations that showed up","We read the dashboard with you, ask which inquiries became consultations and rewrite the pages that drew the wrong ones."]
];

const FIRST=[
 ["Check each claim against the FDA",`Name the product and the areas it is approved for, and say the common side effects. Start with the ${out("https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers","FDA's dermal filler guide")}.`],
 ["Have your medical director read the pages","Before anything about a treatment goes live, someone licensed should sign off."],
 ["Shoot photos the same way twice","Same wall, distance, light and face. No smoothing filter. Get written consent."],
 ["Leave reviews unbought",`No free units or peels for stars, and no hiding low ones. The ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC review guide")} is the place to check.`],
 ["Write the deposit rule in one line","Say whether it comes off the treatment price and what happens if someone reschedules."],
 ["Search your three treatments","Run our <a href=\"index.html#free-check\">free check</a> for lip filler, laser skin treatment and body contouring. See which directories sit above you."]
];

const PAGE_JS=()=>{
 const f=document.getElementById("ms-sum"),say=document.getElementById("ms-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,ticket=+f.ticket.value,margin=+f.margin.value,book=+f.book.value,rebook=+f.rebook.value;
  if(ticket<=0||margin<=0||margin>100||book<=0||book>100||rebook<0||rebook>100){
   say.innerHTML="<p>Enter a positive visit total, a margin from 1 to 100, a deposit rate from 1 to 100, and a rebooking rate from 0 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12;
  const profitPerVisit=ticket*(margin/100);
  const firstVisits=Math.ceil(cost/profitPerVisit);
  const inquiries=Math.ceil(firstVisits/(book/100));
  const yearValue=profitPerVisit*(1+(rebook/100)*2);
  const yearClients=Math.ceil(cost/yearValue);
  say.innerHTML="<p><b>"+firstVisits.toLocaleString("en-US")+(firstVisits==1?" new treatment visit":" new treatment visits")+" a month</b> to break even on initial margin alone.</p><p>That takes about "+inquiries.toLocaleString("en-US")+(inquiries==1?" inquiry":" inquiries")+" a month. Counting two rebookings a year at your rebooking rate, "+yearClients.toLocaleString("en-US")+(yearClients==1?" new client":" new clients")+" a month covers the plan over 12 months.</p>";
 };
 f.addEventListener("input",sum);
 f.addEventListener("submit",e=>e.preventDefault());
 sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),topPlan=plans.at(-1);
 const now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(topPlan),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[
  ["starter","Missed-call text-back"],
  ["starter","On-page SEO for 5 service pages"],
  ["growth","Online booking with deposits"],
  ["growth","AI receptionist for calls and texts 24/7"],
  [topPlan.id,"top 3 on Google Maps in 90 days, or the next month is free"]
 ])if(!plan(id).list.some(x=>x.includes(w)))throw Error("med-spa-seo.js: the "+id+" plan no longer lists: "+w);

 const swap=(t,list)=>list.reduce((x,[a,b])=>{
  if(!x.includes(a))throw Error("med-spa-seo.js: the shared screen no longer has: "+a);
  return x.split(a).join(b);
 },t);

 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M16 7l2.6 6.4L25 16l-6.4 2.6L16 25l-2.6-6.4L7 16l6.4-2.6z" fill="#FF9254"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#51575E"/><circle cx="16" cy="16" r="6" fill="#FAFBFB"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","med spa near me"],["roofer+near+me","med+spa+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Injectables &amp; Laser | Oakridge Aesthetic Studio"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Nurse-led injectables, laser skin treatments and body contouring. Clear consultation deposits at a <b>med spa near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Aesthetic Studio"],["oakridgeroofing.com","oakridgeaesthetics.com"],["Roofing contractor","Medical spa"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Thoughtful consultation, zero pressure, and clear downtime expectations."],
  ["How do I know if my roof needs a repair?","How much is a dermal filler consultation?"],
  ["Can a roof leak be fixed in the rain?","Who performs injectables at a med spa?"],
  ["Who do I call for a leaking roof?","Is laser treatment safe for darker skin tones?"],
  ["How long does a roof repair take?","How long before filler swelling settles?"],
  ["Summit Ridge Roofing","Summit Ridge Med Spa"],["summitridgeroofing.com/emergency","summitridgemedspa.com/injectables"],
  ["Emergency Roof Leak Repair &amp; Tarping","Dermal Fillers &amp; Neurotoxins"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Licensed clinical team offering conservative facial balancing, laser resurfacing, and clear pre-visit guidance."],
  ["Free Leak Estimate","Consultation"],["Storm Repair","Before &amp; After"]
 ]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","ms-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  if(!t.includes(clock)||!t.includes(who))throw Error("med-spa-seo.js: the shared phone screen has changed");
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const consultSms=phone("2:14","Elena Vance","2:11 PM",[[1,"Sorry we missed your call while in a treatment room. Which service are you interested in?"],[0,"Lip filler consultation before a wedding next month."],[1,"Good timing to come in early so swelling settles. We have Tuesday at 11:00 AM open, and the $75 deposit goes toward treatment."],[0,"Tuesday at 11 works. Send the deposit link."]], "Booked: Tue 11:00 AM");
 const rebookSms=phone("11:20","Jordan Kim","11:18 AM",[[1,"Hi Jordan, it has been 14 weeks since your last neurotoxin visit at Oakridge Aesthetic Studio. Ready to reserve a quick touch-up this month?"],[0,"Yes, do you have Thursday afternoons?"],[1,"Thursday at 3:30 PM is open with your same provider. Want me to hold it?"],[0,"Hold 3:30 PM please."]], "Rebooked: Thu 3:30 PM");

 const FAQ=[
  ["What does med spa SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: your profiles, five treatment pages, two articles a month and missed-call text-back. Booking with deposits and rebooking texts start on Growth. <a href="index.html#pricing">Every plan</a>.`],
  ["Do you have med spa clients?","No. You would be our first. Oakridge Aesthetic Studio, Elena Vance and Jordan Kim are made up."],
  ["Who checks the medical wording?",`You do. We draft, and your licensed provider approves. We do not give medical or legal advice.`],
  ["How long until consultations pick up?",`Plan on months. Injectable and laser searches are crowded, and profile fixes tend to show first.`],
  ["Why not one Aesthetics page?",`Someone worried about filler safety and someone asking if a laser suits their skin tone need different answers.`],
  ["Can clients pay a deposit online?","Yes, with Growth, which includes online booking with deposits."],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. The top plan has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you work with the clinic next door?","City exclusivity is part of Dominate only."],
  ["What is ours if we cancel?","Your website, domain, pages and primary ownership of your Google Business Profile."]
 ];

 const url="https://marcoseo.com/med-spa-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Med Spa SEO",serviceType:"Search engine optimization and consultation booking for medical spas and aesthetic clinics",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Paid ad spend on our top plan is extra. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which med spas have you done this for?","None yet. You would be our first med spa client. Oakridge Aesthetic Studio and every screen on this page are made-up examples. On the call, we inspect your live rankings and show which treatment pages we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","avoid promises of #1 rankings")}. Our top plan covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another aesthetic clinic in my city?","City exclusivity comes with our top plan only. Starter and Growth do not restrict nearby clinics, so ask before choosing a tier."],
  ["What do I own if I ever leave?",`Your website, your domain, your treatment pages, your photo galleries, and primary ownership of your Google Business Profile stay yours.`]
 ];

 return head("Med Spa SEO Agency for Aesthetic Clinics | MarcoSEO","Med spa SEO with careful claims: what injectable, laser and contouring pages should say, how to show photos and what a returning client is worth.","Med spa SEO for injectables, laser and contouring",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="medspa">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Med spa SEO for injectables, laser and body contouring.</h1>
        <p>MarcoSEO helps people comparing treatments find your clinic on Google, and text back calls that ring while your providers have gloves on.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ms-from">Plans from $${low} a month. <a href="#ms-cost">See what a returning client is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ms-compare ruled" aria-labelledby="ms-compare-h">
    <div class="wrap">
      <h2 id="ms-compare-h" class="rise"><span>What does each client check before paying a deposit?</span></h2>
      <p class="lead">Three treatments, three different doubts.</p>
      <div class="ms-grid3">
        ${TRACKS.map(([name,q,why,items])=>`<article class="ms-track"><h3>${name}</h3><p class="ms-q">${I("search")}<span>${q}</span></p><p class="ms-why">${why}</p><ul class="ticks">${items.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ms-first ruled" aria-labelledby="ms-first-h">
    <div class="wrap ms-split">
      <div><h2 id="ms-first-h" class="rise"><span>Get the claims right before the traffic</span></h2><p class="lead">Free. FDA and FTC pages opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ms-cost ruled" id="ms-cost" aria-labelledby="ms-cost-h">
    <div class="wrap">
      <h2 id="ms-cost-h" class="rise"><span>The second visit changes the sum</span></h2>
      <p class="lead">Use margin after product and provider pay. Plans are $${low} to $${high} a month, plus setup.</p>
      <div class="ms-cost__in">
        <form id="ms-sum" class="ms-sum" novalidate>
          <h3>Would it pay for your clinic?</h3>
          <label for="ms-p">Plan</label>
          <select id="ms-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="ms-pair">
            <div><label for="ms-t">Average initial visit total</label><span class="ms-in"><i>$</i><input id="ms-t" name="ticket" type="number" inputmode="numeric" min="1" value="650"></span></div>
            <div><label for="ms-m">Margin after product and pay</label><span class="ms-in"><input id="ms-m" name="margin" type="number" inputmode="numeric" min="1" max="100" value="60"><i>%</i></span></div>
          </div>
          <div class="ms-pair">
            <div><label for="ms-b">Inquiries booked with deposit</label><span class="ms-in"><input id="ms-b" name="book" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
            <div><label for="ms-rb">Clients who rebook in 4 months</label><span class="ms-in"><input id="ms-rb" name="rebook" type="number" inputmode="numeric" min="0" max="100" value="50"><i>%</i></span></div>
          </div>
          <div class="ms-out" id="ms-out" aria-live="polite"></div>
          <p class="ms-src">$650 visit total, 60% margin, 55% deposit rate, and 50% rebooking rate are made-up examples. Enter your own clinic numbers. Setup is spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="ms-price" aria-labelledby="ms-price-h">
          <h3 id="ms-price-h">Starter plan</h3>
          <p class="ms-price__n"><b>$${low}</b> a month</p>
          <p class="ms-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="ms-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="ms-proof ruled" aria-labelledby="ms-proof-h">
    <div class="wrap">
      <h2 id="ms-proof-h" class="rise"><span>A reply mid-treatment, and a nudge months later</span></h2>
      <p class="lead">The missed-call text is in every plan. Deposit links and rebooking texts come with Growth.</p>
      <div class="ms-screens">
        <figure><div aria-hidden="true">${consultSms}</div><figcaption><h3>Consultation inquiry while injecting</h3><p>Gives honest downtime and, on Growth, sends the deposit link.</p></figcaption></figure>
        <figure><div aria-hidden="true">${rebookSms}</div><figcaption><h3>Four-month rebooking reminder</h3><p>Reminds a past client when it may be time. Comes with Growth.</p></figcaption></figure>
      </div>
      <p class="ms-src">Oakridge Aesthetic Studio, Elena Vance, and Jordan Kim are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="ms-what ruled" aria-labelledby="ms-what-h">
    <div class="wrap">
      <h2 id="ms-what-h" class="rise"><span>Is your clinic ready?</span></h2>
      <p class="ms-big">Med spa SEO is the work of showing up when someone nearby searches for a treatment you offer.</p>
      <div class="ms-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You would take repeat clients over voucher buyers","You have your own before and after photos, with consent","Someone follows up the same day"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ms-wait">
            <li>Missed calls wait until tomorrow. Fix that first</li>
            <li>Rooms are empty Friday. Use ads</li>
            <li>Returning clients were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ms-months ruled" aria-labelledby="ms-months-h">
    <div class="wrap">
      <h2 id="ms-months-h" class="rise"><span>The first three months</span></h2>
      <p class="lead">It starts with a free 30-minute call.</p>
      <div class="ms-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ms-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Clinic owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
