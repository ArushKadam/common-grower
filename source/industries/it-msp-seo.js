// The words and layout of it-msp-seo.html. build.js passes in the shared parts of the site.
// Main searches: "it support seo", "msp seo", "managed service provider seo", "local it services seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["managed it services near me","The freelancer can no longer keep up","An office that grew wants a monthly price and a response time.",["Your smallest seat count and what a seat covers","Remote answer time against on-site","Industries you already support"]],
 ["co managed it services near me","One IT person, too much to do","They want help, and their manager wants to keep the job.",["Who does what between your team and theirs","A shared ticket queue and who escalates","Patching, backups and Microsoft 365"]],
 ["hipaa or cmmc it compliance near me","An audit is coming","A clinic, a defense supplier or an accounting office needs facts.",["The controls you run, and no badge you have not earned","Multi-factor sign-in, endpoint tools, backup tests and logs","Which senior engineer is responsible"]],
 ["business cybersecurity assessment near me","A scare last week","A phishing email or a vendor breach. They want a calm look.",["What the review covers","The public guidance you follow","What happens to the gaps you find"]]];

const TRUST=[
 ["Honest compliance scope without overstated badges","Name which controls you actually operate for HIPAA, SOC 2 readiness or CMMC preparation, and never display a certification seal your firm has not earned."],
 ["Primary cyber guidance grounded in CISA","Link baseline hardening articles (MFA, patching, backups and incident response) to CISA's small-business guidance instead of recycled fear copy."],
 ["Clear helpdesk triage and escalation times","Spell out how fast a real technician picks up, what remote vs on-site dispatch covers, and how urgent outages escalate."],
 ["Verifiable local office and engineer presence","Show your real commercial office address on Google Business Profile, regional driving radius and actual local staff rather than a virtual suite."],
 ["Industry-specific workflow pages","Write dedicated pages for the line-of-business software you already support in medical clinics, law firms, manufacturers or CPA offices."],
 ["Principal-owned Google profile with B2B reviews","Keep primary ownership of your Google Business Profile on your company account and ask operations managers for honest reviews after smooth onboarding."]
];

const MONTHS=[
 ["Month 1","Business buyers, not laptop repairs","We fix the category and wording on your Google profile, match Yelp, turn on missed-call text-back and choose five business services."],
 ["Month 2","Proof on each page","We work those pages with your response times, industries and controls, and start two articles a month."],
 ["Month 3","Who booked a discovery call?","We read the dashboard with you and ask which callers were businesses of the size you serve."]];

const PAGE_JS=()=>{
 const checks=[...document.querySelectorAll(".it-chk input[type=checkbox]")],score=document.getElementById("it-chk-score");
 if(checks.length&&score){
  const upd=()=>{
   const n=checks.filter(c=>c.checked).length;
   score.textContent=n+" of "+checks.length+" trust signals checked on your site";
  };
  checks.forEach(c=>c.addEventListener("change",upd));upd();
 }
 const f=document.getElementById("it-sum"),say=document.getElementById("it-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,seatFee=+f.seat.value,seats=+f.seats.value,margin=+f.margin.value,rate=+f.rate.value;
  if(!(seatFee>0)||!(seats>0)||!(margin>0&&margin<=100)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter positive seat fee and seats, plus margin and close rate from 1 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12,clientMrr=seatFee*seats,clientGross=clientMrr*(margin/100);
  const clients=Math.ceil(cost/clientGross),calls=Math.ceil(clients/(rate/100));
  say.innerHTML="<p><b>"+clients.toLocaleString("en-US")+(clients==1?" new managed client":" new managed clients")+"</b> ($"+Math.round(clientMrr).toLocaleString("en-US")+" MRR each) covers the plan.</p><p>At $"+Math.round(clientGross).toLocaleString("en-US")+" monthly gross profit per client, that takes about "+calls.toLocaleString("en-US")+" qualified discovery "+(calls==1?"call":"calls")+" total at your close rate.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("it-msp-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does MSP and IT service SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five business pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Which MSPs are your clients?","None yet. You would be our first. Oakridge Managed IT and Taylor Brooks are made up."],
  ["How do we stop home PC repair calls?",`Use Computer support and services or Computer security service as the main category, drop screen-repair wording and print your seat minimum.`],
  ["How long until contract leads?",`Plan on months. Buyers compare a few providers slowly, and these pages take time.`],
  ["Engineers are free now. What is faster?","Search ads aimed at businesses, with home repair terms blocked, while pages build."],
  ["What goes on a co-managed page?",`That you back up their IT person: shared monitoring and tickets, after-hours patching, Microsoft 365 rules and holiday cover.`],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you take a competing MSP nearby?","City exclusivity is part of Dominate only."],
  ["What do we keep?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/it-msp-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"IT and MSP SEO",serviceType:"Search engine optimization and B2B lead follow-up for IT service providers and managed service providers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("it-msp-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><rect x="9" y="10" width="14" height="5" rx="1.5" fill="#FF9254"/><rect x="9" y="17" width="14" height="5" rx="1.5" fill="#FAFBFB"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M10 16h12M16 10v12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","managed it services near me"],["roofer+near+me","managed+it+services+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Managed IT &amp; Co-Managed Support | Oakridge Managed IT"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Local helpdesk, Microsoft 365 security and <b>managed IT services near</b> you for teams of 15 to 150 seats."],
  ["Oakridge Roofing Co.","Oakridge Managed IT"],["oakridgeroofing.com","oakridgemanagedit.com"],["Roofing contractor","Computer support and services"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Moved 45 staff off legacy servers without a single morning of downtime."],
  ["How do I know if my roof needs a repair?","How much do managed IT services cost per user?"],["Can a roof leak be fixed in the rain?","What is co-managed IT support?"],["Who do I call for a leaking roof?","How fast should an MSP respond to urgent tickets?"],["How long does a roof repair take?","How do I switch IT providers safely?"],
  ["Summit Ridge Roofing","Summit Ridge Networks"],["summitridgeroofing.com/emergency","summitridgenetworks.com/msp"],
  ["Emergency Roof Leak Repair &amp; Tarping","Business IT &amp; Cybersecurity Support"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Endpoint protection, backup testing and local on-site engineering for regional offices."],
  ["Free Leak Estimate","Request Review"],["Storm Repair","Co-Managed IT"]]);

 const aeoScreen=swap(shots.aeo,[
  [favs[0],fav1],
  ["My roof is leaking. Who should I call in my town?","We have 35 employees in Oakridge and need a new managed IT provider with HIPAA experience. Who should we talk to?"],
  ["Oakridge Roofing Co.","Oakridge Managed IT."],["oakridgeroofing.com","oakridgemanagedit.com"],
  ["They are local, they repair leaks, and you can book online.","They support 15-to-150 seat regional offices, publish clear response SLAs and work with healthcare and accounting teams."],
  ["Before you call:","Before the intro call:"],
  ["Take a few photos of the leak","Count active user seats and office locations"],["Put a bucket under it","List any compliance rules your team follows"]]);

 const followScreen=swap(shots.follow.replace("shot--night","it-phone"),[
  ["9:48","1:34"],["9:47 PM","1:32 PM"],[">NM<",">TB<"],["Nathan Miller","Taylor Brooks"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-in">Hi, our 30-person dental group is reviewing MSPs for next quarter. Do you handle local support?</p>'],
  ["Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.","Sorry we missed your ring during an onboarding. Yes, we support multi-site dental groups. Want tomorrow at 2:00 PM for a 20-minute intro?"],
  ["8 works. Thank you!","2:00 PM works. Thanks."],["Booked for 8:00 AM","Booked: Tomorrow 2:00 PM"]]);

 return head("IT & MSP SEO for Managed Service Providers | MarcoSEO","MSP SEO for monthly contracts: what business buyers check before calling, a page for each need and how one new client compares with the fee.","MSP and IT SEO that shows proof first",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("itmsp")+`
<main id="main" class="itmsp">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>MSP and IT SEO for buyers who check before they call.</h1>
        <p>MarcoSEO helps office managers searching for IT support find your firm on Google, and text back a missed call while your engineers are busy.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="it-from">Plans from $${low} a month. <a href="#it-cost">See how one client covers it</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="it-trust ruled" aria-labelledby="it-trust-h">
    <div class="wrap it-split">
      <div>
        <h2 id="it-trust-h" class="rise"><span>What does your site prove today?</span></h2>
        <p class="lead">Tick what a careful buyer could check. Source opened on January 1, 2027.</p>
        <p class="it-chkscore" id="it-chk-score" aria-live="polite">0 of 6 trust signals checked on your site</p>
        <p class="it-src">Ground baseline security guidance in primary public references such as ${out("https://www.cisa.gov/cyber-guidance-small-businesses","CISA Cyber Guidance for Small Businesses")} rather than vague scare claims.</p>
      </div>
      <ul class="it-chk">
        ${TRUST.map(([t,d],i)=>`<li><label><input type="checkbox" id="it-c-${i}"><span><b>${t}</b><small>${d}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="it-calls ruled" aria-labelledby="it-calls-h">
    <div class="wrap">
      <h2 id="it-calls-h" class="rise"><span>Four things that send an office looking</span></h2>
      <p class="lead">An operations director does not read one long IT services list.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="it-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="it-cost ruled" id="it-cost" aria-labelledby="it-cost-h">
    <div class="wrap">
      <h2 id="it-cost-h" class="rise"><span>One contract against the monthly fee</span></h2>
      <p class="lead">Use seats, fee and margin. Our plans are $${low} to $${high} a month, plus setup.</p>
      <div class="it-cost__in">
        <form id="it-sum" class="it-sum" novalidate>
          <h3>Your typical contract</h3>
          <label for="it-p">Plan</label>
          <select id="it-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="it-pair">
            <div><label for="it-sf">Monthly fee per seat</label><span class="it-in"><i>$</i><input id="it-sf" name="seat" type="number" inputmode="numeric" min="1" value="145"></span></div>
            <div><label for="it-st">Avg seats per business client</label><span class="it-in"><input id="it-st" name="seats" type="number" inputmode="numeric" min="1" value="25"><i>seats</i></span></div>
            <div><label for="it-mg">Gross margin on seats</label><span class="it-in"><input id="it-mg" name="margin" type="number" inputmode="numeric" min="1" max="100" value="55"><i>%</i></span></div>
            <div><label for="it-rt">Discovery calls you close</label><span class="it-in"><input id="it-rt" name="rate" type="number" inputmode="numeric" min="1" max="100" value="30"><i>%</i></span></div>
          </div>
          <div class="it-out" id="it-out" aria-live="polite"></div>
          <p class="it-src">$145 per seat, 25 seats, 55% gross margin and 30% close rate are made-up examples. Replace them with your PSA agreement averages. Today's price spreads setup over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="it-price" aria-labelledby="it-price-h">
          <h3 id="it-price-h">Starter plan</h3>
          <p class="it-price__n"><b>$${low}</b> a month</p>
          <p class="it-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="it-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="it-proof ruled" aria-labelledby="it-proof-h">
    <div class="wrap">
      <h2 id="it-proof-h" class="rise"><span>The shortlist and the missed call</span></h2>
      <p class="lead">Some buyers ask ChatGPT for names. Work aimed at that comes with Growth. The missed-call text is in every plan.</p>
      <div class="it-screens">
        <figure><div aria-hidden="true">${aeoScreen}</div><figcaption><h3>Vertical and seat clarity for AI answers</h3><p>Printed seat minimums, software and response times give an AI tool facts to quote.</p></figcaption></figure>
        <figure><div aria-hidden="true">${followScreen}</div><figcaption><h3>Instant missed-call follow-up</h3><p>Everyone is mid-rollout, so a text goes out. You set the call.</p></figcaption></figure>
      </div>
      <p class="it-src">Oakridge Managed IT and Taylor Brooks are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="it-what ruled" aria-labelledby="it-what-h">
    <div class="wrap">
      <h2 id="it-what-h" class="rise"><span>Is your firm ready for this?</span></h2>
      <p class="it-big">MSP SEO is the work of being found by a business searching for monthly support, shared IT help or security work, and not by someone with a cracked laptop.</p>
      <div class="it-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want contracts of 15 to 150 seats","You can state response times and show a real office","Referrals can carry you while pages build"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="it-wait">
            <li>The sales line rings out. Fix that first</li>
            <li>You only fix home computers</li>
            <li>Office managers you helped were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="it-months ruled" aria-labelledby="it-months-h">
    <div class="wrap">
      <h2 id="it-months-h" class="rise"><span>The rollout, month by month</span></h2>
      <p class="lead">A free 30-minute call, then these.</p>
      <div class="it-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="it-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>MSP owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("itmsp").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
