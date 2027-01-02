// The words and layout of hvac-seo.html. build.js passes in the shared parts of the site.
// Main search: "hvac seo". Also answers: "seo for hvac", "local seo for hvac", "hvac seo company", "hvac seo agency", "hvac seo services".
// The plan behind it, with every source, is keywords/page-plans/hvac-plan.md in the main folder.

// Google Trends, United States, "ac repair" and "furnace repair", weekly numbers for 2022 to 2024, read 2026-12-28.
// Each month is a share of that year's busiest month, averaged over the three years, with the top month set to 100.
// [month, AC repair, furnace repair, what to work on]
const YEAR=[
 ["January",24,100,"Furnace repair peaks. Take the no-heat calls, and write your AC repair page."],
 ["February",27,74,"AC searches are still near their low. Publish your AC repair and AC replacement pages."],
 ["March",34,69,"AC searches start to climb. Put your spring tune-up and its price on the site."],
 ["April",47,53,"Both are near half of their peak. Fill the open days with tune-ups."],
 ["May",74,41,"AC searches jump. Check your hours on Google and decide who answers after 5."],
 ["June",100,46,"AC repair peaks. Take the calls, and ask for the review the same day."],
 ["July",99,47,"Still at the peak. Photograph every install. You will want those pictures in fall."],
 ["August",75,47,"AC starts to ease. Write your furnace repair and heating replacement pages."],
 ["September",49,55,"Publish the furnace tune-up page before the first cold night."],
 ["October",31,67,"Furnace searches are two thirds of the way up. Call plan members for their fall visit."],
 ["November",25,75,"Set your Thanksgiving hours on Google, and say who to call if the heat goes out."],
 ["December",24,86,"Heat is climbing to its peak. Set holiday hours, and list the pages you want live by June."]];
const TRENDS="https://trends.google.com/trends/explore?date=today%205-y&amp;geo=US&amp;q=ac%20repair,furnace%20repair,hvac%20maintenance";
const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const SEASONS=[
 ["Winter","December to February","No heat. People want someone today.","AC repair and AC replacement","Reviews from the no-heat calls you just fixed"],
 ["Spring","March to May","Quiet, then the first hot week hits.","Your AC tune-up page, with the price","AC checkups and new plan members"],
 ["Summer","June to August","No cool. The phone may ring faster than you can answer.","Furnace repair and heating replacement, by August","Quick replies, reviews and install photos"],
 ["Fall","September to November","Quiet, then the first cold night hits.","Your furnace tune-up page, with the price","Heating checkups, plan renewals and quotes for old systems"]];
const CALLS=[
 ["ac running but not cooling","It broke","They want a person, not an article.",["A phone number they can tap","Whether you can come today","Your visit fee, and what it is after hours"]],
 ["repair or replace furnace","Someone gave them a big number","They are checking if it is true.",["When you would repair it, in plain words","What age and past repairs do to the answer","How to get a second opinion from you"]],
 ["furnace tune up near me","Nothing is wrong yet","They want a fair price and an easy visit.",["The price","What you check, line by line","How long it takes"]],
 ["new ac unit cost","They are comparing three companies","The lowest quote may leave something out.",["A price range, and what moves it","That you measure the house before you pick a size","What is included: permit, removal, warranty, thermostat"]]];
const PLANPAGE=["The price, by month or by year","How many visits, and what gets done on each","Whether members go first in a heat wave","The repair discount, and what it leaves out","How to cancel, and what happens if they move"];
const FIRST=[
 ["Search for your two trades","Use our <a href=\"index.html#free-check\">free check</a> twice, once for AC repair and once for furnace repair. See if you show up for one and not the other."],
 ["Look for the old tax credit",`If your site still offers homeowners up to $2,000 back on a new heat pump, that line is out of date. The federal home improvement credit only covers work done ${out("https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit","through December 31, 2025")}. State and utility rebates are separate.`],
 ["Look for the old <span class=\"keep\">R-410A</span> deadline",`Some pages say no <span class="keep">R-410A</span> system can go in after January 1, 2026. A May 2026 federal rule ${out("https://www.nahb.org/blog/2026/05/epa-hvac-refrigerants-r-410a-final-rule","dropped that date")} for systems made or imported before 2025. New York still has its own ban.`],
 ["Check who owns your Google profile",`You should be the ${out("https://support.google.com/business/answer/3403100","primary owner")}. An agency can do its work as a manager, and you can remove a manager.`],
 ["Be honest about 24 hours","Set your profile to 24 hours only if a person will pick up at 2 AM. Set special hours before each holiday."],
 ["Ask for the review while it is still cool inside",`Send the link when the air is back on. Do not offer a free filter or money off for it. Google ${out("https://support.google.com/business/answer/3474122","does not allow that")}.`]];
// Runs on the page: the month dial and the "what it has to earn" sums
const PAGE_JS=()=>{
 const dial=document.querySelector(".hv-dial"),buttons=[...dial.querySelectorAll("button")];
 const pick=i=>{const b=buttons[i],d=b.dataset;buttons.forEach(x=>x.setAttribute("aria-pressed",x===b));
  dial.querySelector(".hv-now").setAttribute("transform","rotate("+i*30+" 200 200)");
  dial.querySelector(".hv-mid b").textContent=d.name;dial.querySelector(".hv-ac").textContent=d.ac;dial.querySelector(".hv-heat").textContent=d.heat;
  document.getElementById("hv-note").textContent=d.note};
 buttons.forEach((b,i)=>b.addEventListener("click",()=>pick(i)));
 pick(new Date().getMonth());
 const f=document.getElementById("hv-sum"),say=document.getElementById("hv-out");
 const sum=()=>{const p=f.plan.selectedOptions[0].dataset,profit=+f.profit.value,rate=+f.rate.value;
  if(!(profit>0)||!(rate>0&&rate<=100)){say.innerHTML="<p>Add your profit per job, and a booking rate from 1 to 100.</p>";return}
  const cost=+p.month+p.setup/12,jobs=Math.ceil(cost/profit),calls=Math.ceil(cost/profit/(rate/100));
  say.innerHTML="<p><b>"+jobs.toLocaleString("en-US")+(jobs==1?" extra job":" extra jobs")+" a month</b> to break even.</p><p>That is about "+calls.toLocaleString("en-US")+(calls==1?" more call":" more calls")+" a month.</p>"};
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();
};
module.exports=({head,nav,foot,end,ask,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 // The page repeats these promises, so stop if a plan stops making them
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["starter","2 articles a month"],["growth","AI receptionist for calls and texts 24/7"],["growth","Maintenance reminders"],["growth","Pages for each city"],["dominate","Maintenance club setup and management"],["dominate","City exclusivity"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("hvac-seo.js: the "+id+" plan no longer lists: "+w);
 const FAQ=[
  ["How much does HVAC SEO cost?",`Our plans run from $${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}. Ads are extra. Before you compare prices, ask each agency what is left out. Our guide shows <a href="seo-cost-small-business.html">what SEO costs a small business</a>.`],
  ["How long does HVAC SEO take?","Plan on months. Google says some changes show in hours and others take several months. That is why we would start your AC pages in winter and your furnace pages in summer. Your Google profile can move sooner than a new page. See <a href=\"how-long-does-seo-take.html\">how long each kind of SEO work takes</a>."],
  ["Should I buy ads or do SEO first?","If you need calls this week, buy ads. They can start sooner, and they stop when you stop paying. SEO is slower. It makes sense when you can plan at least one season ahead."],
  ["Do heating and cooling need separate pages?","Yes. A person with no heat and a person with no AC type different words, at different times of the year. Give repair, replacement and tune-ups their own pages too, as you have time to write them well."],
  ["Do I need a page for every town I serve?","Only where you have something real to say: jobs you did there, the kind of homes, how soon you can arrive. Ten copies with the town name changed will not help anyone. City pages come with our Growth plan."],
  ["Can I do HVAC SEO myself?","A lot of it. Google says a small local business can probably do much of the work itself. Start with the six jobs on this page. Get help when you run out of evenings."]];
 const url="https://marcoseo.com/hvac-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"HVAC SEO",serviceType:"Search engine optimization for heating and cooling companies",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});
 // The dial: two bars for each month, longer for more searches
 const bar=(i,v,x,c)=>{const h=Math.round(v*.66);return `<rect class="${c}" x="${x}" y="${102-h}" width="15" height="${h}" rx="3" transform="rotate(${i*30} 200 200)"/>`};
 const place=i=>{const a=i*Math.PI/6;return `left:${(50+44.5*Math.sin(a)).toFixed(2)}%;top:${(50-44.5*Math.cos(a)).toFixed(2)}%`};
 const dial=`<figure class="hv-dial">
        <div class="hv-face" role="group" aria-label="Pick a month">
          <svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="199" fill="#FAFBFB" stroke="#CDD2D6"/><path class="hv-now" d="M200 200L148.200 6.800A200 200 0 0 1 251.800 6.800z"/>${YEAR.map(([,a,h],i)=>bar(i,a,183,"hv-b1")+bar(i,h,201,"hv-b2")).join("")}<circle cx="200" cy="200" r="92" fill="#1B1E22"/></svg>
          <p class="hv-mid" aria-live="polite"><b>${YEAR[0][0]}</b><span>AC repair <i class="hv-ac">${YEAR[0][1]}</i></span><span>Furnace repair <i class="hv-heat">${YEAR[0][2]}</i></span></p>
          ${YEAR.map(([m,a,h,n],i)=>`<button type="button" style="${place(i)}" aria-pressed="${!i}" aria-label="${m}" data-name="${m}" data-ac="${a}" data-heat="${h}" data-note="${n}">${m.slice(0,3)}</button>`).join("")}
        </div>
        <figcaption>
          <p class="hv-key"><span><i class="hv-k1"></i>AC repair searches</span><span><i class="hv-k2"></i>Furnace repair searches</span></p>
          <p class="hv-note"><b>What to work on:</b> <span id="hv-note" aria-live="polite">${YEAR[0][3]}</span></p>
          <p class="hv-src">100 is each search's busiest month. ${out(TRENDS,"Google Trends")}, United States, 2022 to 2024.</p>
        </figcaption>
      </figure>`;
 // The two example text threads. The phone's own bars come from the shared screen
 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","hv-phone"),bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const phone=(clock,who,when,lines,done)=>{const t=top.replace("9:48",clock).replace(">NM<",`>${who.split(" ").map(w=>w[0]).join("")}<`).replace("Nathan Miller",who);
  if(!t.includes(clock)||!t.includes(who))throw Error("hvac-seo.js: the shared phone screen has changed");
  return t+`<p class="i-when">Text message<br><b>Today</b> ${when}</p>`+lines.map(([me,x])=>`<p class="bub-${me?"out":"in"}">${x}</p>`).join("")+`<p class="booked">${I("check")}${done}</p>`+bottom};
 const july=phone("6:55","Dana Reyes","6:52 PM",[[1,"Sorry we missed your call. We are on a job. Is the AC off, or running but not cooling?"],[0,"Running but the air is warm. It is 88 upstairs"],[1,"Set it to Off and the fan to On for now. We can come at 8 tomorrow. OK?"],[0,"Yes please"]],"Booked: tomorrow 8:00 AM");
 const january=phone("5:44","Lee Park","5:41 AM",[[1,"Sorry we missed your call. No heat? If you smell gas or a CO alarm is going off, get out and call 911 first."],[0,"No smell, no alarm. Furnace clicks but will not light"],[1,"Thanks. Leave it off. We can be there between 8 and 10 this morning."],[0,"Great, thank you"]],"Booked: today, 8 to 10 AM");
 const ANSWERS=[
  ["What does it cost, and what is extra?",`$${low} to $${high} a month, plus setup. Ad spend is extra. <a href="index.html#pricing">Every plan and its full list</a> is on our home page.`],
  ["Are the examples on this page real clients?","No. The names and messages on our example screens are made up. On the call, we will show you what we would fix first for your company, and why."],
  ["Will you guarantee first place on Google?",`Nobody can, and Google says to ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","find someone else")} if an agency promises it. Our Dominate plan has a results guarantee: top 3 on Google Maps in 90 days, or the next month is free. That is a promise about your bill, not about what Google will do.`],
  ["Do you also work for the company across town?","City exclusivity comes with Dominate only. On Starter and Growth we do not promise it, so ask us before you sign."],
  ["What will you do for me in April?","Listen for tune-ups and plan members, not just more traffic. Our answer: push AC checkups, bring people into your maintenance plan, and have the AC repair pages live before June."]];
 return head("HVAC SEO for Heating and Cooling Companies | MarcoSEO","HVAC SEO planned around no-cool calls, no-heat calls and the slow months between. See when homeowners search, what it costs and what you can do free.","HVAC SEO that works one season ahead",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("hvac")+`
<main id="main" class="hvac">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>HVAC SEO that works one season ahead.</h1>
        <p>MarcoSEO offers HVAC SEO to heating and cooling companies across the United States. We work on your Google profile and service pages, so homeowners can find you when the AC quits in July or the heat goes out in January. That work starts months before the phone rings.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="hv-from">Plans from $${low} a month. <a href="#hv-cost">See if it pays for you</a></p>
      </div>
      ${dial}
    </div>
  </section>

  <section class="hv-what ruled" aria-labelledby="hv-what-h">
    <div class="wrap hv-split">
      <h2 id="hv-what-h" class="rise"><span>What is HVAC SEO?</span></h2>
      <div>
        <p class="hv-big">HVAC SEO is the work that puts your company in front of homeowners nearby when they search for AC repair, furnace repair, a tune-up or a new system. For a company that drives to homes, most of it is local SEO: your Google profile, your reviews, and a page for each job you do. You do not pay Google for these spots.</p>
        <p><b>It fits you if</b> you have room for more calls and can plan a season ahead.</p>
        <p><b>Hold off if</b> you need calls this week, or if calls already go unanswered in July. Fix the phone first. More calls you cannot answer will not help.</p>
      </div>
    </div>
  </section>

  <section class="hv-year ruled" aria-labelledby="hv-year-h">
    <div class="wrap">
      <h2 id="hv-year-h" class="rise"><span>Get ready for summer in winter, and for winter in summer</span></h2>
      <p class="lead">A new page can take months to show up on Google. A page about AC repair written in June may be ready for October. So write for the season after this one.</p>
      <div class="hv-table" role="table" aria-label="The HVAC year">
        <div class="hv-row hv-row--h" role="row"><span role="columnheader">Season</span><span role="columnheader">Your phone</span><span role="columnheader">Write now</span><span role="columnheader">Push now</span></div>
        ${SEASONS.map(([n,m,a,b,c])=>`<div class="hv-row" role="row"><div role="rowheader"><h3>${n}</h3><small>${m}</small></div><p role="cell"><em aria-hidden="true">Your phone</em>${a}</p><p role="cell"><em aria-hidden="true">Write now</em>${b}</p><p role="cell"><em aria-hidden="true">Push now</em>${c}</p></div>`).join("\n        ")}
      </div>
      <details class="hv-nums"><summary>See the search numbers for every month</summary>
        <table><thead><tr><th scope="col">Month</th><th scope="col">AC repair</th><th scope="col">Furnace repair</th></tr></thead><tbody>${YEAR.map(([m,a,h])=>`<tr><th scope="row">${m}</th><td>${a}</td><td>${h}</td></tr>`).join("")}</tbody></table>
        <p>100 is the busiest month for that search. We averaged Google Trends for the United States from 2022 to 2024. We left out 2025 and 2026 because the numbers for every search we checked jump at once in 2025, which looks like a change in how they are counted.</p>
      </details>
      <p class="hv-src">Your town will differ. Phoenix and Minneapolis do not share a calendar. Check your own job history too: one study of HVAC trucks found ${out("https://www.samsara.com/blog/peak-season-for-hvac","October was the busiest month")} for trips. ENERGY STAR tells homeowners to ${out("https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist","check cooling in spring and heating in fall")}.</p>
    </div>
  </section>

  <section class="hv-calls ruled" aria-labelledby="hv-calls-h">
    <div class="wrap">
      <h2 id="hv-calls-h" class="rise"><span>Four searches, four different homeowners</span></h2>
      <p class="lead">One "Heating and Cooling" page cannot help all of them. Give each its own page, and put these first.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="hv-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
      <p class="hv-src">The searches are examples. On repair or replace, ENERGY STAR suggests thinking about a new system when an AC or heat pump is ${out("https://www.energystar.gov/saveathome/heating-cooling/replace","more than 10 years old, or a furnace more than 15")}. Say so on your page, and say when you would still repair one.</p>
    </div>
  </section>

  <section class="hv-plan ruled" aria-labelledby="hv-plan-h">
    <div class="wrap hv-plan__in">
      <div>
        <h2 id="hv-plan-h" class="rise"><span>Use the slow months to sell your maintenance plan</span></h2>
        <p class="lead">Few people search for a plan. On Google Trends, "hvac maintenance" got about a tenth of the interest "ac repair" did from 2022 to 2024. So do not wait for them to find it. Offer it where they already are.</p>
        <dl>
          <div><dt>On the tune-up page</dt><dd>Show the price of one visit next to the price of the plan. Let them do the math.</dd></div>
          <div><dt>The day after a repair</dt><dd>Send a short text with a link to the plan. They remember the hot house.</dd></div>
          <div><dt>Before each season</dt><dd>Remind members to book, and write to past customers you have not seen in a year.</dd></div>
        </dl>
        <p class="hv-fine">Our Growth plan sends maintenance reminders and win-back texts. Dominate also sets up and runs the plan for you. Starter does neither.</p>
      </div>
      <aside aria-labelledby="hv-plan-c">
        <h3 id="hv-plan-c">What your plan page should answer</h3>
        <ul class="ticks">${PLANPAGE.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        <p>A member already has your number. In July they can call you, not search for someone.</p>
      </aside>
    </div>
  </section>

  <section class="hv-text ruled" aria-labelledby="hv-text-h">
    <div class="wrap">
      <h2 id="hv-text-h" class="rise"><span>When you miss the call, the next company may get it</span></h2>
      <p class="lead">You are in an attic, or it is not yet 6 in the morning. The caller is hot or cold and has a list of names open. Answer by text first, so you are the one they are already talking to.</p>
      <div class="hv-phones">
        <figure><div aria-hidden="true">${july}</div><figcaption><h3>No cool, a Friday in July</h3><p>The first question sorts a dead system from one that runs warm, so you know what to load.</p></figcaption></figure>
        <figure><div aria-hidden="true">${january}</div><figcaption><h3>No heat, a Monday in January</h3><p>Safety goes first. Then a time they can count on.</p></figcaption></figure>
      </div>
      <dl>
        <div><dt>Starter</dt><dd>Sends the first text when you miss a call. You or your dispatcher takes it from there.</dd></div>
        <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts day and night, gives quotes and books the visit.</dd></div>
      </dl>
      <p class="hv-src">Both conversations are made-up examples.</p>
    </div>
  </section>

  <section class="hv-first ruled" aria-labelledby="hv-first-h">
    <div class="wrap hv-split">
      <div><h2 id="hv-first-h" class="rise"><span>Do these six things before you pay anyone</span></h2><p class="lead">All free. The tax credit and refrigerant rules were checked on December 28, 2026.</p></div>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>

  <section class="hv-cost ruled" id="hv-cost" aria-labelledby="hv-cost-h">
    <div class="wrap">
      <h2 id="hv-cost-h" class="rise"><span>What our HVAC SEO services cost, and what they have to earn</span></h2>
      <p class="lead">Our HVAC SEO plans run from $${low} to $${high} a month, plus setup. To see what that has to earn, use your profit, not your sales. A big install at a thin margin leaves you less than the invoice suggests.</p>
      <div class="hv-cost__in">
        <form id="hv-sum" class="hv-sum" novalidate>
          <h3>Would it pay for you?</h3>
          <label for="hv-p">Plan</label>
          <select id="hv-p" name="plan">${plans.map(p=>`<option data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}</option>`).join("")}</select>
          <div class="hv-pair">
            <div><label for="hv-g">Profit on an average job</label><span class="hv-in"><i>$</i><input id="hv-g" name="profit" type="number" inputmode="numeric" min="1" value="400"></span></div>
            <div><label for="hv-r">Calls you turn into jobs</label><span class="hv-in"><input id="hv-r" name="rate" type="number" inputmode="numeric" min="1" max="100" value="60"><i>%</i></span></div>
          </div>
          <div class="hv-out" id="hv-out" aria-live="polite"></div>
          <p class="hv-src">$400 and 60% are only examples, so type your own. Profit means what is left after parts, equipment and labor. We used today's price and spread the setup fee over 12 months. Ad spend is not included.</p>
        </form>
        <aside class="hv-price" aria-labelledby="hv-price-h">
          <h3 id="hv-price-h">Starter plan</h3>
          <p class="hv-price__n"><b>$${low}</b> a month</p>
          <p class="hv-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="hv-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
      <h3 class="hv-steps__h">What happens after you book</h3>
      <ol class="hv-steps">
        <li><b>The call</b><p>30 minutes, free. We look at how you show up for heating and for cooling, and tell you what to fix first.</p></li>
        <li><b>Month 1</b><p>We set up your Google and Yelp profiles, turn on missed-call text-back, and pick five services, next season's first.</p></li>
        <li><b>Month 2</b><p>We work on the page for each of those services and start two articles a month.</p></li>
        <li><b>Month 3</b><p>We go through your calls, reviews and rankings with you, then fix what is not moving.</p></li>
      </ol>
    </div>
  </section>

  <section class="hv-ask ruled" aria-labelledby="hv-ask-h">
    <div class="wrap">
      <h2 id="hv-ask-h" class="rise"><span>Ask every HVAC SEO company these five questions</span></h2>
      <p class="lead">Ask us too. Here is what we would say.</p>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from HVAC owners</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("hvac").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
