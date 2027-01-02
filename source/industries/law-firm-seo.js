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
 ["Month 1","Google profile, categories and intake text-back","We verify your primary law category, confirm real office details, turn on respectful missed-call text-back when intake is in court, and rewrite your five core practice pages."],
 ["Month 2","Practice-area silos and local jurisdiction pages","We build structured parent and child pages for your top practice silos, plus county or city pages grounded in real local courts and filing procedures."],
 ["Month 3","Intake call logs, compliant reviews and page fixes","We review which searches brought retained clients, refine ethical post-closing review requests, and strengthen pages sitting just off page one."]];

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
  ["How much does law firm SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five core practice pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["How long does law firm SEO take to bring signed cases?",`Plan on months, especially in personal injury or competitive metro family law. Estate, employment and niche business pages often gain traction sooner when paired with a complete Google profile.`],
  ["Does every practice area need its own silo of pages?",`Yes. A parent searching for child custody modification and a founder reviewing a commercial lease have different questions. Grouping child pages under each practice hub keeps both clear.`],
  ["Can SEO copy violate state bar advertising rules?",`It can if an agency writes hype, promises outcomes or mimics testimonials improperly. All pages should stay factual, plain-spoken and include any disclaimer your state bar requires.`],
  ["Should a law firm run Google Ads or SEO first?",`If your firm needs consults this month, pair Google Local Services Ads (Google Screened) or Search Ads with quick intake response. Build organic practice silos alongside ads so every inquiry does not depend on ad bids.`],
  ["Can you guarantee first place on Google for attorney keywords?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your bill, not about controlling Google.`]];

 const url="https://marcoseo.com/law-firm-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Law Firm SEO",serviceType:"Search engine optimization and intake follow-up for family, estate, employment, business and personal injury law firms",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which law firms have you done this for?","None yet. You would be our first law firm client. Oakridge Family &amp; Estate Law and every screen on this page are made-up examples. On the call, we review your live rankings and show what to fix first."],
  ["Will you guarantee top rankings on Google?",`No. Google Search Central says directly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be wary of anyone guaranteeing #1 rankings")}. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another law firm in my city?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out competing firms nearby, so confirm before picking a tier."],
  ["What do we own if we ever part ways?",`Your website, your domain, your practice-area pages and primary ownership of your Google Business Profile stay yours.`]];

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

 return head("Law Firm SEO for Family, Estate, Business & Injury Firms | MarcoSEO","Law firm SEO built around practice-area silos, bar-compliant copy and retainer math. Explore silos, check Google verification rules and run break-even numbers.","Law firm SEO built around real practice areas",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("lawfirm")+`
<main id="main" class="lawfirm">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Law firm SEO built around real practice areas.</h1>
        <p>MarcoSEO helps family, estate, employment, business and personal injury law firms rank on Google, Google Maps and ChatGPT, then replies cleanly to missed intake calls while you are in court or with a client.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="lw-from">Plans from $${low} a month. <a href="#lw-cost">See retainer break-even math</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="lw-what ruled" aria-labelledby="lw-what-h">
    <div class="wrap">
      <h2 id="lw-what-h" class="rise"><span>What is law firm SEO?</span></h2>
      <p class="lw-big">Law firm SEO organizes your website around the exact legal problems clients type into Google and AI tools, paired with verified local office signals and honest attorney bios, without buying spam links or exaggerated promises.</p>
      <div class="lw-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want direct consult requests for specific practice areas instead of shared directory leads","You have licensed attorneys ready to review page copy for bar compliance","You can plan months ahead for competitive local terms"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="lw-wait">
            <li>Intake calls sit unanswered for days. Fix call handling first</li>
            <li>You need new consults next Monday. Start with Google Screened ads alongside SEO</li>
            <li>You want guaranteed rankings or case-outcome hype in your copy</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="lw-silo ruled" aria-labelledby="lw-silo-h">
    <div class="wrap">
      <h2 id="lw-silo-h" class="rise"><span>Practice-area page silo explorer</span></h2>
      <p class="lead">One broad "Areas of Practice" page cannot rank against focused competitors. Pick a practice area to see how its hub and supporting pages work together.</p>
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
        <h2 id="lw-rules-h" class="rise"><span>Google verification and ad-rule checklist</span></h2>
        <p class="lead">Before spending a dollar on ads or SEO, check off these six basics. External source verified on January 1, 2027.</p>
        <p class="lw-chkscore" id="lw-chk-score" aria-live="polite">0 of 6 verified on your firm today</p>
        <p class="lw-src">Google Search Central states plainly to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","be cautious of agencies that guarantee #1 rankings")} or claim special search partnerships.</p>
      </div>
      <ul class="lw-chk">
        ${CHECKLIST.map(([t,d],i)=>`<li><label><input type="checkbox" id="lw-c-${i}"><span><b>${t}</b><small>${d}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="lw-months ruled" aria-labelledby="lw-months-h">
    <div class="wrap">
      <h2 id="lw-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Clear steps you can review with your managing partner before anything goes live.</p>
      <div class="lw-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="lw-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="lw-cost ruled" id="lw-cost" aria-labelledby="lw-cost-h">
    <div class="wrap">
      <h2 id="lw-cost-h" class="rise"><span>What law firm SEO costs, and signed retainers to break even</span></h2>
      <p class="lead">Plans run from $${low} to $${high} a month, plus setup. Measure the fee against net fees per signed retainer, not raw traffic.</p>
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

  <section class="lw-ask ruled" aria-labelledby="lw-ask-h">
    <div class="wrap">
      <h2 id="lw-ask-h" class="rise"><span>Ask every law firm SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from managing partners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("lawfirm").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
