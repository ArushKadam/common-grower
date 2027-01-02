// The words and layout of veterinary-seo.html. build.js passes in the shared parts of the site.
// Main searches: "veterinary seo", "vet seo", "veterinary seo agency", "local seo for vets", "pet care seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRACKS=[
 ["Urgent sick visit","vet urgent care open today","Worried pet parents who need same-day triage and honest ER rules","Species treated, triage hours, exam fee range, and when to drive straight to a 24-hour ER"],
 ["Annual vaccines","dog and cat vaccines near me","New puppy, kitten, and adult checkup visits that build multi-year loyalty","Vaccine schedule by age, parasite prevention, and clear wellness exam pricing"],
 ["Grooming and boarding","dog boarding and grooming near me","Planners booking ahead for trips, coat care, and daycare","Required Bordetella and rabies rules, suite photos, and breed-size pricing"]
];

const MONTHS=[
 ["Month 1","Google profile, tracking and core pages","We verify Veterinarian, Pet Groomer, or Pet Boarding categories, turn on missed-call text-back while teams are in exam rooms, and rewrite your top five service pages."],
 ["Month 2","Urgent care, wellness and grooming pages","We separate sick-pet triage, puppy and kitten vaccine plans, and boarding or grooming requirements onto dedicated pages with clear fees."],
 ["Month 3","Vaccine reminders, reviews and Map fixes","We review call logs, tighten pages near page one, and turn on annual vaccine and grooming reminder texts."]
];

const FIRST=[
 ["Search all three pet-care tracks",`Use our <a href="index.html#free-check">free check</a> for urgent sick visits, annual vaccines, and grooming or boarding in your town.`],
 ["Link preventive guides to CDC healthy-pet facts",`Write clear pages on zoonotic hygiene, ticks, and household pet care backed by ${out("https://www.cdc.gov/healthy-pets/about/index.html","CDC Healthy Pets, Healthy People")} guidance rather than recycled articles.`],
 ["Put urgent triage vs 24-hour ER rules at the top","Tell worried owners which symptoms you can see today (vomiting, ear infection, limping) and which need an emergency hospital right now."],
 ["Publish your boarding vaccine checklist plainly","List exact lead times for Bordetella, rabies, and DHPP so owners do not show up at drop-off with expired records."],
 ["Separate dogs, cats, and exotics on their own lines","Cat owners look for quiet fear-free handling, and exotic owners need to know right away whether you treat rabbits, birds, or reptiles."],
 ["Text back missed exam-room calls right away","A quick text asking the pet's species, age, and main symptom keeps a worried owner from calling three clinics in a row."]
];

const PAGE_JS=()=>{
 const f=document.getElementById("vt-sum"),say=document.getElementById("vt-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,visit=+f.visit.value,perYear=+f.peryear.value,years=+f.years.value,rate=+f.rate.value;
  if(visit<=0||perYear<=0||years<=0||rate<=0||rate>100){
   say.innerHTML="<p>Enter a positive visit profit, visits per year, years as a client, and booking rate from 1 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12;
  const yearProfit=visit*perYear;
  const lifeProfit=yearProfit*years;
  const yearFamilies=Math.ceil(cost/yearProfit);
  const lifeFamilies=Math.ceil(cost/lifeProfit);
  const calls=Math.ceil(yearFamilies/(rate/100));
  say.innerHTML="<p><b>"+yearFamilies.toLocaleString("en-US")+(yearFamilies==1?" new pet family":" new pet families")+" a month</b> covers the plan on first-year profit ($"+Math.round(yearProfit).toLocaleString("en-US")+"/yr).</p><p>That takes about "+calls.toLocaleString("en-US")+(calls==1?" inquiry":" inquiries")+" a month. Over a "+years+"-year stay ($"+Math.round(lifeProfit).toLocaleString("en-US")+" lifetime profit), "+lifeFamilies.toLocaleString("en-US")+(lifeFamilies==1?" family":" families")+" a month pays for it.</p>";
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
  ["growth","Maintenance reminders"],
  ["growth","Online booking with deposits"],
  [topPlan.id,"top 3 on Google Maps in 90 days, or the next month is free"]
 ])if(!plan(id).list.some(x=>x.includes(w)))throw Error("veterinary-seo.js: the "+id+" plan no longer lists: "+w);

 const swap=(t,list)=>list.reduce((x,[a,b])=>{
  if(!x.includes(a))throw Error("veterinary-seo.js: the shared screen no longer has: "+a);
  return x.split(a).join(b);
 },t);

 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><circle cx="11" cy="12" r="2.2" fill="#FF9254"/><circle cx="16" cy="10" r="2.2" fill="#FF9254"/><circle cx="21" cy="12" r="2.2" fill="#FF9254"/><path d="M16 14.5c3.5 0 5.5 2.5 5.5 5 0 2-1.8 3-3.5 2.5-.8-.2-1.4-.5-2-.5s-1.2.3-2 .5c-1.7.5-3.5-.5-3.5-2.5 0-2.5 2-5 5.5-5z" fill="#FF9254"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#51575E"/><path d="M11 16h10M16 11v10" stroke="#FAFBFB" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","vet near me"],["roofer+near+me","vet+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Veterinary Care &amp; Vaccines | Oakridge Animal Clinic"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Same-day sick pet visits, annual vaccines and gentle dental care from a <b>vet near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Animal Clinic"],["oakridgeroofing.com","oakridgeanimalclinic.com"],["Roofing contractor","Veterinarian"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Got our dog in the same day for an ear infection and explained every medication price up front."],
  ["How do I know if my roof needs a repair?","When should I book a vet vs an emergency ER?"],
  ["Can a roof leak be fixed in the rain?","What vaccines do puppies and kittens need?"],
  ["Who do I call for a leaking roof?","How much is a dog or cat wellness exam?"],
  ["How long does a roof repair take?","What vaccines are required for boarding or grooming?"],
  ["Summit Ridge Roofing","Summit Ridge Pet Care"],["summitridgeroofing.com/emergency","summitridgepetcare.com/boarding"],
  ["Emergency Roof Leak Repair &amp; Tarping","Full-Service Grooming &amp; Dog Boarding"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Quiet small-dog suites, breed-specific grooming, and clear vaccine check-in rules."],
  ["Free Leak Estimate","Book Wellness"],["Storm Repair","Boarding Rules"]
 ]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","vt-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{
  const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  if(!t.includes(clock)||!t.includes(who))throw Error("veterinary-seo.js: the shared phone screen has changed");
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom;
 };
 const urgentSms=phone("10:12","Hannah Gomez","10:09 AM",[[1,"Sorry we missed your call while in an exam room at Oakridge Animal Clinic. Is this for an urgent sick pet, vaccines, or grooming?"],[0,"Our lab is limping on his front paw since this morning."],[1,"If he is alert and breathing normally, we have a 1:30 PM urgent slot open today. Want me to hold it?"],[0,"Yes, 1:30 PM please."]], "Booked: Today 1:30 PM");
 const recallSms=phone("2:45","Samir Ali","2:42 PM",[[1,"Hi Samir, Pepper is due for annual rabies and Bordetella boosters this month. Want us to send open morning times?"],[0,"Yes, Friday morning works great."],[1,"Friday at 9:15 AM is saved for Pepper. Bring any boarding forms if you need copies."],[0,"Thanks so much."]], "Booked: Fri 9:15 AM");

 const FAQ=[
  ["How much does veterinary and pet care SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} for Google and Yelp profile cleanup, five core service pages, two articles a month, and missed-call text-back. Annual reminder texts and booking deposits come with Growth.`],
  ["How long does veterinary SEO take to bring new pet families?",`Plan on months. Updates to your Google Business Profile and triage hours can improve local calls sooner, while competitive vaccine, surgery, and boarding pages take longer.`],
  ["Should urgent sick visits, vaccines, and grooming share one page?",`No. An owner with a sick dog today, a family adopting a new puppy, and a traveler booking boarding need separate pages with different details.`],
  ["Can mobile vets and groomers use local SEO without a storefront?",`Yes. Google lets mobile businesses hide a street address and list the towns you serve instead, while still collecting reviews and showing up in local results.`],
  ["Should a clinic run Google Ads or SEO first?",`If you have open exam or grooming slots next week, run ads paired with missed-call text-back. Build SEO alongside ads so recurring wellness and boarding families find you without paying per click.`],
  ["Can you guarantee first place on Google for vet or grooming searches?",`No. Nobody controls Google rankings. Our top plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your invoice, not a claim that we control Google.`]
 ];

 const url="https://marcoseo.com/veterinary-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Veterinary and Pet Care SEO",serviceType:"Search engine optimization and client follow-up for veterinarians, groomers and pet care businesses",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Paid ad spend on our top plan is extra. <a href="index.html#pricing">Every plan and full feature list</a> is posted openly on our home page.`],
  ["Which veterinary clinics or groomers have you done this for?","None yet. You would be our first veterinary or pet care client. Oakridge Animal Clinic and every screen on this page are made-up examples. On our call, we check your live Map rankings and show what we would fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central advises business owners to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","avoid promises of #1 rankings")}. Our top plan covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another vet or groomer in my town?","City exclusivity comes with our top plan only. Starter and Growth do not exclude nearby competitors, so ask before selecting a plan."],
  ["What do I own if I leave?",`Your website, your domain, your service pages, and primary ownership of your Google Business Profile remain yours.`]
 ];

 return head("Veterinary & Pet Care SEO | MarcoSEO","Veterinary, grooming and boarding SEO that turns urgent sick visits, annual vaccines and boarding searches into booked families. See 3-track tables and lifetime visit math.","Veterinary and pet care SEO for booked visits",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="vet">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Veterinary and pet care SEO for clinics that want booked visits.</h1>
        <p>MarcoSEO helps animal hospitals, mobile vets, groomers and boarding facilities show up on Google Maps, local search and ChatGPT when a pet gets sick, needs vaccines or needs a trusted place to stay, then texts callers back while your team is in an exam room.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="vt-from">Plans from $${low} a month. <a href="#vt-cost">See what it has to earn</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="vt-what ruled" aria-labelledby="vt-what-h">
    <div class="wrap">
      <h2 id="vt-what-h" class="rise"><span>What is veterinary and pet care SEO?</span></h2>
      <p class="vt-big">It is the work that puts your clinic, grooming salon, or boarding kennel in front of local pet parents searching for urgent sick care, annual vaccines, and safe overnight stays.</p>
      <div class="vt-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have exam, grooming, or boarding capacity you want filled steadily","You state species treated, triage hours, and vaccine rules clearly","You want long-term pet families rather than one-off coupon hunters"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="vt-wait">
            <li>Your clinic is already turning away urgent calls every morning. Add staff before marketing</li>
            <li>You need boarding kennels filled for a holiday next week. Use search ads, not SEO alone</li>
            <li>Your Google profile has fewer than 15 reviews. Send direct links to happy pet parents first</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="vt-tracks ruled" aria-labelledby="vt-tracks-h">
    <div class="wrap">
      <h2 id="vt-tracks-h" class="rise"><span>Urgent sick visits vs vaccines vs grooming and boarding</span></h2>
      <p class="lead">Each pet-care search carries different urgency and booking rules. Give each track its own page and follow-up path.</p>
      <div class="vt-table" role="table" aria-label="Three veterinary and pet care tracks">
        <div class="vt-row vt-row--h" role="row"><span role="columnheader">Track</span><span role="columnheader">Sample search</span><span role="columnheader">What pet parents check</span><span role="columnheader">Page essentials</span></div>
        ${TRACKS.map(([n,q,w,e])=>`<div class="vt-row" role="row"><div role="rowheader"><h3>${n}</h3></div><p role="cell"><em aria-hidden="true">Sample search</em><span class="vt-q">${I("search")}<span>${q}</span></span></p><p role="cell"><em aria-hidden="true">What pet parents check</em>${w}</p><p role="cell"><em aria-hidden="true">Page essentials</em>${e}</p></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="vt-months ruled" aria-labelledby="vt-months-h">
    <div class="wrap">
      <h2 id="vt-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Clear monthly work shaped around exam rooms, vaccine seasons, and boarding calendars.</p>
      <div class="vt-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="vt-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="vt-proof ruled" aria-labelledby="vt-proof-h">
    <div class="wrap">
      <h2 id="vt-proof-h" class="rise"><span>Catch urgent calls and automate annual reminders</span></h2>
      <p class="lead">Front desks get slammed during morning check-ins. An immediate text keeps a worried owner with you, and yearly reminders bring vaccine and grooming families back automatically.</p>
      <div class="vt-screens">
        <figure><div aria-hidden="true">${urgentSms}</div><figcaption><h3>Urgent visit caught during morning exams</h3><p>Checks basic alertness and books the afternoon triage slot before they dial another clinic.</p></figcaption></figure>
        <figure><div aria-hidden="true">${recallSms}</div><figcaption><h3>Annual vaccine reminder text</h3><p>Keeps boosters and boarding paperwork up to date without manual front-desk calls.</p></figcaption></figure>
      </div>
      <p class="vt-src">Oakridge Animal Clinic, Hannah Gomez, and Samir Ali are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="vt-first ruled" aria-labelledby="vt-first-h">
    <div class="wrap vt-split">
      <div><h2 id="vt-first-h" class="rise"><span>Six free things before you pay anyone</span></h2><p class="lead">All free. External CDC guidance verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="vt-cost ruled" id="vt-cost" aria-labelledby="vt-cost-h">
    <div class="wrap">
      <h2 id="vt-cost-h" class="rise"><span>Pet-parent lifetime visit calculator</span></h2>
      <p class="lead">Our veterinary and pet care SEO plans run from $${low} to $${high} a month, plus setup. Look at both first-year cash flow and multi-year family value.</p>
      <div class="vt-cost__in">
        <form id="vt-sum" class="vt-sum" novalidate>
          <h3>Would it pay for your clinic?</h3>
          <label for="vt-p">Plan</label>
          <select id="vt-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="vt-pair">
            <div><label for="vt-v">Profit per visit</label><span class="vt-in"><i>$</i><input id="vt-v" name="visit" type="number" inputmode="numeric" min="1" value="85"></span></div>
            <div><label for="vt-py">Visits per pet per year</label><span class="vt-in"><input id="vt-py" name="peryear" type="number" inputmode="numeric" min="1" value="3"></span></div>
          </div>
          <div class="vt-pair">
            <div><label for="vt-y">Years a pet family stays</label><span class="vt-in"><input id="vt-y" name="years" type="number" inputmode="numeric" min="1" value="5"></span></div>
            <div><label for="vt-r">Inquiries that book a visit</label><span class="vt-in"><input id="vt-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="65"><i>%</i></span></div>
          </div>
          <div class="vt-out" id="vt-out" aria-live="polite"></div>
          <p class="vt-src">$85 visit profit, 3 visits a year, 5-year stay, and 65% booking rate are made-up examples. Enter your own clinic or salon numbers. Setup is spread over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="vt-price" aria-labelledby="vt-price-h">
          <h3 id="vt-price-h">Starter plan</h3>
          <p class="vt-price__n"><b>$${low}</b> a month</p>
          <p class="vt-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="vt-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="vt-ask ruled" aria-labelledby="vt-ask-h">
    <div class="wrap">
      <h2 id="vt-ask-h" class="rise"><span>Ask every veterinary SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from veterinary and pet care owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
