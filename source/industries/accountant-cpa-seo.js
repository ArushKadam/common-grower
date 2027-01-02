// The words and layout of accountant-cpa-seo.html. build.js passes in the shared parts of the site.
// Main searches: "cpa seo", "accountant seo", "seo for accounting firms", "bookkeeper seo", "tax preparer seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;

const CALLS=[
 ["small business cpa near me","Outgrown DIY spreadsheets or a seasonal preparer","They want year-round tax planning and clean books, not just an April form.",["Whether you handle monthly close, payroll and S-Corp planning","Industries you know well, such as trades, clinics or contractors","How onboarding and fixed monthly pricing work"]],
 ["monthly bookkeeping service near me","Months behind on bank reconciliations","They are stressed before a bank loan or quarterly estimate.",["Cleanup vs ongoing monthly bookkeeping scope","Software you work in, such as QuickBooks Online or Xero","Who reconciles accounts and answers questions each week"]],
 ["s corp tax preparation near me","Just formed an LLC or hit higher net profit","They heard an S-Corp election could change self-employment tax.",["Reasonable compensation review and payroll filings","Deadlines for elections and quarterly estimates","Difference between tax prep only and year-round advisory"]],
 ["irs tax notice help near me","Got a CP2000 or balance-due letter","They want a credentialed CPA or EA to read it calmly.",["Whether you hold CPA or Enrolled Agent representation rights","What the first notice review includes and costs","How quickly your office responds during busy months"]]];

const MONTHS=[
 ["Month 1","Google profile, credentials and lead follow-up","We set your Google Business Profile categories (Certified public accountant, Bookkeeping service or Tax preparation service), verify year-round hours, turn on missed-call text-back, and rewrite your top five service pages."],
 ["Month 2","Advisory, entity and industry-niche pages","We build separate pages for monthly advisory, S-Corp tax planning, catch-up bookkeeping and the client industries you want more of, written months ahead of filing season."],
 ["Month 3","Consultation tracking, reviews and page fixes","We review which searches brought monthly retainers versus one-off 1040 inquiries, build clean post-filing review requests, and improve pages near page one."]];

const FIRST=[
 ["Search for your advisory work, not just tax prep",`Use our <a href="index.html#free-check">free check</a> for small business CPA and monthly bookkeeping in your town. See whether seasonal chains sit above your year-round practice.`],
 ["Show verifiable CPA, EA or PTIN credentials clearly",`Prospective clients follow official checks before trusting someone with tax filings. Link or reference ${out("https://www.irs.gov/tax-professionals/choosing-a-tax-professional","IRS guidance on choosing a tax professional")} and state clearly whether you are a CPA, Enrolled Agent or attorney with PTIN registration.`],
 ["Separate monthly advisory from 1040 tax prep","If you want $800-a-month business retainers instead of $350 April returns, give monthly bookkeeping, CFO advisory and S-Corp planning their own pages with clear client minimums."],
 ["Publish your intake calendar before February","Say plainly when you stop taking new seasonal 1040 clients and when business advisory onboarding stays open year-round."],
 ["Ask for reviews right after delivering clarity","Send a direct Google review link after a smooth tax projection meeting or clean year-end close. Never offer fee discounts or mention private financial numbers in replies."],
 ["Send an instant text when tax season locks the desk","You cannot pick up every call in March and early April. An automatic text asking whether they need ongoing business accounting or personal filing keeps high-value prospects from dialing the next firm."]];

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
  ["How much does CPA and accountant SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee} and covers Google and Yelp profile cleanup, five service pages, two articles a month and missed-call text-back. Ad spend on Dominate is extra.`],
  ["When should an accounting firm start SEO before tax season?",`Start at least six months before the rush you want to fill. Pages published in summer and early fall have time to get indexed before business owners search for year-end tax planning in November through March.`],
  ["Can SEO attract monthly bookkeeping clients instead of once-a-year 1040 filers?",`Yes, if you structure pages around business accounting problems: monthly close, payroll, S-Corp planning and industry niches. Stop putting Personal Tax Return as your main headline if advisory is what you want.`],
  ["Do I need separate pages for bookkeeping, tax prep and CPA advisory?",`Yes. A founder comparing monthly accounting retainers and an individual with two W-2s type different searches and expect different pricing.`],
  ["How do we handle reviews without risking client privacy?",`Send a simple Google review link without mentioning any service details, and keep replies brief and grateful so you never confirm confidential return or audit matters publicly.`],
  ["Can you guarantee first place on Google for CPA searches?",`No. Nobody controls Google rankings. Our Dominate plan includes a billing guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your bill, not about controlling Google.`]];

 const url="https://marcoseo.com/accountant-cpa-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Accountant and CPA SEO",serviceType:"Search engine optimization and intake follow-up for accountants, CPAs and bookkeepers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra on Dominate. <a href="index.html#pricing">Every plan and full feature list</a> sits in the open on our home page.`],
  ["Which CPA or bookkeeping firms have you done this for?","None yet. You would be our first accounting client. Oakridge Tax &amp; Advisory CPA and every screen on this page are made-up examples. On our call, we review your live rankings and show what to fix first."],
  ["Will you guarantee top rankings on Google?",`No. Nobody controls Google rankings, and search engines warn against #1 promises. Dominate covers your next month if you are not in the Maps top 3 in 90 days.`],
  ["Will you also work with another accounting firm in my town?","City exclusivity comes with our Dominate plan only. Starter and Growth do not lock out nearby firms, so confirm before picking a tier."],
  ["What stays ours if we leave?",`Your website, your domain, your pages and primary ownership of your Google Business Profile remain yours.`]];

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

 return head("Accountant & CPA SEO for Accounting Firms | MarcoSEO","Accountant, CPA and bookkeeper SEO focused on year-round monthly retainers rather than one-off tax season rushes. Compare tax sprint vs monthly advisory math.","CPA and accountant SEO for year-round advisory clients",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("cpa")+`
<main id="main" class="cpa">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>CPA and accountant SEO for year-round advisory clients.</h1>
        <p>MarcoSEO helps CPAs, tax practices and bookkeepers rank on Google Maps, local search and ChatGPT for business accounting and tax planning, then texts missed calls back during busy filing weeks.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="cp-from">Plans from $${low} a month. <a href="#cp-cost">Compare tax sprint vs advisory math</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="cp-what ruled" aria-labelledby="cp-what-h">
    <div class="wrap">
      <h2 id="cp-what-h" class="rise"><span>What is accountant and CPA SEO?</span></h2>
      <p class="cp-big">Accountant SEO connects your firm with local business owners and families searching for a steady CPA, catch-up bookkeeping or year-round tax planning, instead of competing on cheap tax-prep coupons.</p>
      <div class="cp-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["You want more recurring monthly bookkeeping, payroll and advisory retainers","You have licensed CPAs, EAs or senior bookkeepers ready for growth","You can start building pages six months before the next filing peak"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="cp-wait">
            <li>Your team is already buried in tax season backlog with no capacity for new clients</li>
            <li>You only want walk-in April W-2 filings at discount rates</li>
            <li>Your Google profile has fewer than 10 reviews. Ask happy ongoing clients first, it is free</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="cp-calls ruled" aria-labelledby="cp-calls-h">
    <div class="wrap">
      <h2 id="cp-calls-h" class="rise"><span>Four searches, four different clients</span></h2>
      <p class="lead">One "Accounting Services" list blurs personal returns into business retainers. Put each high-value service on its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="cp-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="cp-months ruled" aria-labelledby="cp-months-h">
    <div class="wrap">
      <h2 id="cp-months-h" class="rise"><span>What happens in months 1 to 3</span></h2>
      <p class="lead">Clear monthly work timed ahead of tax extensions, Q3 planning and January onboarding.</p>
      <div class="cp-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="cp-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="cp-proof ruled" aria-labelledby="cp-proof-h">
    <div class="wrap">
      <h2 id="cp-proof-h" class="rise"><span>Show up in AI answers and catch March calls cleanly</span></h2>
      <p class="lead">Business owners ask ChatGPT for a local CPA who knows their trade, then book with the first firm that replies smoothly.</p>
      <div class="cp-screens">
        <figure><div aria-hidden="true">${aeoScreen}</div><figcaption><h3>Clear niche and service answers for AI</h3><p>Saying which industries and entity types you serve helps AI assistants recommend your firm.</p></figcaption></figure>
        <figure><div aria-hidden="true">${followScreen}</div><figcaption><h3>Respectful missed-call text-back</h3><p>When tax deadlines tie up the front desk, an instant reply books an intro review cleanly.</p></figcaption></figure>
      </div>
      <p class="cp-src">Oakridge Tax &amp; Advisory CPA and Devon Kim are made-up examples showing how our system works.</p>
    </div>
  </section>

  <section class="cp-first ruled" aria-labelledby="cp-first-h">
    <div class="wrap cp-split">
      <div><h2 id="cp-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. External sources verified on January 1, 2027.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="cp-cost ruled" id="cp-cost" aria-labelledby="cp-cost-h">
    <div class="wrap">
      <h2 id="cp-cost-h" class="rise"><span>Tax-season sprint vs year-round monthly advisory math</span></h2>
      <p class="lead">Plans run from $${low} to $${high} a month, plus setup. Compare how many recurring advisory clients pay for the plan versus one-off returns.</p>
      <div class="cp-cost__in">
        <form id="cp-sum" class="cp-sum" novalidate>
          <h3>Compare recurring advisory vs tax returns</h3>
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

  <section class="cp-ask ruled" aria-labelledby="cp-ask-h">
    <div class="wrap">
      <h2 id="cp-ask-h" class="rise"><span>Ask every CPA SEO agency these five questions</span></h2>
      <p class="lead">Ask us on the call too. Here are our answers before we meet.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from firm partners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("cpa").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
