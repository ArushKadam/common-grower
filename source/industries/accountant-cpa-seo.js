// The words and layout of accountant-cpa-seo.html. build.js passes in the shared parts of the site.
// Main searches: "cpa seo", "accountant seo", "seo for accounting firms", "bookkeeper seo", "tax preparer seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["small business cpa near me","Outgrew the spreadsheet","An owner wants someone all year, not just in April.",["Whether you do monthly close, payroll and entity planning","The trades you know","How onboarding works and what is fixed monthly"]],
 ["monthly bookkeeping service near me","Months of unreconciled accounts","A loan application or a quarterly estimate is coming.",["Catch-up work priced apart from monthly work","QuickBooks Online, Xero or what you use","Who answers their questions"]],
 ["s corp tax preparation near me","A new LLC, or a better year","Someone told them an S-Corp election might cut self-employment tax.",["A reasonable salary review and payroll filings","Election and estimate deadlines","Return preparation against year-round advice"]],
 ["irs tax notice help near me","A letter from the IRS","A CP2000 or a balance due. They want calm.",["Whether a CPA or Enrolled Agent can represent them","What the first review costs","How fast you reply in March"]]];

const MONTHS=[
 ["Month 1","Credentials and five services","The right category on Google, Yelp matched, missed-call text-back on, and five services chosen by the clients you want."],
 ["Month 2","Ahead of the next deadline","We work those pages and publish two articles aimed at whatever your clients must file or decide next."],
 ["Month 3","Retainers or returns?","We read the dashboard with you and ask which calls became monthly clients."]];

const FIRST=[
 ["Put your deadline for new clients in writing","When you stop taking seasonal returns, and whether business onboarding stays open."],
 ["Show credentials a client can check",`CPA, Enrolled Agent or attorney, and your PTIN registration. The ${out("https://www.irs.gov/tax-professionals/choosing-a-tax-professional","IRS guide to choosing a tax professional")} is what careful clients read.`],
 ["Separate a $350 return from an $800 retainer","Different buyers. Give monthly work its own pages and state your minimum."],
 ["Search for the work you want","Run our <a href=\"index.html#free-check\">free check</a> for small business CPA and monthly bookkeeping, not just tax prep."],
 ["Reply to reviews without confirming work","A short thank you. No figures, no service names."],
 ["Write the March text now","Ask whether it is business accounting or a personal return, before you are buried."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".cp-modes button")];
 const f=document.getElementById("cp-sum"),say=document.getElementById("cp-out");
 if(!f||!say)return;
 let mode="both";
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,moFee=+f.monthly.value,taxFee=+f.taxfee.value,margin=+f.margin.value,rate=+f.rate.value;
  if(!(moFee>0)||!(taxFee>0)||!(margin>0&&margin<=100)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter positive fees, a margin from 1 to 100 and a close rate from 1 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12,m=margin/100;
  const advClients=Math.ceil(cost/(moFee*m)),advCalls=Math.ceil(advClients/(rate/100));
  const taxMo=Math.ceil(cost/(taxFee*m)),taxYr=Math.ceil((cost*12)/(taxFee*m)),taxCalls=Math.ceil(taxMo/(rate/100));
  if(mode==="advisory"){
   say.innerHTML="<p><b>"+advClients.toLocaleString("en-US")+(advClients==1?" new monthly advisory client":" new monthly advisory clients")+"</b> covers the monthly cost.</p><p>Once signed, those clients recur every month. At your close rate, that takes about "+advCalls.toLocaleString("en-US")+(advCalls==1?" discovery call":" discovery calls")+" total.</p>";
  }else if(mode==="tax"){
   say.innerHTML="<p><b>"+taxMo.toLocaleString("en-US")+(taxMo==1?" extra tax return":" extra tax returns")+" a month</b> ("+taxYr.toLocaleString("en-US")+" a year) to break even.</p><p>Because one-time returns reset every spring, that takes about "+taxCalls.toLocaleString("en-US")+" new tax consults a month at your close rate.</p>";
  }else{
   say.innerHTML="<p><b>"+advClients.toLocaleString("en-US")+" monthly advisory "+(advClients==1?"client":"clients")+"</b> vs <b>"+taxYr.toLocaleString("en-US")+" one-time tax returns a year</b> to cover the plan.</p><p>Advisory clients compound month after month, while one-time filings require "+taxMo.toLocaleString("en-US")+" new returns every month on average.</p>";
  }
 };
 tabs.forEach(b=>b.addEventListener("click",()=>{
  mode=b.dataset.mode;
  tabs.forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
  sum();
 }));
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("accountant-cpa-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does CPA and accountant SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five service pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Which firms are your clients?","None yet. You would be our first accounting firm. Oakridge Tax & Advisory CPA and Devon Kim are made up."],
  ["When should we start, if we want next season's clients?",`About six months ahead. Pages need time to be found before owners search for year-end planning.`],
  ["Can this bring monthly clients instead of April ones?",`It can help if the pages are about monthly problems: close, payroll, entity choice and your industries. It cannot choose who calls.`],
  ["Do bookkeeping and tax need separate pages?",`Yes. A founder comparing retainers and a household with two W-2s want different things.`],
  ["Can you promise first place?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you work with another firm in town?","City exclusivity is part of Dominate only."],
  ["What stays with the firm?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/accountant-cpa-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Accountant and CPA SEO",serviceType:"Search engine optimization and intake follow-up for accountants, CPAs and bookkeepers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("accountant-cpa-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M10 21v-5M16 21v-9M22 21v-12" fill="none" stroke="#FF9254" stroke-width="2.6" stroke-linecap="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M10 11h12v10H10z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","small business cpa near me"],["roofer+near+me","small+business+cpa+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Small Business CPA &amp; Advisory | Oakridge Tax &amp; Advisory CPA"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Monthly bookkeeping, S-Corp tax planning and business returns. Clear fixed-fee plans with a <b>small business CPA near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Tax &amp; Advisory CPA"],["oakridgeroofing.com","oakridgecpa.com"],["Roofing contractor","Certified public accountant"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Cleaned up two years of books and mapped out our quarterly estimates clearly."],
  ["How do I know if my roof needs a repair?","How much does a small business CPA cost per month?"],["Can a roof leak be fixed in the rain?","When should an LLC elect S-Corp tax status?"],["Who do I call for a leaking roof?","Do I need a CPA or a bookkeeper?"],["How long does a roof repair take?","What records should I bring to a tax consultation?"],
  ["Summit Ridge Roofing","Summit Ridge Bookkeeping &amp; Tax"],["summitridgeroofing.com/emergency","summitridgebooks.com/advisory"],
  ["Emergency Roof Leak Repair &amp; Tarping","Monthly Bookkeeping &amp; Payroll Close"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Year-round reconciliations, tax-ready financials and quarterly check-ins for local owners."],
  ["Free Leak Estimate","Book Intro Call"],["Storm Repair","Advisory Plans"]]);

 const aeoScreen=swap(shots.aeo,[
  [favs[0],fav1],
  ["My roof is leaking. Who should I call in my town?","I own a plumbing business and need a small business CPA for monthly books and taxes. Who is good near Oakridge?"],
  ["Oakridge Roofing Co.","Oakridge Tax &amp; Advisory CPA."],["oakridgeroofing.com","oakridgecpa.com"],
  ["They are local, they repair leaks, and you can book online.","They work with local trades on monthly close, S-Corp planning and quarterly tax estimates with fixed monthly pricing."],
  ["Before you call:","Before your intro call:"],
  ["Take a few photos of the leak","Have your prior-year business tax return ready"],["Put a bucket under it","Know which accounting software you use"]]);

 const followScreen=swap(shots.follow.replace("shot--night","cp-phone"),[
  ["9:48","3:18"],["9:47 PM","3:16 PM"],[">NM<",">DK<"],["Nathan Miller","Devon Kim"],
  ['<p class="bub-in">Hi, is anyone there? My roof just started leaking.</p>','<p class="bub-in">Hi, looking for a CPA to take over monthly books and S-Corp taxes for our 8-person shop.</p>'],
  ["Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.","Sorry we missed your call during client meetings. We handle monthly close and S-Corp planning. Want Thursday at 10:00 AM for a 20-minute review?"],
  ["8 works. Thank you!","Thursday at 10 works."],["Booked for 8:00 AM","Booked: Thu 10:00 AM"]]);

 return head("Accountant & CPA SEO for Accounting Firms | MarcoSEO","Accountant and CPA SEO timed to the tax calendar: pages for bookkeeping, entity and notice questions, and what a monthly client is worth.","CPA and accountant SEO, built before tax season",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("cpa")+`
<main id="main" class="cpa">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>CPA and accountant SEO, built before tax season arrives.</h1>
        <p>MarcoSEO helps business owners find your firm on Google when they need books, planning or help with a notice, and text back calls you miss in March.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="cp-from">Plans from $${low} a month. <a href="#cp-cost">Set a retainer against a return</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="cp-cost ruled" id="cp-cost" aria-labelledby="cp-cost-h">
    <div class="wrap">
      <h2 id="cp-cost-h" class="rise"><span>What is a monthly client worth beside an April one?</span></h2>
      <p class="lead">Enter your fees and margin. Our plans are $${low} to $${high} a month, plus setup.</p>
      <div class="cp-cost__in">
        <form id="cp-sum" class="cp-sum" novalidate>
          <h3>Your firm's fees</h3>
          <div class="cp-modes" role="group" aria-label="Calculator view">
            <button type="button" data-mode="both" aria-pressed="true">Compare both</button>
            <button type="button" data-mode="advisory" aria-pressed="false">Monthly advisory</button>
            <button type="button" data-mode="tax" aria-pressed="false">Tax-season returns</button>
          </div>
          <label for="cp-p">Plan</label>
          <select id="cp-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="cp-pair">
            <div><label for="cp-mo">Monthly advisory retainer</label><span class="cp-in"><i>$</i><input id="cp-mo" name="monthly" type="number" inputmode="numeric" min="1" value="850"></span></div>
            <div><label for="cp-tx">Avg one-time tax return fee</label><span class="cp-in"><i>$</i><input id="cp-tx" name="taxfee" type="number" inputmode="numeric" min="1" value="650"></span></div>
            <div><label for="cp-mg">Gross profit margin</label><span class="cp-in"><input id="cp-mg" name="margin" type="number" inputmode="numeric" min="1" max="100" value="60"><i>%</i></span></div>
            <div><label for="cp-rt">Discovery calls you close</label><span class="cp-in"><input id="cp-rt" name="rate" type="number" inputmode="numeric" min="1" max="100" value="50"><i>%</i></span></div>
          </div>
          <div class="cp-out" id="cp-out" aria-live="polite"></div>
          <p class="cp-src">$850 monthly retainer, $650 tax return, 60% margin and 50% close rate are made-up examples. Replace them with your firm's realization numbers. Today's price spreads setup over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="cp-price" aria-labelledby="cp-price-h">
          <h3 id="cp-price-h">Starter plan</h3>
          <p class="cp-price__n"><b>$${low}</b> a month</p>
          <p class="cp-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="cp-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="cp-calls ruled" aria-labelledby="cp-calls-h">
    <div class="wrap">
      <h2 id="cp-calls-h" class="rise"><span>Four reasons someone goes looking for a CPA</span></h2>
      <p class="lead">One services list hides all four.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="cp-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="cp-first ruled" aria-labelledby="cp-first-h">
    <div class="wrap cp-split">
      <div><h2 id="cp-first-h" class="rise"><span>Get the firm ready before the rush</span></h2><p class="lead">Free. Sources opened on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="cp-proof ruled" aria-labelledby="cp-proof-h">
    <div class="wrap">
      <h2 id="cp-proof-h" class="rise"><span>Asked an AI tool, then rang in March</span></h2>
      <p class="lead">Some owners ask ChatGPT first. Work aimed at that comes with Growth. The missed-call text is in every plan.</p>
      <div class="cp-screens">
        <figure><div aria-hidden="true">${aeoScreen}</div><figcaption><h3>Clear niche and service answers for AI</h3><p>Naming your industries and entity types gives an AI tool something to quote. It may still not name you.</p></figcaption></figure>
        <figure><div aria-hidden="true">${followScreen}</div><figcaption><h3>Respectful missed-call text-back</h3><p>The desk is tied up, so a text goes out. You set the meeting.</p></figcaption></figure>
      </div>
      <p class="cp-src">Oakridge Tax &amp; Advisory CPA and Devon Kim are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="cp-months ruled" aria-labelledby="cp-months-h">
    <div class="wrap">
      <h2 id="cp-months-h" class="rise"><span>Three months against the calendar</span></h2>
      <p class="lead">After a free 30-minute call.</p>
      <div class="cp-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="cp-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="cp-what ruled" aria-labelledby="cp-what-h">
    <div class="wrap">
      <h2 id="cp-what-h" class="rise"><span>Should your firm take this on?</span></h2>
      <p class="cp-big">Accountant SEO is the work of being found by owners and households searching for bookkeeping, planning or tax help near them.</p>
      <div class="cp-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more monthly clients","Your licensed people have room for them","You can start half a year before the peak"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="cp-wait">
            <li>The team cannot take another client</li>
            <li>You only want cheap April walk-ins</li>
            <li>Long-time clients were never asked for a review</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Firm partners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("cpa").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
