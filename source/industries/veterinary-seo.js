// The words and layout of veterinary-seo.html. build.js passes in the shared parts of the site.
// Main searches: "veterinary seo", "vet seo", "veterinary seo agency", "local seo for vets", "pet care seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const TRACKS=[
 ["Urgent sick visit","vet urgent care open today","Worried pet parents who need same-day triage and honest ER rules","Species treated, triage hours, exam fee range, and when to drive straight to a 24-hour ER"],
 ["Annual vaccines","dog and cat vaccines near me","New puppy, kitten, and adult checkup visits that build multi-year loyalty","Vaccine schedule by age, parasite prevention, and clear wellness exam pricing"],
 ["Grooming and boarding","dog boarding and grooming near me","Planners booking ahead for trips, coat care, and daycare","Required Bordetella and rabies rules, suite photos, and breed-size pricing"]
];

const MONTHS=[
 ["Month 1","Who you treat, and when","The right category for a vet, groomer or boarding business, your species and hours, missed-call text-back and five services."],
 ["Month 2","Sick, well and staying over","We work those five pages with fees and vaccine rules your team confirms, and start two articles a month."],
 ["Month 3","Families who came back","We look at the dashboard with you and ask which new callers booked a second visit."]
];

const FIRST=[
 ["Say what you cannot treat","List the symptoms you see the same day, and the ones that need an emergency hospital now, with its number. This one protects animals."],
 ["Publish your vaccine rules for boarding","Bordetella, rabies and DHPP, and how many days ahead. It saves a turned-away drop-off."],
 ["Name your species","Dogs, cats, rabbits, birds, reptiles. Cat owners also want to know about quiet handling."],
 ["Use a public health source for home care",`${out("https://www.cdc.gov/healthy-pets/about/index.html","CDC's Healthy Pets, Healthy People pages")} cover germs that pass between pets and people.`],
 ["Look up your own services","Run our <a href=\"index.html#free-check\">free check</a> for sick visits, vaccines, and grooming or boarding."],
 ["Text back between exams","Ask species, age and the main problem."]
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
  ["What does veterinary and pet care SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five service pages, two articles a month and missed-call text-back. Yearly reminder texts and booking deposits come with Growth. <a href="index.html#pricing">Every plan</a>.`],
  ["Have you worked with a clinic or groomer?","No. You would be our first in pet care. Oakridge Animal Clinic and the pet owners shown are made up."],
  ["Can a text reply give medical advice?",`It should not. It asks a few questions, points to an emergency hospital when needed and gets your staff to call.`],
  ["How long before new families call?",`Plan on months. Correct hours and categories can help sooner than new pages.`],
  ["Can grooming and vet care share a page?",`Better not. The worry and the price are different.`],
  ["I am mobile, with no storefront. Can I show up?",`Yes. Hide the street address and list the towns you serve.`],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. The top plan has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you also work with the clinic nearby?","City exclusivity is part of Dominate only."],
  ["What do we keep if we stop?","Your website, domain, pages and primary ownership of your Google Business Profile."]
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

 return head("Veterinary & Pet Care SEO | MarcoSEO","SEO for vets, groomers and boarding: pages for sick visits, vaccines and overnight stays, what to tell worried owners and what a family is worth.","Vet and pet care SEO, from sick visits to boarding",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("ind")+`
<main id="main" class="vet">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Veterinary and pet care SEO, from sick visits to boarding.</h1>
        <p>MarcoSEO helps pet owners nearby find your clinic, salon or kennel on Google, and text back calls that ring while you are with an animal.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="vt-from">Plans from $${low} a month. <a href="#vt-cost">See what a pet family is worth</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="vt-tracks ruled" aria-labelledby="vt-tracks-h">
    <div class="wrap">
      <h2 id="vt-tracks-h" class="rise"><span>A sick dog, a puppy shot and a week away</span></h2>
      <p class="lead">Three owners in three moods. Each needs a page.</p>
      <div class="vt-table" role="table" aria-label="Three veterinary and pet care tracks">
        <div class="vt-row vt-row--h" role="row"><span role="columnheader">Track</span><span role="columnheader">Sample search</span><span role="columnheader">What pet parents check</span><span role="columnheader">Page essentials</span></div>
        ${TRACKS.map(([n,q,w,e])=>`<div class="vt-row" role="row"><div role="rowheader"><h3>${n}</h3></div><p role="cell"><em aria-hidden="true">Sample search</em><span class="vt-q">${I("search")}<span>${q}</span></span></p><p role="cell"><em aria-hidden="true">What pet parents check</em>${w}</p><p role="cell"><em aria-hidden="true">Page essentials</em>${e}</p></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="vt-proof ruled" aria-labelledby="vt-proof-h">
    <div class="wrap">
      <h2 id="vt-proof-h" class="rise"><span>The morning rush, and next year's booster</span></h2>
      <p class="lead">A text covers the missed call on every plan. Yearly reminders come with Growth.</p>
      <div class="vt-screens">
        <figure><div aria-hidden="true">${urgentSms}</div><figcaption><h3>Urgent visit caught during morning exams</h3><p>Asks whether the pet is alert, then offers a time. A person decides if it is an emergency.</p></figcaption></figure>
        <figure><div aria-hidden="true">${recallSms}</div><figcaption><h3>Annual vaccine reminder text</h3><p>Reminds owners when boosters are due. Comes with Growth.</p></figcaption></figure>
      </div>
      <p class="vt-src">Oakridge Animal Clinic, Hannah Gomez, and Samir Ali are made-up examples showing how our follow-up works.</p>
    </div>
  </section>

  <section class="vt-cost ruled" id="vt-cost" aria-labelledby="vt-cost-h">
    <div class="wrap">
      <h2 id="vt-cost-h" class="rise"><span>One family, years of visits</span></h2>
      <p class="lead">Count the first year and the years after. Our plans are $${low} to $${high} a month, plus setup.</p>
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

  <section class="vt-first ruled" aria-labelledby="vt-first-h">
    <div class="wrap vt-split">
      <div><h2 id="vt-first-h" class="rise"><span>Six things worried owners need from your site</span></h2><p class="lead">Free. CDC page opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="vt-what ruled" aria-labelledby="vt-what-h">
    <div class="wrap">
      <h2 id="vt-what-h" class="rise"><span>Should you take this on now?</span></h2>
      <p class="vt-big">Vet and pet care SEO is the work of being found when an owner nearby searches for care, shots, grooming or a place to board.</p>
      <div class="vt-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You have exam, grooming or kennel space to fill","You can state species, hours and vaccine rules","You want families who stay"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="vt-wait">
            <li>You already turn sick pets away. Hire before you market</li>
            <li>Kennels are empty for next week's holiday. Use ads</li>
            <li>Happy owners were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="vt-months ruled" aria-labelledby="vt-months-h">
    <div class="wrap">
      <h2 id="vt-months-h" class="rise"><span>Our first ninety days</span></h2>
      <p class="lead">After a free 30-minute call.</p>
      <div class="vt-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="vt-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Clinic, salon and kennel owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("ind").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
