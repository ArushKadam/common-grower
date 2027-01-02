// The words and layout of ppf-marketing.html and ceramic-coating-marketing.html. build.js passes in the shared parts of the site.
// Main searches: "ppf marketing" and "ceramic coating marketing". Sources and who ranks: keywords/page-plans/ppf-coating-plan.md in the main folder.
// Voice: copy/business-voice.md
const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const XPEL="https://www.xpel.com/warranty-information",FUSION="https://assets.contentstack.io/v3/assets/blt4d9a5b94323eb907/blt59f2e787fb7f3988/6811070eb5716cfc62365890/Fusion_Plus_Prem_V2_Warranty_Help_Center_V3.pdf",CPRO="https://ceramicpro.com/what-does-a-9h-ceramic-coating-not-do/",SCRS="https://www.repairerdrivennews.com/2025/07/23/scrs-corrects-common-industry-misconceptions-on-ceramic-coatings/",
 FTC="https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business",REVIEWS="https://support.google.com/business/answer/3474122";

// ---------- PPF ----------
// [name, what is covered, what stays bare, what the page should say]
const COVER=[
 ["Partial front","The bumper, the mirrors and the first part of the hood and fenders.","The rest of the hood, where the film stops in a line.","Show a close photo of that line, so nobody is surprised by it at pickup."],
 ["Full front","The bumper, the mirrors, the whole hood and both front fenders.","The doors, the roof and everything behind them.","Say if headlights are included, so nobody has to ask."],
 ["Full car","Every painted panel.","The glass, the wheels and the trim, unless you add them.","Say how many days you keep the car, and what comes off it."]];
const BUYER=[
 ["Which parts of my car get covered?","A drawing or photo for each package, with the covered panels marked."],
 ["What will it cost?","A starting price for each package. Then what moves it: the car, the film, and how much has to come off."],
 ["Will I see the edges?","Close photos of a hood edge, a door cup and a bumper corner from your own jobs."],
 ["How long will you have my car?","The number of days, and when they can wash it after."],
 ["What if a rock tears the film?","What you charge to replace one panel. The film warranty may not cover it, so say it yourself."]];
const SOURCES=[
 ["Google search and Maps","People who already want film and are choosing a shop","List paint protection film as its own service, with photos","Starter"],
 ["Drivers you already know","Coating and detail customers who just changed cars","Text them when they mention a new car","Growth"],
 ["Photos and short posts","People who want to see your edges before they trust you","Post one close-up from each install, with the car and the town","Growth"],
 ["Dealers, body shops and tint shops","Drivers who just picked up a car or had a panel painted","Visit two nearby and leave finished photos and a price sheet","Dominate"],
 ["Google and Yelp ads","Filling open days while the free spots build up","Wait until your film page answers the five questions above","Dominate"]];
const PPF_FIRST=[
 ["Use all three names","Some drivers type PPF. Others type paint protection film or clear bra. Put all three on your film page, once each, in a normal sentence."],
 ["Photograph the hard parts","Anyone can shoot a shiny hood. Take the bumper corner, the badge and the door cup. Those are the places film is hard to fit, so they show your skill."],
 ["Ask when the car arrives","If a caller is waiting on a new car, write down the delivery date and offer a day close to it. Fewer miles, fewer chips under the film."],
 ["Send three questions back","What car is it? How many miles? Front or full car? With those you can give a real price range by text."],
 ["Count your last ten film jobs","Which cars were they? If four were the same truck, that truck should be the first photo on your page."],
 ["Ask for a review that names the job",`Send the link at pickup and ask them to mention the car and the film. Do not offer money off. Google ${out(REVIEWS,"does not allow that")}.`]];
const PPF_FAQ=[
 ["How much does PPF marketing cost?",p=>`Our Starter plan is $${p.now} a month plus ${p.fee}. That covers your Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back. Google and Yelp ads come with the Dominate plan, and what you pay Google or Yelp is extra.`],
 ["Should I run ads or work on Google first?","Fix the page first, whichever you choose. An ad sends people to the same page, and a page with no prices or edge photos can waste the click. After that, ads can bring calls sooner, but you pay for each click. Free spots take longer."],
 ["Does each package need its own page?","Not at first. Start with one strong film page that shows every package. Split out a full car page later, if you have enough of your own photos and answers to fill it."],
 ["Should I put prices on the page?","A starting price, yes. Buyers are going to compare anyway, and a number helps the wrong ones leave early. Say what makes it go up."],
 ["Do I need to name the film brand?","Yes. Buyers look up the brand and its warranty. Say which film you use, link to its warranty and add what your shop covers on top."],
 ["Does this help me show up in ChatGPT?","It can. ChatGPT and Google's AI answers read public pages and business profiles, so plain service pages with real facts give them something to use. Nobody can promise a mention. Here is <a href=\"rank-in-chatgpt.html\">how to set it up</a>."],
 ["Who keeps my website and Google profile if I leave?","You do. Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours."],
 ["Can you promise me a number of film jobs?","No. We cannot know how many people near you want film this month, or how you price it. We can show you the calls, the reviews and where you rank, and tell you what we would change."]];

// ---------- ceramic coating ----------
const {hood,hoodJs}=require("./coating-hood.js");
const CLAIMS=[
 ["Stops rock chips","Makes washing easier and helps with light marks. For rock chips, ask us about film.",`Ceramic Pro, a coating maker, says coatings ${out(CPRO,"do not give enough protection from rock chips")}.`],
 ["9H, so it will not scratch","It can resist light scratches. It will not stop a key, a branch or a gritty sponge.",`9H is a ${out(CPRO,"grade on a pencil hardness scale")}, not a promise about scratches.`],
 ["No more water spots","Water beads and runs off, but dry the car. Hard water can still leave spots.",`XPEL's coating warranty ${out(FUSION,"leaves out water spots")}. Minerals stay behind when the water dries.`],
 ["Wash it half as often","Keep washing it as you do now. It should just take less work.",`A speaker for the Society of Collision Repair Specialists called ${out(SCRS,"longer gaps between washes")} a common mistake.`],
 ["Lasts ten years, guaranteed","Name the coating, the years in its warranty and what the owner has to do to keep it.",`US ad rules say you need ${out(FTC,"proof before the ad runs")}.`]];
const QUOTE=[
 ["Wash and clean the paint","Takes off the grit and iron that would get sealed under the coating"],
 ["Paint correction, one step","Removes light swirls. Deep scratches will stay, and we will show you which"],
 ["Coating, two layers","The product name and the years in its warranty go here"],
 ["Pickup and first wash lesson","How to wash it, what to avoid, and the date of your first check"]];
const CC_FIRST=[
 ["Read your own page out loud","Cross out anything you would not say to a customer standing next to the car. Start with the five claims above."],
 ["Show one car, start to finish","The paint before, the paint after correction, then the coating. Three photos of the same panel in the same light."],
 ["Say who should not buy it","If someone wants rock chip protection, send them to film. If the car is being sold next month, suggest a polish. People remember that."],
 ["Explain the bottle on the shelf","Some callers have seen a spray coating for a few dollars. Tell them what it does well, and what your prep adds."],
 ["Look up last year's coatings","List every car you coated 11 months ago. Text those owners this week about a check and a wash."],
 ["Ask for the review twice",`Send the link at pickup. If they have not written one, send it again after their first wash, when they have felt the difference. Do not offer a free wash for it. Google ${out(REVIEWS,"does not allow that")}.`]];
const CC_FAQ=[
 ["How much does ceramic coating marketing cost?",p=>`Our Starter plan is $${p.now} a month plus ${p.fee}. That covers your Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back. Reminder texts for yearly checks come with the Growth plan.`],
 ["Should coating and PPF share a page?","No, if you sell both. A coating buyer wants an easier wash and more shine. A film buyer is worried about rocks. Give each its own page, and link the two for people who are not sure."],
 ["How do I compete with cheap spray coatings?","Do not argue with them. Explain the prep. A spray goes on over whatever is already on the paint, and your price is mostly for the hours before the coating goes on."],
 ["Should I put coating prices online?","Yes, a starting price by size of car. Then say what adds to it, such as deep swirls or a second correction step. If you leave the price out, expect it to be the first question on every call."],
 ["I coat cars at the customer's home. Does this work?","Yes. Say where you work, and what you need when you get there, such as a garage, power and water. On Google, hide your address and set the towns you serve."],
 ["Can I show up for the coating brand I install?","You can try. If you are certified, say so on that coating page, name the coating and link to your listing on the brand's installer page. Claim only what you hold, and check the brand's rules before you use its logo. Nobody can promise a place."],
 ["Does this help me show up in ChatGPT?","It can. ChatGPT and Google's AI answers read public pages and business profiles, so plain service pages with real facts give them something to use. Nobody can promise a mention. Here is <a href=\"rank-in-chatgpt.html\">how to set it up</a>."],
 ["Who keeps my website and Google profile if I leave?","You do. Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours."],
 ["How long before I get more coating jobs?","Often months for new pages, and sooner for fixes to your Google profile. Calling back last year's coating customers can be quicker than either, and it is free."]];

module.exports=({head,nav,foot,end,ask,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const s=plans.find(p=>p.id=="starter"),price={now:usd(s.price-SALE),fee:s.fee.replace(/^Plus /,"")};
 const make=list=>list.map(([q,a])=>[q,typeof a=="function"?a(price):a]);
 const ld=(name,type,file,faq)=>`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name,serviceType:type,url:"https://marcoseo.com/"+file,provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:faq.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:a.replace(/<[^>]+>/g,"")}}))}]})}</script>\n`;
 const fit=(yes,no)=>`<div class="ds-fit">
        <div><h3>It is worth paying for if</h3><ul class="ticks">${yes.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></div>
        <div><h3>Wait if</h3><ul class="ds-wait">${no.map(x=>`<li>${x}</li>`).join("")}</ul></div>
      </div>`;
 const first=(id,title,list)=>`<section class="ds-first ruled" aria-labelledby="${id}">
    <div class="wrap">
      <h2 id="${id}" class="rise"><span>${title}</span></h2>
      <ol>${list.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
    </div>
  </section>`;
 const us=(id,title,steps)=>`<section class="ds-us ruled" aria-labelledby="${id}">
    <div class="wrap ds-us__in">
      <div>
        <h2 id="${id}" class="rise"><span>${title}</span></h2>
        <dl>${steps.map(([t,p])=>`<div><dt>${t}</dt><dd>${p}</dd></div>`).join("")}</dl>
      </div>
      <aside class="ds-price" aria-labelledby="${id}-price">
        <h3 id="${id}-price">Starter plan</h3>
        <p class="ds-price__n"><b>$${price.now}</b> a month</p>
        <p class="ds-price__s">${SALE?"Christmas Sale price. ":""}${s.fee}.</p>
        <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
        <a class="ds-price__all" href="index.html#pricing">Compare all plans</a>
      </aside>
    </div>
  </section>`;
 const asks=(id,title,faq)=>`<section class="quick ruled" aria-labelledby="${id}">
    <div class="wrap">
      <h2 id="${id}" class="rise"><span>${title}</span></h2>
      <div class="asks">
        ${faq.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`;

 // The car at the top. It starts as a picture, then website/assets/car/film.js lays the film on once the page has loaded.
 // Without WebGL, or with reduced motion or data saving on, the buttons swap between the three pictures. The pictures come from source/ppf-photo.
 const start=0,PIC=["partial","front","full"];
 const picker=`<figure class="pf-car">
        <div class="pf-stage">
          <picture><source media="(max-width: 680px)" srcset="assets/car/${PIC[start]}-1080.webp"><img src="assets/car/${PIC[start]}.webp" alt="A dark grey car with film on the front, shown in orange" width="1600" height="900" fetchpriority="high"></picture>
        </div>
        <div class="pf-tabs" role="group" aria-label="Pick a film package">${COVER.map(([n],i)=>`<button type="button" aria-pressed="${i==start}">${n}</button>`).join("")}</div>
        <figcaption>
          <dl aria-live="polite"><div><dt><i class="pf-on"></i>Film</dt><dd>${COVER[start][1]}</dd></div><div><dt><i></i>Bare</dt><dd>${COVER[start][2]}</dd></div><div><dt>On your page</dt><dd>${COVER[start][3]}</dd></div></dl>
          <p class="ds-src">An example. Packages differ from shop to shop. Real film is clear. It is orange here so you can see it.</p>
        </figcaption>
      </figure>`;
 const pickerJs=`<script>(()=>{const C=${JSON.stringify(COVER)},PIC=${JSON.stringify(PIC)},f=document.querySelector(".pf-car"),s=f.querySelector(".pf-stage"),b=[...f.querySelectorAll("button")],d=f.querySelectorAll("dd"),dl=f.querySelector("dl"),img=s.querySelector("img"),src=s.querySelector("source");
let car,at=${start},touched=false;
const pick=i=>{at=i;b.forEach((y,j)=>y.setAttribute("aria-pressed",i==j));d.forEach((y,j)=>y.textContent=C[i][j+1]);
img.alt="A dark grey car. Film, shown in orange: "+C[i][1];
if(car)car.set(i);else{src.srcset="assets/car/"+PIC[i]+"-1080.webp";img.src="assets/car/"+PIC[i]+".webp"}};
b.forEach((x,i)=>x.addEventListener("click",()=>{touched=true;pick(i)}));
if(matchMedia("(prefers-reduced-motion: reduce)").matches||(navigator.connection&&navigator.connection.saveData))return;
const load=async()=>{try{const m=await import("./assets/car/film.js"),c=await m.mount(matchMedia("(max-width: 680px)").matches,at);c.set(at,true);car=c;s.append(c.canvas);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
c.canvas.addEventListener("webglcontextlost",()=>{car=null;s.classList.remove("is-live");c.canvas.remove();pick(at)});
requestAnimationFrame(()=>s.classList.add("is-live"));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!touched&&car){dl.removeAttribute("aria-live");pick(1);setTimeout(()=>dl.setAttribute("aria-live","polite"),50)}},1100)}},{threshold:.6}).observe(s)}catch(e){console.info("The film effect could not start, so the picture stays.",e.message)}};
const soon=()=>new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();(window.requestIdleCallback||setTimeout)(load)}},{rootMargin:"200px"}).observe(s);
document.readyState=="complete"?soon():addEventListener("load",soon)})()</script>`;

 const pf=make(PPF_FAQ);
 const ppf=head("PPF Marketing for Paint Protection Film Shops | MarcoSEO","PPF marketing in plain words: what film buyers need to see before they ask for a quote, where the jobs come from, what it costs and what to do free this week.","PPF marketing for paint protection film shops",
  ld("PPF marketing","Marketing for paint protection film shops","ppf-marketing.html",pf)+END_FONTS)+nav("ppf")+`
<main id="main" class="detailing film">
  <section class="duo pf-hero">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>PPF marketing for shops that want more film jobs.</h1>
        <p>We help drivers nearby find your paint protection film page, see what each package covers and ask you for a quote.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
      </div>
      ${picker}
    </div>
  </section>

  <section class="ds-what ruled" aria-labelledby="pf-what-h">
    <div class="wrap">
      <h2 id="pf-what-h" class="rise"><span>What is PPF marketing?</span></h2>
      <p class="ds-big">It is everything that helps a driver choose your shop for film: showing up on Google, a page that answers their questions, photos of your edges, reviews, and a quick reply when they write.</p>
      ${fit(["You want more film work and have the bay time for it","You have close photos of your own installs","Your price is fair, but people keep asking what it includes"],["You are still learning film and your edges are not ready for close-ups","You are booked for weeks and happy with that","You need cars in the bay by Friday. Call past customers first"])}
    </div>
  </section>

  <section class="ds-buyer ruled" aria-labelledby="pf-buyer-h">
    <div class="wrap">
      <h2 id="pf-buyer-h" class="rise"><span>Five questions your film page should answer</span></h2>
      <p class="lead">Film costs more than a detail, so people check more before they call. If your page leaves these out, they have to phone you or look at the next shop.</p>
      <dl class="pf-rows">${BUYER.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <section class="ds-rock ruled" aria-labelledby="pf-rock-h">
    <div class="wrap pf-two">
      <div>
        <h2 id="pf-rock-h" class="rise"><span>Tell buyers what the film warranty leaves out</span></h2>
        <p class="lead">People buy film because of rocks. Yet the ${out(XPEL,"XPEL warranty for its Ultimate Plus film")} covers yellowing, cracking, blistering and lifting for ten years, and leaves out damage from rocks and road debris.</p>
        <p class="lead">That is fair. The film is there to take the hit. But a customer who finds out later may feel tricked, so say it first. Check the warranty for the film you use, because brands differ.</p>
      </div>
      <figure class="pf-note">
        <figcaption>Words you can use on your page</figcaption>
        <blockquote><p>The film takes the hit so your paint does not have to. If a rock tears it, we can replace that one panel, starting at $[your price].</p><p>The maker's warranty is for the film itself: yellowing, cracking, blistering or lifting. It does not cover rock damage.</p></blockquote>
      </figure>
    </div>
  </section>

  <section class="ds-from ruled" aria-labelledby="pf-from-h">
    <div class="wrap">
      <h2 id="pf-from-h" class="rise"><span>Where your next film job can come from</span></h2>
      <p class="lead">You do not need all five. Start at the top, and add the next one when the first is working.</p>
      <div class="pf-table" role="table" aria-label="Where film jobs come from">
        <div class="pf-tr pf-tr--h" role="row"><span role="columnheader">Source</span><span role="columnheader">Good for</span><span role="columnheader">Start free</span><span role="columnheader">We do it in</span></div>
        ${SOURCES.map(([a,b,c,d])=>`<div class="pf-tr" role="row"><h3 role="rowheader">${a}</h3><p role="cell">${b}</p><p role="cell"><em aria-hidden="true">Start free</em>${c}</p><p role="cell"><em aria-hidden="true">We do it in</em>${d}</p></div>`).join("\n        ")}
      </div>
      <p class="ds-src">Each plan includes everything in the one before it. Ad spend is extra. See <a href="index.html#pricing">all three plans</a>.</p>
    </div>
  </section>

  ${first("pf-first-h","Six free things to do this week",PPF_FIRST)}

  ${us("pf-us-h","What we do for a film shop",[["The call","30 minutes, free. We search for film in your town with you and look at what a buyer sees."],["Month 1","We set up your Google and Yelp profiles with film as its own service, and turn on missed-call text-back."],["Month 2","We work on your film page and the other four services you choose, using your photos. Two articles a month start."],["Month 3","We go through your calls, reviews and rankings together and change what is not working."]])}

  ${asks("pf-quick-h","Questions from film shops",pf)}
  <p class="pf-more wrap">Also sell coatings? Read about <a href="ceramic-coating-marketing.html">ceramic coating marketing</a>. For the Google side of the whole shop, see <a href="auto-detailing-seo.html">auto detailing SEO</a>.</p>
${pickerJs}
`+end()+foot("ppf");

 // An example of the page a coating shop should have
 const sheet=`<figure class="cc-sheet">
        <figcaption>Example of a coating page</figcaption>
        <p class="cc-sheet__shop">Oakridge Auto Studio</p>
        <p class="cc-sheet__t">Ceramic coating</p>
        <dl>
          <div><dt>What it does</dt><dd>Water beads, dirt lets go more easily, and the paint looks deeper.</dd></div>
          <div><dt>What it does not do</dt><dd>Stop rock chips. For that, ask us about film.</dd></div>
          <div><dt>What you pay for</dt><dd>Mostly the prep: cleaning and correcting the paint first.</dd></div>
          <div><dt>What happens after</dt><dd>We show you how to wash it, then check it once a year.</dd></div>
        </dl>
      </figure>`;
 const dateJs=`<script>(()=>{const f=document.getElementById("cc-date"),o=document.getElementById("cc-out"),t=new Date(),p=n=>String(n).padStart(2,"0");
const say=()=>{const m=/^(\\d{4})-(\\d\\d)-(\\d\\d)$/.exec(f.value);if(!m||+m[1]<2000){o.textContent="Pick the day you coated the car.";return}
const at=n=>new Date(Date.UTC(+m[1]+1,m[2]-1,+m[3]+n)).toLocaleDateString("en-US",{timeZone:"UTC",month:"long",day:"numeric",year:"numeric"});
o.innerHTML="Check it between <b>"+at(-30)+"</b> and <b>"+at(30)+"</b>."};
f.value=t.getFullYear()+"-"+p(t.getMonth()+1)+"-"+p(t.getDate());f.addEventListener("input",say);say();document.querySelector(".cc-tool").hidden=false})()</script>`;
 const cf=make(CC_FAQ);
 const coating=head("Ceramic Coating Marketing for Detail Shops | MarcoSEO","Ceramic coating marketing in plain words: five claims to fix on your page, how to explain the price, how to bring customers back each year and what it costs.","Ceramic coating marketing for detail shops",
  ld("Ceramic coating marketing","Marketing for ceramic coating and detail shops","ceramic-coating-marketing.html",cf)+END_FONTS)+nav("coating")+`
<main id="main" class="detailing film">
  <section class="duo cc-hero">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Ceramic coating marketing for detail shops.</h1>
        <p>We help car owners nearby find your coating page, understand what they are paying for and come back for the yearly check.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
      </div>
      ${hood}
    </div>
  </section>

  <section class="ds-what ruled" aria-labelledby="cc-what-h">
    <div class="wrap">
      <h2 id="cc-what-h" class="rise"><span>What is ceramic coating marketing?</span></h2>
      <p class="ds-big">It is how a car owner goes from "is this worth it?" to booking your shop. Most of the work is explaining: what the coating does, what the prep costs, and how to look after it.</p>
      ${fit(["You do proper prep and want to be paid for it","People ask your price, then go quiet","You have coated cars you could bring back each year"],["You have not picked a coating you trust yet","You have no photos of your own work. Take those first","You want to win on the lowest price. This will not help"])}
    </div>
  </section>

  <section class="ds-claims ruled" aria-labelledby="cc-claims-h">
    <div class="wrap">
      <h2 id="cc-claims-h" class="rise"><span>Five coating claims to fix on your page</span></h2>
      <p class="lead">A big claim can win the job and lose the customer, the day they find a rock chip. Here is what to write in their place.</p>
      <div class="cc-claims">${CLAIMS.map(([a,b,c])=>`<article><p class="cc-old"><span>Instead of</span><s>${a}</s></p><div><p class="cc-new"><span>Write</span>${b}</p><p class="cc-why">${c}</p></div></article>`).join("")}</div>
    </div>
  </section>

  <section class="ds-page ruled" aria-labelledby="cc-page-h">
    <div class="wrap pf-two">
      <div>
        <h2 id="cc-page-h" class="rise"><span>Four things to put on your coating page</span></h2>
        <p class="lead">Put the limits right next to the promise. A buyer who knows both before they pay has less to be upset about later.</p>
        <p class="lead">Then add your own photos and a starting price.</p>
      </div>
      ${sheet}
    </div>
  </section>

  <section class="ds-quote ruled" aria-labelledby="cc-quote-h">
    <div class="wrap pf-two">
      <div>
        <h2 id="cc-quote-h" class="rise"><span>Show what the price pays for</span></h2>
        <p class="lead">If your quote is one number, people can only compare it with another number. Break it into the steps and they can see the hours.</p>
        <p class="lead">Use the same four lines on your page, in your texts and on the invoice.</p>
      </div>
      <figure class="cc-quote">
        <figcaption>Example quote. Use your own steps and prices</figcaption>
        <ol>${QUOTE.map(([a,b])=>`<li><div><h3>${a}</h3><p>${b}</p></div><span>$[price]</span></li>`).join("")}</ol>
      </figure>
    </div>
  </section>

  <section class="ds-year ruled" aria-labelledby="cc-year-h">
    <div class="wrap pf-two">
      <div>
        <h2 id="cc-year-h" class="rise"><span>Bring every coated car back once a year</span></h2>
        <p class="lead">Some warranties need it. XPEL's Fusion Plus Premium V2 coating needs ${out(FUSION,"an inspection every year")} by a certified installer, within 30 days of the anniversary. Miss it and the warranty is void.</p>
        <p class="lead">So a reminder is a favor to the customer, and a visit for you. Other brands have their own rules, so check yours. Our Growth plan sends reminder texts like this one.</p>
      </div>
      <div class="cc-card">
        <div class="cc-tool" hidden>
          <label for="cc-date">When did you coat the car?</label>
          <input id="cc-date" type="date" min="2000-01-01" max="2099-12-31">
          <p id="cc-out" aria-live="polite"></p>
          <p class="ds-src">The first yearly check, using the 30-day rule above. Other brands differ.</p>
        </div>
        <div class="cc-text"><p>Example text</p><blockquote>Hi Sam, it is almost a year since we coated your truck. The warranty needs a check by March 14. Would Tuesday or Thursday work?</blockquote></div>
      </div>
    </div>
  </section>

  ${first("cc-first-h","Six free things to do first",CC_FIRST)}

  ${us("cc-us-h","What we do for a coating shop",[["The call","30 minutes, free. We read your coating page with you, the way a first-time buyer would."],["Month 1","We set up your Google and Yelp profiles with coating as its own service, and turn on missed-call text-back."],["Month 2","We rewrite your coating page and work on the other four services you choose. Two articles a month start."],["Month 3","We go through your calls, reviews and rankings together and change what is not working."]])}

  ${asks("cc-quick-h","Questions from coating shops",cf)}
  <p class="pf-more wrap">Also install film? Read about <a href="ppf-marketing.html">PPF marketing</a>. For the Google side of the whole shop, see <a href="auto-detailing-seo.html">auto detailing SEO</a>.</p>
${hoodJs}
${dateJs}
`+end()+foot("coating");
 return {ppf,coating}};
