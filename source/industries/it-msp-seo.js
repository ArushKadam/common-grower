// The words and layout of it-msp-seo.html. build.js passes in the shared parts of the site.
// Main searches: "it support seo", "msp seo", "managed service provider seo", "local it services seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["managed it services near me","Growing office outgrew a break-fix freelancer","They want predictable per-seat support and clear response times.",["Minimum seat counts and what per-user support covers","Live helpdesk response times versus on-site dispatch","Industries you support regularly"]],
 ["co managed it services near me","Internal IT manager is stretched thin","They are not replacing staff; they need backup, patching and after-hours monitoring.",["Clear division of duties with their internal IT lead","Shared ticketing and escalation handoffs","Security monitoring and Microsoft 365 administration"]],
 ["hipaa or cmmc it compliance near me","Medical group, defense supplier or CPA firm facing an audit","They want plain facts on controls you actually manage.",["Exact frameworks you support without claiming fake certifications","MFA, endpoint detection, backup testing and audit logging","Real local office and senior engineer oversight"]],
 ["business cybersecurity assessment near me","Worried after a vendor breach or phishing scare","They want a calm baseline review, not fear-based sales.",["What a baseline gap review covers in plain steps","References to CISA small-business cyber guidance","Clear path from assessment to remediated systems"]]];

const TRUST=[
 ["Honest compliance scope without overstated badges","Name which controls you actually operate for HIPAA, SOC 2 readiness or CMMC preparation, and never display a certification seal your firm has not earned."],
 ["Primary cyber guidance grounded in CISA","Link baseline hardening articles (MFA, patching, backups and incident response) to CISA's small-business guidance instead of recycled fear copy."],
 ["Clear helpdesk triage and escalation times","Spell out how fast a real technician picks up, what remote vs on-site dispatch covers, and how urgent outages escalate."],
 ["Verifiable local office and engineer presence","Show your real commercial office address on Google Business Profile, regional driving radius and actual local staff rather than a virtual suite."],
 ["Industry-specific workflow pages","Write dedicated pages for the line-of-business software you already support in medical clinics, law firms, manufacturers or CPA offices."],
 ["Principal-owned Google profile with B2B reviews","Keep primary ownership of your Google Business Profile on your company account and ask operations managers for honest reviews after smooth onboarding."]
];

const MONTHS=[
 ["Month 1","Google profile, B2B focus and inquiry follow-up","We separate B2B managed IT from consumer walk-in repair on your Google Business Profile, turn on fast missed-call text-back, and rewrite your five core managed-service pages."],
 ["Month 2","Vertical, co-managed and compliance pages","We publish honest pages for co-managed IT, compliance-ready environments and the office sizes your helpdesk serves best."],
 ["Month 3","Seat-pipeline tracking, reviews and page tuning","We track which searches bring qualified 15-to-100 seat discovery calls, add QBR-timed review asks, and lift pages hovering below page one."]];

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
  ["How much does MSP and IT service SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five core B2B pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How do we keep residential PC repair callers out of our MSP pipeline?",`Set your primary Google Business Profile category to Computer support and services or Computer security service, remove consumer screen-repair copy, and state your business seat minimum clearly on every page.`],
  ["How long does IT and MSP SEO take to bring contract leads?",`Plan on months, not days. Managed IT buyers compare two or three local providers carefully, so clear compliance, SLA and vertical pages take several months to build momentum.`],
  ["Should an MSP run Google Ads or SEO first?",`If your helpdesk has open capacity now, pair targeted B2B search ads with strict negative keywords (excluding home laptop repair) while building organic managed-IT and vertical pages.`],
  ["What should co-managed IT pages explain?",`Make it clear that you support internal IT staff rather than replacing them: shared RMM and ticketing, after-hours patching, Microsoft 365 governance and holiday coverage.`],
  ["Can you guarantee first place on Google for managed IT keywords?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your bill, not about controlling Google.`]];

 const url="https://marcoseo.com/it-msp-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"IT and MSP SEO",serviceType:"Search engine optimization and B2B lead follow-up for IT service providers and managed service providers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which MSPs or IT providers have you done this for?","None yet. You would be our first IT or MSP client. Oakridge Managed IT and every screen on this page are made-up examples. On our call, we check your live Maps spots and show what to fix first."],
  ["Will you guarantee top rankings on Google?",`No. Nobody controls Google rankings, and search engines warn against #1 promises. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another MSP in my city?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out competing providers nearby, so confirm before picking a tier."],
  ["What stays ours if we ever leave?",`Your website, your domain, your technical pages and primary ownership of your Google Business Profile remain yours.`]];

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

 return head("IT & MSP SEO for Managed Service Providers | MarcoSEO","IT service provider and MSP SEO built around B2B seat MRR, security trust checklists and clear vertical pages. Calculate seat break-even math.","IT and MSP SEO for managed monthly contracts",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("itmsp")+`
<main id="main" class="itmsp">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>IT and MSP SEO for managed monthly contracts.</h1>
        <p>MarcoSEO helps local IT service providers and MSPs rank on Google Maps, local search and ChatGPT when office managers and executives search for a new IT partner, then answers missed inquiries fast.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="it-from">Plans from $${low} a month. <a href="#it-cost">Calculate seat-MRR break-even</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="it-what ruled" aria-labelledby="it-what-h">
    <div class="wrap">
      <h2 id="it-what-h" class="rise"><span>What is IT and MSP SEO?</span></h2>
      <p class="it-big">IT and MSP SEO puts your provider in front of business decision-makers searching for managed monthly support, co-managed IT or compliance-ready cybersecurity, while filtering out consumer laptop-repair noise.</p>
      <div class="it-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want 15-to-150 seat recurring managed contracts instead of one-off break-fix tickets","You have defined SLAs, vertical experience and a real local office","You can build steady authority over months alongside referrals"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="it-wait">
            <li>Your sales line goes unanswered when engineers are on site. Fix response first</li>
            <li>You only sell consumer PC tune-ups and residential virus removal</li>
            <li>Your Google profile has fewer than 10 B2B client reviews. Ask happy office managers first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="it-calls ruled" aria-labelledby="it-calls-h">
    <div class="wrap">
      <h2 id="it-calls-h" class="rise"><span>Four B2B searches, four different buyers</span></h2>
      <p class="lead">One broad "IT Services" page misses what operations directors actually check. Separate each buyer intent onto its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="it-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="it-trust ruled" aria-labelledby="it-trust-h">
    <div class="wrap it-split">
      <div>
        <h2 id="it-trust-h" class="rise"><span>B2B security trust and compliance checklist</span></h2>
        <p class="lead">Business buyers inspect credibility before calling. Check off what your site proves today. External source verified on January 1, 2027.</p>
        <p class="it-chkscore" id="it-chk-score" aria-live="polite">0 of 6 trust signals checked on your site</p>
        <p class="it-src">Ground baseline security guidance in primary public references such as ${out("https://www.cisa.gov/cyber-guidance-small-businesses","CISA Cyber Guidance for Small Businesses")} rather than vague scare claims.</p>
      </div>
      <ul class="it-chk">
        ${TRUST.map(([t,d],i)=>`<li><label><input type="checkbox" id="it-c-${i}"><span><b>${t}</b><small>${d}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="it-months ruled" aria-labelledby="it-months-h">
    <div class="wrap">
      <h2 id="it-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Structured steps built for recurring seat contracts, not vanity traffic.</p>
      <div class="it-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="it-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="it-proof ruled" aria-labelledby="it-proof-h">
    <div class="wrap">
      <h2 id="it-proof-h" class="rise"><span>Win the shortlist in AI search and reply in seconds</span></h2>
      <p class="lead">Executives ask ChatGPT which regional MSP knows their industry, then schedule with the first team that replies clearly.</p>
      <div class="it-screens">
        <figure><div aria-hidden="true">${aeoScreen}</div><figcaption><h3>Vertical and seat clarity for AI answers</h3><p>Stating seat minimums, vertical software and SLAs helps AI assistants cite your MSP accurately.</p></figcaption></figure>
        <figure><div aria-hidden="true">${followScreen}</div><figcaption><h3>Instant missed-call follow-up</h3><p>When engineers are mid-rollout, an automatic text confirms local fit and sets the intro call.</p></figcaption></figure>
      </div>
      <p class="it-src">Oakridge Managed IT and Taylor Brooks are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="it-cost ruled" id="it-cost" aria-labelledby="it-cost-h">
    <div class="wrap">
      <h2 id="it-cost-h" class="rise"><span>What MSP SEO costs, and seat MRR to break even</span></h2>
      <p class="lead">Plans run from $${low} to $${high} a month, plus setup. Calculate against monthly recurring gross profit per managed contract.</p>
      <div class="it-cost__in">
        <form id="it-sum" class="it-sum" novalidate>
          <h3>Seat-MRR break-even calculator</h3>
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

  <section class="it-ask ruled" aria-labelledby="it-ask-h">
    <div class="wrap">
      <h2 id="it-ask-h" class="rise"><span>Ask every MSP SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from MSP owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("itmsp").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
