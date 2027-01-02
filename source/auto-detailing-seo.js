// The words and layout of auto-detailing-seo.html. build.js passes in the shared parts of the site.
// Main search: "auto detailing seo". Also answers: "seo for detailers", "auto detailing seo company", "seo for ppf shops", "ceramic coating seo".
const FAQ=[
 ["How much does auto detailing SEO cost?",p=>`Our Starter plan is $${p.now} a month plus ${p.fee}. It covers your Google and Yelp profiles, SEO for five service pages, two articles a month and missed-call text-back.`],
 ["How long does it take?","Often months. Google says some changes show within hours and others can take several months. Fixes to your Google profile can show sooner than new pages, and a new website in a busy city takes longest. See <a href=\"how-long-does-seo-take.html\">what to do in the first three months</a>."],
 ["Do PPF and ceramic coating need separate pages?","Yes, if you sell both. One protects against rock chips and the other makes the car easier to clean, so buyers ask different things. A shared page tends to answer neither one well."],
 ["I am a mobile detailer. Does this work without a shop?","Yes. If customers never come to you, Google asks you to hide your address and set the area you serve instead. Your reviews and photos count the same way."],
 ["Can I do some of this myself?","Yes, a lot of it. Your Google profile, your photos and your reviews cost nothing but time. Many owners start there and get help with the website pages later."],
 ["Does this help me show up in ChatGPT?","It can. ChatGPT and Google's AI answers read public pages and business profiles, so plain service pages with real facts give them something to use. Nobody can promise a mention. Here is <a href=\"rank-in-chatgpt.html\">how to set it up</a>."],
 ["Who keeps my website and Google profile if I leave?","You do. Your website, your domain, your pages and primary ownership of your Google Business Profile stay yours."],
 ["Can you guarantee a spot on Google?","Nobody controls Google, so be careful with anyone who says they do. Our Dominate plan does have a results guarantee: top 3 on Google Maps in 90 days, or the next month is free. That is a promise about your bill, not about what Google will do. See <a href=\"how-to-choose-an-seo-company.html\">how to choose an SEO company without getting scammed</a>."]];
const PAGES=[
 ["Full detail","car detailing near me",["What is included, inside and out","How long you keep the car","A starting price for a car, an SUV and a truck"]],
 ["Paint correction","swirl marks on black paint",["Which marks come out and which stay","One step or more, and why it matters","Close-up photos under a light, before and after"]],
 ["Ceramic coating","is ceramic coating worth it",["What it does, and that it will not stop rock chips","The prep you do before it goes on","How to wash the car afterwards"]],
 ["Paint protection film","ppf full front cost",["What each package covers, shown on a car","How you handle edges and seams","What the film warranty covers, and what it does not"]]];
const FIRST=[
 ["Search like a customer",`Use our <a href="index.html#free-check">free check</a> with your main service and your town. It opens the real searches, with no sign-up.`],
 ["Check your main category","Open your Google profile and make sure the main category matches the work you want most. Then list every service by name."],
 ["Post the finished car","Add photos from this week's jobs: the whole car, then a close-up. Say what was done and in which town."],
 ["Ask for the review at pickup","The customer is looking at the car right then. Send the direct link. Never offer a discount for a review, because Google does not allow it."],
 ["Say what changes the price","You do not need a full price list. List what moves the number: size of the car, condition of the paint, how much of it gets covered."],
 ["Set up a missed-call text","Many phones can send a quick reply when you cannot pick up. Ask what car it is and which service they want."]];
module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const s=plans.find(p=>p.id=="starter"),price={now:usd(s.price-SALE),fee:s.fee.replace(/^Plus /,"")};
 const faq=FAQ.map(([q,a])=>[q,typeof a=="function"?a(price):a]);
 const url="https://marcoseo.com/auto-detailing-seo.html";
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Auto detailing SEO",serviceType:"Search engine optimization for auto detailing, paint protection film and ceramic coating shops",url,provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:faq.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:a}}))}]});
 // The example Google page, with a made-up detailing shop in place of the made-up roofer
 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("auto-detailing-seo.js: the shared screen no longer has: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><path d="M16 7c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z" fill="#FF9254"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M8 20l4-8h8l4 8z" fill="#fff"/></svg>';
 const favs=serp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const screen=swap(serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,""),[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","ceramic coating near me"],["roofer+near+me","ceramic+coating+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Ceramic Coating &amp; PPF | Oakridge Auto Studio"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Detailing, paint correction, film and <b>ceramic coating near</b> you. See finished cars and ask for a quote."],
  ["Oakridge Roofing Co.","Oakridge Auto Studio"],["oakridgeroofing.com","oakridgeautostudio.com"],["Roofing contractor","Car detailing service"],
  ["Fast, honest quote and fixed our leak the same afternoon.","They showed me the paint before and after, and told me how to wash it."],
  ["How do I know if my roof needs a repair?","Is ceramic coating worth it?"],["Can a roof leak be fixed in the rain?","How long does ceramic coating last?"],["Who do I call for a leaking roof?","Should I get PPF or ceramic coating?"],["How long does a roof repair take?","Do I need paint correction first?"],
  ["Summit Ridge Roofing","Summit Ridge Detailing"],["summitridgeroofing.com/emergency","summitridgedetailing.com/services"],
  ["Emergency Roof Leak Repair &amp; Tarping","Mobile Detailing &amp; Coatings"],["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","We come to your home or office. Interior, exterior and coating packages for cars, trucks and SUVs."],
  ["Free Leak Estimate","Packages"],["Storm Repair","Gallery"]]);
 // The example text thread: a call missed in the middle of an install
 const phone=swap(shots.follow.replace("shot--night","ds-phone"),[
  ["9:48","2:16"],["9:47 PM","2:14 PM"],
  ['<p class="bub-in r">Hi, is anyone there? My roof just started leaking.</p>'.replace(" r\"","\""),'<p class="bub-out">Sorry we missed your call. We are in the middle of an install. What car is it, and what are you looking for?</p>'],
  ['<div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.</p></div><p class="i-sent">Delivered</p>','<p class="i-sent">Delivered</p><p class="bub-in">New truck, 200 miles on it. How much for PPF on the front?</p><p class="bub-out">Good time to do it. Can you bring it by Thursday at 10? We will look at the paint and give you a price.</p>'],
  ["8 works. Thank you!","10 works. Thanks!"],["Booked for 8:00 AM","Booked: Thu 10:00 AM"]]);
 return head("Auto Detailing SEO for PPF and Ceramic Coating Shops | MarcoSEO","Auto detailing SEO in plain words: what it is, what to put on your PPF and ceramic coating pages, what it costs and what you can do free this week.","Auto detailing SEO for PPF and ceramic coating shops",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("detailing")+`
<main id="main" class="detailing">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Auto detailing SEO for shops that do PPF and coatings.</h1>
        <p>We help car owners nearby find your shop on Google, then text back the calls you miss with film in your hands.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
      </div>
      ${screen}
    </div>
  </section>

  <section class="ds-what ruled" aria-labelledby="ds-what-h">
    <div class="wrap">
      <h2 id="ds-what-h" class="rise"><span>What is auto detailing SEO?</span></h2>
      <p class="ds-big">It is the work that helps your shop show up when someone nearby searches for detailing, ceramic coating or paint protection film. You do not pay Google for these spots.</p>
      <div class="ds-fit">
        <div><h3>It is worth paying for if</h3><ul class="ticks">${["You want more coating and film jobs, and have room for them","You have photos of your own finished cars","You can give it months, not days"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></div>
        <div><h3>Wait if</h3><ul class="ds-wait"><li>You are already booked out and happy</li><li>You opened last month and need cars this week</li><li>You have only a few reviews. Start with those, they are free</li></ul></div>
      </div>
    </div>
  </section>

  <section class="ds-pages ruled" aria-labelledby="ds-pages-h">
    <div class="wrap">
      <h2 id="ds-pages-h" class="rise"><span>What each service page should answer</span></h2>
      <p class="lead">Someone pricing film and someone booking a wash want different things. Give each service its own page and answer these first.</p>
      <div class="ds-cards">${PAGES.map(([n,q,a])=>`<article><h3>${n}</h3><p class="ds-q">${I("search")}<span>${q}</span></p><ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("")}</div>
      <p class="ds-src">The searches are examples of what a car owner might type. For more on the last two, read about <a href="ceramic-coating-marketing.html">ceramic coating marketing</a> and <a href="ppf-marketing.html">PPF marketing</a>.</p>
    </div>
  </section>

  <section class="ds-call ruled" aria-labelledby="ds-call-h">
    <div class="wrap ds-call__in">
      <div>
        <h2 id="ds-call-h" class="rise"><span>You cannot answer the phone in the middle of an install</span></h2>
        <p class="lead">The caller may just try the next shop on the list. A text that goes out right away gives them a reason to wait for you.</p>
        <dl>
          <div><dt>Starter</dt><dd>Missed calls get a text back. You take over the chat when your hands are free.</dd></div>
          <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts day and night, gives quotes and books the visit.</dd></div>
        </dl>
      </div>
      <div class="ds-stage" aria-hidden="true">${phone}</div>
    </div>
  </section>

  <section class="ds-first ruled" aria-labelledby="ds-first-h">
    <div class="wrap">
      <h2 id="ds-first-h" class="rise"><span>Six things to do free this week</span></h2>
      <ol>${FIRST.map(([t,p])=>`<li><h3>${t}</h3><p>${p}</p></li>`).join("")}</ol>
      <p class="ds-src">Google says local results depend on relevance, distance and how well known you are, and that you cannot pay for a better local spot. Sources: <a href="https://support.google.com/business/answer/7091" target="_blank" rel="noopener">local ranking<span class="vh"> (opens in a new tab)</span></a> and <a href="https://support.google.com/business/answer/3474122" target="_blank" rel="noopener">getting reviews<span class="vh"> (opens in a new tab)</span></a>.</p>
    </div>
  </section>

  <section class="ds-us ruled" aria-labelledby="ds-us-h">
    <div class="wrap ds-us__in">
      <div>
        <h2 id="ds-us-h" class="rise"><span>What happens after you call us</span></h2>
        <dl>
          <div><dt>The call</dt><dd>30 minutes, free. We look at how your shop shows up now and tell you what to fix first.</dd></div>
          <div><dt>Month 1</dt><dd>We set up your Google and Yelp profiles, turn on missed-call text-back and pick the five services you want more of.</dd></div>
          <div><dt>Month 2</dt><dd>We work on the page for each of those services and start two articles a month.</dd></div>
          <div><dt>Month 3</dt><dd>We go through your calls, reviews and rankings with you, then fix what is not moving.</dd></div>
        </dl>
      </div>
      <aside class="ds-price" aria-labelledby="ds-price-h">
        <h3 id="ds-price-h">Starter plan</h3>
        <p class="ds-price__n"><b>$${price.now}</b> a month</p>
        <p class="ds-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
        <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
        <a class="ds-price__all" href="index.html#pricing">Compare all plans</a>
      </aside>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions from detailers</span></h2>
      <div class="asks">
        ${faq.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>
`+end()+foot("detailing")};
