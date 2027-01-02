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
 ["Month 1","Google profile, tracking and top pages","We verify your Medical Spa profile categories, enable missed-call text-back for treatment room hours, and rewrite your top five service pages around injectables, laser skin treatments, and body contouring."],
 ["Month 2","Treatment, safety and local proof pages","We publish dedicated pages for each core device and filler service, add clear pre-care and downtime answers, and build local proof for the neighborhoods your clients drive from."],
 ["Month 3","Deposits, rebooking and review fixes","We audit consultation inquiries, tighten pages near page one, and build compliant post-visit review and 4-month rebooking reminders."]
];

const FIRST=[
 ["Test your three core treatment searches",`Use our <a href="index.html#free-check">free check</a> for lip filler, laser skin treatments, and body contouring in your city. See where directories outrank your own clinic site.`],
 ["Name your dermal fillers and keep claims within FDA rules",`List the exact product names and cleared areas, and state common side effects plainly. Review the ${out("https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers","FDA dermal fillers guide")} so your page avoids exaggerated or off-label claims.`],
 ["Keep reviews honest under FTC rules",`Never trade free tox units, peels, or gift cards for a five-star review, and never filter out lower ratings. Follow the ${out("https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms","FTC online customer reviews guide")}.`],
 ["Standardize your before and after photos","Use the same wall, distance, expression, and lighting before and after treatment. Unretouched photos build trust faster than heavy filters."],
 ["Put consultation deposits in plain sight","Say clearly whether the consultation fee applies toward same-day treatment and how rescheduling works."],
 ["Text back calls missed inside treatment rooms","An injector with gloves on cannot pick up the desk phone. Send an immediate text asking which treatment they want and whether they are booking a consultation."]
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
  ["How much does med spa SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} for profile optimization, five core treatment pages, two articles a month, and missed-call text-back. Online booking with deposits and rebooking texts come with Growth.`],
  ["How long does med spa SEO take to bring consultations?",`Plan on months. Updates to your Google Business Profile can lift local Map visibility sooner, while competitive injectable and laser keywords often take several months.`],
  ["Do injectables, laser treatments, and body contouring need separate pages?",`Yes. A client checking filler safety, a client checking laser skin-tone suitability, and a client pricing body contouring ask different questions and expect different proof.`],
  ["How should a med spa show before and after photos and FDA filler details?",`Name the specific FDA-approved filler and cleared areas, disclose common swelling or bruising risks plainly, and shoot before and after photos in matching lighting without smoothing filters.`],
  ["Can we collect consultation deposits when clients book online?",`Yes. Our Growth plan includes online booking with deposits, so late-night inquiries lock in a real consultation slot instead of leaving no-shows on your calendar.`],
  ["Can you guarantee first place on Google for med spa searches?",`No. Nobody controls Google rankings. Our top plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]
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

 return head("Med Spa SEO Agency for Aesthetic Clinics | MarcoSEO","Med spa SEO that turns injectable, laser and body contouring searches into deposited consultations. See page comparisons, FDA filler guidance and rebooking math.","Med spa SEO for clinics that want booked consultations",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="medspa">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Med spa SEO for clinics that want booked consultations.</h1>
        <p>MarcoSEO helps medical spas and aesthetic clinics show up on Google Maps, local search and ChatGPT when clients compare injectables, laser treatments or body contouring, then replies by text while your providers are in treatment rooms.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="ms-from">Plans from $${low} a month. <a href="#ms-cost">See what it has to earn</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="ms-what ruled" aria-labelledby="ms-what-h">
    <div class="wrap">
      <h2 id="ms-what-h" class="rise"><span>What is med spa SEO?</span></h2>
      <p class="ms-big">Med spa SEO is the work that puts your clinic in front of nearby clients comparing dermal fillers, laser skin treatments, and body contouring, without paying third-party deal sites a cut of your margin.</p>
      <div class="ms-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want repeat consultation clients instead of discount-voucher shoppers","You have unretouched before and after photos from real patients","Your team collects deposits and follows up within minutes"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="ms-wait">
            <li>Missed consultation calls sit unreturned until the next day. Fix follow-up first</li>
            <li>You need new rooms filled this Friday. Start with paid ads, not SEO alone</li>
            <li>Your Google profile has fewer than 15 genuine reviews. Ask happy rebooking clients first</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="ms-compare ruled" aria-labelledby="ms-compare-h">
    <div class="wrap">
      <h2 id="ms-compare-h" class="rise"><span>Injectables vs laser vs body contouring pages</span></h2>
      <p class="lead">Do not lump three distinct buyer mindsets onto one Aesthetics page. Give each track its own page with the facts clients check before paying a deposit.</p>
      <div class="ms-grid3">
        ${TRACKS.map(([name,q,why,items])=>`<article class="ms-track"><h3>${name}</h3><p class="ms-q">${I("search")}<span>${q}</span></p><p class="ms-why">${why}</p><ul class="ticks">${items.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ms-months ruled" aria-labelledby="ms-months-h">
    <div class="wrap">
      <h2 id="ms-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Steady work focused on clinical trust, clear consultation deposits, and repeat visits.</p>
      <div class="ms-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="ms-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="ms-proof ruled" aria-labelledby="ms-proof-h">
    <div class="wrap">
      <h2 id="ms-proof-h" class="rise"><span>Safe claims, honest photos, and deposit follow-up</span></h2>
      <p class="lead">Clear FDA filler disclosures and unretouched photos earn more consultations than hype, and fast text replies lock in the deposit before a client messages another clinic.</p>
      <div class="ms-screens">
        <figure><div aria-hidden="true">${consultSms}</div><figcaption><h3>Consultation inquiry while injecting</h3><p>Shares realistic downtime timing and sends the deposit link right away.</p></figcaption></figure>
        <figure><div aria-hidden="true">${rebookSms}</div><figcaption><h3>Four-month rebooking reminder</h3><p>Brings returning injectable clients back onto the calendar without new ad spend.</p></figcaption></figure>
      </div>
      <p class="ms-src">Oakridge Aesthetic Studio, Elena Vance, and Jordan Kim are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="ms-first ruled" aria-labelledby="ms-first-h">
    <div class="wrap ms-split">
      <div><h2 id="ms-first-h" class="rise"><span>Six free things before you pay anyone</span></h2><p class="lead">All free. FDA dermal filler and FTC review links verified on January 2, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="ms-cost ruled" id="ms-cost" aria-labelledby="ms-cost-h">
    <div class="wrap">
      <h2 id="ms-cost-h" class="rise"><span>Consultation-deposit and rebooking calculator</span></h2>
      <p class="lead">Our med spa SEO plans run from $${low} to $${high} a month, plus setup. Calculate break-even using your gross margin after product and provider pay, not top-line ticket price.</p>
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

  <section class="ms-ask ruled" aria-labelledby="ms-ask-h">
    <div class="wrap">
      <h2 id="ms-ask-h" class="rise"><span>Ask every med spa SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from med spa owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
