// The words and layout of law-firm-seo.html. build.js passes in the shared parts of the site.
// Main searches: "law firm seo", "seo for attorneys", "family law seo", "estate planning seo", "personal injury seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const SILOS=[
 {id:"family",label:"Family",hub:"Family law attorney in [city]",query:"divorce and custody lawyer near me",
  intent:"People weighing separation, custody schedules or support modifications often search late at night and check local county familiarity first.",
  pages:[["Divorce and property division","State community or equitable rules, timelines and uncontested vs litigated steps"],["Child custody and parenting plans","How county family courts weigh schedules, relocation and mediation"],["Spousal and child support","When support orders can be modified after job or income changes"],["Prenuptial and postnuptial agreements","Flat-fee or hourly scope and timing before a wedding"]],
  trust:"Clients check bar standing, local county courtroom familiarity, consultation fee terms and discreet communication."},
 {id:"estate",label:"Estate",hub:"Estate planning and probate attorney in [city]",query:"wills and trusts lawyer near me",
  intent:"Families planning ahead or dealing with a recent loss want clear documents, flat-fee transparency and calm explanations.",
  pages:[["Wills and revocable living trusts","When a trust avoids probate versus when a simple will fits"],["Probate administration","Local probate court steps, executor duties and typical timelines"],["Powers of attorney and directives","Financial power of attorney and healthcare decision forms"],["Trust administration and disputes","Guidance for successor trustees settling accounts cleanly"]],
  trust:"Clients check transparent package pricing, whether real estate deeds are funded into the trust and plain-English explanations."},
 {id:"employment",label:"Employment",hub:"Employment lawyer in [city]",query:"wrongful termination attorney near me",
  intent:"Workers reviewing a severance packet or termination, and employers needing compliant handbooks, search by specific dispute type.",
  pages:[["Severance agreement review","Deadlines to sign, non-disparagement terms and review fee structure"],["Wrongful termination and retaliation","State and federal filing windows and documentation to save"],["Wage, hour and unpaid overtime","Misclassification, meal breaks and commission disputes"],["Workplace discrimination and leave","FMLA, ADA accommodation and protected reporting rights"]],
  trust:"Clients look for clear distinction between employee-side and employer-side work, filing deadlines and confidential intake."},
 {id:"business",label:"Business",hub:"Business and corporate counsel in [city]",query:"small business contract lawyer near me",
  intent:"Founders signing commercial leases, buying out a partner or facing a breach of contract want business-minded counsel.",
  pages:[["LLC, S-Corp and entity setup","Operating agreements, founder equity and state filings"],["Commercial contract review","Vendor, client, MSA and commercial lease risk checklists"],["Partnership and shareholder disputes","Buy-sell triggers, deadlock options and pre-suit resolution"],["Outside general counsel","Monthly or project-based legal review for growing companies"]],
  trust:"Owners check commercial deal experience, responsive turnaround times and clear hourly or fixed-scope billing."},
 {id:"injury",label:"Personal Injury",hub:"Personal injury attorney in [city]",query:"car accident lawyer near me",
  intent:"Injured people comparing local trial firms against billboard chains look for real case handling, not vague promises.",
  pages:[["Car and motorcycle collisions","Evidence steps, uninsured motorist coverage and medical liens"],["Commercial truck crashes","Federal carrier logs, black-box preservation and multiple insurers"],["Premises liability and falls","Property maintenance records and notice timelines"],["Wrongful death and severe injury","Who may file under state law and how contingency fees work"]],
  trust:"Clients look for contingency fee clarity, whether an attorney actually handles the file and real trial readiness."}
];

const CHECKLIST=[
 ["Google Local Services Ads (Google Screened) license check","Law firms running Google Local Services Ads complete bar license verification and background screening before badges appear."],
 ["Bar advertising rules on every page","Include required attorney advertising notices where your state bar mandates them, and never promise case outcomes or dollar verdicts."],
 ["Real office address on Google Business Profile","Use a staffed office where clients can meet an attorney, not a virtual mailbox or PO box that triggers suspension."],
 ["One primary category matched to core cases","Pick the closest main category (such as Family law attorney or Estate planning attorney) and add secondary categories honestly."],
 ["Attorney bio pages with verifiable credentials","List bar admission year, state bar number where helpful, court jurisdictions and real partner photos."],
 ["Ethical review replies without confidential facts","Ask satisfied clients cleanly with zero incentives, and never confirm representation or case details in a public review reply."]
];

const MONTHS=[
 ["Month 1","Office facts and five practice pages","We check your primary category and real office details, turn on a plain missed-call text, and agree the five practice pages that matter most."],
 ["Month 2","Attorney review before anything runs","We draft those pages and two articles, and your attorneys check each against your state bar's rules."],
 ["Month 3","Which matters walked in","We go through the dashboard with you and ask which calls became clients, by practice area."]];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".lw-tabs button")];
 const hub=document.getElementById("lw-silo-hub"),q=document.getElementById("lw-silo-q"),intent=document.getElementById("lw-silo-int"),list=document.getElementById("lw-silo-list"),trust=document.getElementById("lw-silo-trust");
 if(tabs.length&&hub){
  const pick=btn=>{
   const d=btn.dataset,pages=JSON.parse(d.pages);
   tabs.forEach(b=>b.setAttribute("aria-pressed",b===btn?"true":"false"));
   hub.textContent=d.hub;q.textContent=d.query;intent.textContent=d.intent;trust.textContent=d.trust;
   list.innerHTML=pages.map(([t,x])=>`<li><b>${t}</b><span>${x}</span></li>`).join("");
  };
  tabs.forEach(b=>b.addEventListener("click",()=>pick(b)));
 }
 const checks=[...document.querySelectorAll(".lw-chk input[type=checkbox]")],score=document.getElementById("lw-chk-score");
 if(checks.length&&score){
  const upd=()=>{
   const n=checks.filter(c=>c.checked).length;
   score.textContent=n+" of "+checks.length+" verified on your firm today";
  };
  checks.forEach(c=>c.addEventListener("change",upd));upd();
 }
 const f=document.getElementById("lw-sum"),say=document.getElementById("lw-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset,retainer=+f.retainer.value,rate=+f.rate.value;
  if(!(retainer>0)||!(rate>0&&rate<=100)){
   say.innerHTML="<p>Enter a positive net retainer or fee, and a consult sign rate from 1 to 100.</p>";
   return;
  }
  const cost=+p.month+p.setup/12,casesMo=Math.ceil(cost/retainer),casesYr=Math.ceil((cost*12)/retainer),consults=Math.ceil(cost/retainer/(rate/100));
  say.innerHTML="<p><b>"+casesMo.toLocaleString("en-US")+(casesMo==1?" signed retainer":" signed retainers")+" a month</b> ("+casesYr.toLocaleString("en-US")+" a year) to break even.</p><p>At your sign rate, that takes about "+consults.toLocaleString("en-US")+(consults==1?" qualified consult":" qualified consults")+" a month.</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("law-firm-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["What does law firm SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: profiles, five practice pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Which firms have you worked for?","None yet. You would be our first law firm."],
  ["Who makes sure the copy follows bar rules?",`Your firm does. We write plainly, promise no outcomes and add the disclaimers you give us, but we do not give legal advice.`],
  ["How long until signed cases?",`Plan on months, longest in injury and big-city family law. Estate, employment and niche business pages can move sooner.`],
  ["Does each practice area need its own pages?",`Yes. A parent asking about custody and a founder reading a lease are not looking for the same firm page.`],
  ["We need consults this month.","Run Google Local Services Ads, which show a Google Screened badge, or search ads, and answer fast. Pages come later."],
  ["Can you guarantee first place?",`No. Nobody controls Google. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free. Check that your bar allows how you describe it.`],
  ["Do you work for the firm down the hall?","City exclusivity is part of Dominate only."],
  ["What does the firm keep?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/law-firm-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Law Firm SEO",serviceType:"Search engine optimization and intake follow-up for family, estate, employment, business and personal injury law firms",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("law-firm-seo.js: shared screen missing: "+a);return x.split(a).join(b)},t);
 const fav1='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M10 22h12M16 9v13M10 13h12" fill="none" stroke="#FF9254" stroke-width="2.2" stroke-linecap="round"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M11 10h10v12H11z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav1],[favs.at(-1),fav2],
  ["roofer near me","family lawyer near me"],["roofer+near+me","family+lawyer+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Family &amp; Estate Law | Oakridge Family &amp; Estate Law"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Divorce, custody, wills and probate in Oakridge County. Clear counsel and confidential consultations with a <b>family lawyer near</b> you."],
  ["Oakridge Roofing Co.","Oakridge Family &amp; Estate Law"],["oakridgeroofing.com","oakridgelawgroup.com"],["Roofing contractor","Family law attorney"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Explained every step before our first hearing and returned calls the same day."],
  ["How do I know if my roof needs a repair?","How does a family law consultation work?"],["Can a roof leak be fixed in the rain?","What is the difference between a will and a living trust?"],["Who do I call for a leaking roof?","How are legal retainers billed?"],["How long does a roof repair take?","Do I need an attorney for severance review?"],
  ["Summit Ridge Roofing","Summit Ridge Legal"],["summitridgeroofing.com/emergency","summitridgelegal.com/practice"],
  ["Emergency Roof Leak Repair &amp; Tarping","Business &amp; Employment Counsel"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Contract disputes, LLC formation and workplace advice for local owners and employees."],
  ["Free Leak Estimate","Book Consult"],["Storm Repair","Practice Areas"]]);

 const firstSilo=SILOS[0];

 return head("Law Firm SEO for Family, Estate, Business & Injury Firms | MarcoSEO","Law firm SEO by practice area: which pages each one needs, what to verify with Google first and how many retainers cover the fee.","Law firm SEO, one practice area at a time",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("lawfirm")+`
<main id="main" class="lawfirm">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Law firm SEO, one practice area at a time.</h1>
        <p>MarcoSEO helps people with a family, estate, work, business or injury problem find your firm on Google, and text back calls you miss while in court.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="lw-from">Plans from $${low} a month. <a href="#lw-cost">See how many retainers cover it</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="lw-silo ruled" aria-labelledby="lw-silo-h">
    <div class="wrap">
      <h2 id="lw-silo-h" class="rise"><span>Which practice do you want to grow?</span></h2>
      <p class="lead">One "Areas of Practice" page is thin beside a firm with a page for each matter. Pick an area.</p>
      <div class="lw-tabs" role="group" aria-label="Practice areas">
        ${SILOS.map((s,i)=>`<button type="button" aria-pressed="${!i}" data-hub="${s.hub}" data-query="${s.query}" data-intent="${s.intent}" data-trust="${s.trust}" data-pages='${JSON.stringify(s.pages).replace(/'/g,"&#39;")}'>${s.label}</button>`).join("")}
      </div>
      <div class="lw-silobox">
        <div class="lw-silotop">
          <div>
            <small>Main hub page</small>
            <h3 id="lw-silo-hub">${firstSilo.hub}</h3>
            <p id="lw-silo-int">${firstSilo.intent}</p>
          </div>
          <p class="lw-q">${I("search")}<span id="lw-silo-q">${firstSilo.query}</span></p>
        </div>
        <ol class="lw-silopages" id="lw-silo-list">
          ${firstSilo.pages.map(([t,x])=>`<li><b>${t}</b><span>${x}</span></li>`).join("")}
        </ol>
        <p class="lw-silotrust"><b>What prospective clients verify first:</b> <span id="lw-silo-trust">${firstSilo.trust}</span></p>
      </div>
    </div>
  </section>

  <section class="lw-rules ruled" aria-labelledby="lw-rules-h">
    <div class="wrap lw-split">
      <div>
        <h2 id="lw-rules-h" class="rise"><span>Before you spend on ads or pages</span></h2>
        <p class="lead">Six basics to tick. Source opened on January 1, 2027.</p>
        <p class="lw-chkscore" id="lw-chk-score" aria-live="polite">0 of 6 verified on your firm today</p>
        <p class="lw-src">Google Search Central states plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be cautious of agencies that guarantee #1 rankings")} or claim special search partnerships.</p>
      </div>
      <ul class="lw-chk">
        ${CHECKLIST.map(([t,d],i)=>`<li><label><input type="checkbox" id="lw-c-${i}"><span><b>${t}</b><small>${d}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="lw-cost ruled" id="lw-cost" aria-labelledby="lw-cost-h">
    <div class="wrap">
      <h2 id="lw-cost-h" class="rise"><span>One signed client against a month of fees</span></h2>
      <p class="lead">Traffic does not pay rent. Use your net fee per client. Plans are $${low} to $${high} a month, plus setup.</p>
      <div class="lw-cost__in">
        <form id="lw-sum" class="lw-sum" novalidate>
          <h3>Signed-retainer break-even</h3>
          <label for="lw-p">Plan</label>
          <select id="lw-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="lw-pair">
            <div><label for="lw-ret">Net fee per signed retainer</label><span class="lw-in"><i>$</i><input id="lw-ret" name="retainer" type="number" inputmode="numeric" min="1" value="4200"></span></div>
            <div><label for="lw-r">Consults that retain you</label><span class="lw-in"><input id="lw-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="35"><i>%</i></span></div>
          </div>
          <div class="lw-out" id="lw-out" aria-live="polite"></div>
          <p class="lw-src">$4,200 net fee and 35% consult sign rate are made-up examples. Replace them with your firm's real matter numbers. Today's price spreads setup over 12 months. Ad spend is extra.</p>
        </form>
        <aside class="lw-price" aria-labelledby="lw-price-h">
          <h3 id="lw-price-h">Starter plan</h3>
          <p class="lw-price__n"><b>$${low}</b> a month</p>
          <p class="lw-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="lw-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="lw-what ruled" aria-labelledby="lw-what-h">
    <div class="wrap">
      <h2 id="lw-what-h" class="rise"><span>What this work is, and what it is not</span></h2>
      <p class="lw-big">Law firm SEO arranges your site around the problems people type into Google, with a real office and honest attorney biographies. It is not bought links or promised outcomes.</p>
      <div class="lw-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want consult requests of your own, by practice area","An attorney will read every page before it goes up","You can wait months on hard terms"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="lw-wait">
            <li>Intake calls wait for days. Fix that first</li>
            <li>You need consults Monday. Use ads</li>
            <li>You want promises about outcomes in the copy. We will not write them</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="lw-months ruled" aria-labelledby="lw-months-h">
    <div class="wrap">
      <h2 id="lw-months-h" class="rise"><span>What your managing partner can expect</span></h2>
      <p class="lead">A free 30-minute call, then three months you can check.</p>
      <div class="lw-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="lw-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Partners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("lawfirm").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
