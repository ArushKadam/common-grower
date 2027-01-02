// The words and layout of restaurant-seo.html. build.js passes in the shared parts of the site.
// Main searches: "restaurant seo", "restaurant marketing agency", "local seo for restaurants", "cafe and bakery seo", "brewery seo".

const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const FTC_REVIEWS="https://www.ftc.gov/business-guidance/resources/featuring-online-customer-reviews-guide-platforms";

const CALLS=[
 ["order italian takeout direct","Already a fan","They want your food tonight. If the apps sit above your own site, you pay a cut on your own regular.",["An order button on your site and Google profile","The menu as text, not a sideways PDF","Where to park and pick up"]],
 ["best brunch near me","Hungry within the hour","They are choosing now.",["This weekend's hours and when the kitchen closes","Photos of your real plates and room","A booking or waitlist link near the top"]],
 ["office lunch catering near me","Feeding twenty people","A planner has a date and a budget and no time for phone tag.",["Tray sizes and a price per person","How much notice, and where you deliver","A short form, and a text back when the kitchen is slammed"]],
 ["craft brewery patio and food menu","Picking Friday's spot","Dogs, kids, music and what is on tap.",["This week's taps or case, as text","Patio rules and event nights","A page for private rooms"]]];

const CHECKLIST=[
 ["Publish your menu as plain web text, not a PDF","Search engines and AI tools read dish names, ingredients and prices when they sit on a normal page. Scanned menus hide what you cook from people searching for a specific dish."],
 ["Put your direct Order Online link first on Google","Open your Google Business Profile and set your own ordering page as the preferred link so regulars do not default to a third-party delivery app."],
 ["Separate kitchen hours from bar or patio hours","Google lets you list kitchen, happy hour and brunch hours apart from main doors-open hours. Accurate times stop angry one-star reviews from early or late arrivals."],
 ["Update holiday hours at least seven days ahead","Set special hours for every federal holiday, long weekend and private buyout so Google stops showing your profile as possibly closed."],
 ["Ask for honest reviews without free food or discounts",`Put a quiet table card or receipt link to Google reviews. Federal Trade Commission guidance on ${out(FTC_REVIEWS,"featuring online customer reviews")} warns businesses not to offer freebies for positive reviews or hide honest low ratings.`],
 ["Give catering and private dining their own page","Put headcount minimums, sample menus and inquiry steps on a separate URL so corporate planners and event hosts find you instead of a national catering broker."]];

const MONTHS=[
 ["Month 1","Your own links first","Google and Yelp profiles, your ordering and booking links ahead of the apps', missed-call text-back, and five pages picked from dining, takeout, menu and catering."],
 ["Month 2","The menu as words","We work those five pages, with dishes, prices and diet labels as text, and start two articles a month."],
 ["Month 3","What came direct","We read the dashboard with you and set it beside your app payouts."]];

const PAGE_JS=()=>{
 const f=document.getElementById("rt-sum"),say=document.getElementById("rt-out");
 if(!f||!say)return;
 const sum=()=>{
  const p=f.plan.selectedOptions[0].dataset;
  const orders=+f.orders.value,ticket=+f.ticket.value,comm=+f.comm.value,shift=+f.shift.value;
  if(!(orders>0)||!(ticket>0)||!(comm>=1&&comm<=45)||!(shift>=1&&shift<=100)){
   say.innerHTML="<p>Enter monthly delivery app orders, average subtotal, app fee (1 to 45%), and share shifted to direct orders (1 to 100%).</p>";
   return;
  }
  const gross=orders*ticket;
  const bleedMo=Math.round(gross*(comm/100));
  const bleedYr=bleedMo*12;
  const directCardFee=3;
  const savedPerOrder=ticket*((comm-directCardFee)/100);
  const shiftedOrders=Math.round(orders*(shift/100));
  const savedMo=Math.max(0,Math.round(shiftedOrders*savedPerOrder));
  const savedYr=savedMo*12;
  const planMo=Math.round(+p.month+p.setup/12);
  const netMo=savedMo-planMo;
  say.innerHTML=
   "<p><b>$"+bleedMo.toLocaleString("en-US")+" a month</b> ($"+bleedYr.toLocaleString("en-US")+" a year) goes to third-party app fees.</p>"+
   "<p>Shifting "+shift+"% ("+shiftedOrders.toLocaleString("en-US")+" orders a month) to direct Google Maps orders saves about <b>$"+savedMo.toLocaleString("en-US")+" a month</b> ($"+savedYr.toLocaleString("en-US")+" a year) after a 3% card fee, vs $"+planMo.toLocaleString("en-US")+" a month for "+p.name+".</p>"+
   "<p>"+(netMo>=0?"Net gain after plan cost: about $"+netMo.toLocaleString("en-US")+" a month, before any new dine-in or catering orders.":"You would need about "+Math.ceil(planMo/Math.max(1,savedPerOrder)).toLocaleString("en-US")+" shifted orders a month, or a few new catering jobs, to cover "+p.name+".")+"</p>";
 };
 f.addEventListener("input",sum);f.addEventListener("submit",e=>e.preventDefault());sum();

 const box=document.getElementById("rt-list"),count=document.getElementById("rt-count");
 if(box&&count){
  const boxes=[...box.querySelectorAll("input[type='checkbox']")];
  const upd=()=>{const n=boxes.filter(c=>c.checked).length;count.textContent=n+" of "+boxes.length+" checked on your kitchen list";};
  box.addEventListener("change",upd);upd();
 }
};

module.exports=({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE),setup=p=>+p.fee.match(/\$([\d,]+)/)[1].replace(",","");
 const low=now(s),high=now(plan("dominate")),fee=s.fee.replace(/^Plus /,"");
 for(const[id,w]of[["starter","Missed-call text-back"],["starter","On-page SEO for 5 service pages"],["growth","AI receptionist for calls and texts 24/7"],["growth","Pages for each city"],["dominate","top 3 on Google Maps in 90 days, or the next month is free"]])
  if(!plan(id).list.some(x=>x.includes(w)))throw Error("restaurant-seo.js: the "+id+" plan no longer lists: "+w);

 const FAQ=[
  ["How do we know if diners can find us?","Start with the <a href=\"index.html#free-check\">free check</a> for your food and neighborhood. It costs nothing."],
  ["What does restaurant SEO cost?",`$${low} to $${high} a month, plus setup. Starter is $${low} plus ${fee}: Google and Yelp profiles, five pages, two articles a month and missed-call text-back. Dominate's ad spend is extra. <a href="index.html#pricing">Every plan</a>.`],
  ["Do you have restaurant clients?","Not yet. You would be our first. Oakridge Bistro & Bakery, Karen Lin and the order figures are made up."],
  ["Will this get us off the delivery apps?",`Not all the way. A direct link first on Google and a readable menu can move some regulars. A 25% to 30% app commission is why it is worth trying.`],
  ["What is wrong with our PDF menu?",`It is slow on a phone, and search tools read it poorly. A diner looking for one dish may never reach it.`],
  ["Do we need photos all the time?",`A few honest daylight photos each month beat one old set.`],
  ["Can we offer a free drink for a review?",`No. Google's rules and ${out(FTC_REVIEWS,"the FTC's review guidance")} do not allow paying for reviews or hiding bad ones.`],
  ["Does a bakery or caterer need its own page?",`If you want those orders, yes. A cake order and a patio table are different searches.`],
  ["Can you promise first place on Maps?",`No. ${out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo","Google says no one can")}. Dominate has a billing guarantee: top 3 on Google Maps in 90 days, or the next month is free.`],
  ["Will you take the restaurant next door?","City exclusivity is on Dominate only."],
  ["What do we keep if we stop?","Your website, domain, pages and primary ownership of your Google Business Profile."]];

 const url="https://marcoseo.com/restaurant-seo.html",plain=t=>t.replace(/<[^>]+>/g,"");
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"Service",name:"Restaurant SEO",serviceType:"Search engine optimization and direct-order local marketing for restaurants, cafes, bakeries, breweries and caterers",url,areaServed:"US",provider:{"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"}},
  {"@type":"FAQPage",mainEntity:FAQ.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});

 const swap=(t,list)=>list.reduce((x,[a,b])=>{if(!x.includes(a))throw Error("restaurant-seo.js: shared screen no longer has: "+a);return x.split(a).join(b)},t);
 const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1B1E22"/><circle cx="16" cy="16" r="7" fill="none" stroke="#FF9254" stroke-width="2.5"/></svg>';
 const fav2='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M10 10v12M16 10v12M22 10v12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const baseSerp=serp.replace(/<div class="slot">[\s\S]*?<\/div>\s*(?=<div class="kp">)/,"");
 const favs=baseSerp.match(/<svg class="fav"[\s\S]*?<\/svg>/g);
 const serpScreen=swap(baseSerp,[
  [favs[0],fav],[favs.at(-1),fav2],
  ["roofer near me","neighborhood bistro and bakery near me"],
  ["roofer+near+me","neighborhood+bistro+and+bakery+near+me"],
  ["Roof Repair Near You | Oakridge Roofing Co.","Order Direct &amp; Reserve | Oakridge Bistro &amp; Bakery"],
  ["Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.","Scratch pastries, wood-fired lunch and dinner catering. See the live menu and order direct without delivery app markups."],
  ["Oakridge Roofing Co.","Oakridge Bistro &amp; Bakery"],
  ["oakridgeroofing.com","oakridgebistro.com"],
  ["4.9","4.8"],
  ["(142 Google reviews)","(214 Google reviews)"],
  ["Roofing contractor","Bistro &amp; bakery"],
  ["Fast, honest quote and fixed our leak the same afternoon.","Fresh sourdough at lunch and our direct pickup order was ready right on time."],
  ["How do I know if my roof needs a repair?","Do they offer direct pickup without app markups?"],
  ["Can a roof leak be fixed in the rain?","Are gluten-free or vegan dishes marked on the menu?"],
  ["Who do I call for a leaking roof?","How far ahead do they book office catering trays?"],
  ["How long does a roof repair take?","Do they have patio seating and evening kitchen hours?"],
  ["Summit Ridge Roofing","Summit Ridge Cafe"],
  ["summitridgeroofing.com/emergency","summitridgecafe.com/menu"],
  ["Emergency Roof Leak Repair &amp; Tarping","Daily Cafe Menu &amp; Catering"],
  ["Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.","Espresso bar, house-made sandwiches and corporate lunch boxes for local teams. Order pickup online."],
  ["Free Leak Estimate","Order Pickup"],
  ["Storm Repair","Catering Menu"]]);

 const top=shots.follow.match(/^[\s\S]*?(?=<p class="i-when)/)[0].replace("shot--night","rt-phone");
 const bottom=shots.follow.match(/<div class="i-bar[\s\S]*$/)[0].replace("iMessage","Text message");
 const smsScreen=top.replace("9:48","12:24").replace(">NM<",">KL<").replace("Nathan Miller","Karen Lin")+
  `<p class="i-when">Text message<br><b>Today</b> 12:22 PM</p>`+
  `<p class="bub-out">Sorry we missed your call during lunch service. Are you asking about a table, takeout or catering?</p>`+
  `<p class="i-sent">Delivered</p>`+
  `<p class="bub-in">Office catering for 24 people next Thursday at noon. Do you deliver?</p>`+
  `<p class="bub-out">Yes. We deliver warm trays within 8 miles. Here is our catering menu and headcount form.</p>`+
  `<p class="booked">${I("check")}Catering inquiry sent</p>`+bottom;

 return head("Restaurant SEO for Restaurants, Cafes, Breweries & Bakeries | MarcoSEO","Restaurant SEO for direct orders: work out what delivery apps take, fix your menu and hours free and see what catering and takeout pages need.","Restaurant SEO, so regulars order from you",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("restaurant")+`
<main id="main" class="restaurant">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Restaurant SEO, so your regulars order from you.</h1>
        <p>MarcoSEO helps restaurants, cafes, bakeries, breweries and caterers get found on Google, with their own ordering link ahead of the delivery apps.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
        <p class="rt-from">Plans from $${low} a month. <a href="#rt-cost">Work out what the apps take</a></p>
      </div>
      ${serpScreen}
    </div>
  </section>

  <section class="rt-cost ruled" id="rt-cost" aria-labelledby="rt-cost-h">
    <div class="wrap">
      <h2 id="rt-cost-h" class="rise"><span>How much of last month went to the apps?</span></h2>
      <p class="lead">Many restaurants pay 25% to 30% on third-party delivery app orders, compared to around 3% for card processing on direct website pickup orders. Run your own kitchen numbers below.</p>
      <div class="rt-cost__in">
        <form id="rt-sum" class="rt-sum" novalidate>
          <h3>App orders against direct orders</h3>
          <label for="rt-p">MarcoSEO plan</label>
          <select id="rt-p" name="plan">${plans.map(p=>`<option data-name="${p.name}" data-month="${p.price-SALE}" data-setup="${setup(p)}">${p.name}, $${now(p)}/mo</option>`).join("")}</select>
          <div class="rt-pair">
            <div><label for="rt-o">Delivery app orders per month</label><span class="rt-in"><input id="rt-o" name="orders" type="number" inputmode="numeric" min="1" value="400"></span></div>
            <div><label for="rt-t">Average order subtotal</label><span class="rt-in"><i>$</i><input id="rt-t" name="ticket" type="number" inputmode="numeric" min="1" value="38"></span></div>
            <div><label for="rt-c">App commission rate (25% to 30% typical)</label><span class="rt-in"><input id="rt-c" name="comm" type="number" inputmode="numeric" min="1" max="45" value="28"><i>%</i></span></div>
            <div><label for="rt-s">Share shifted to direct Google orders</label><span class="rt-in"><input id="rt-s" name="shift" type="number" inputmode="numeric" min="1" max="100" value="40"><i>%</i></span></div>
          </div>
          <div class="rt-out" id="rt-out" aria-live="polite"></div>
          <p class="rt-src">400 orders, $38 subtotal, 28% commission and 40% shift are made-up examples. Replace them with numbers from your POS and app payouts. Direct online orders assume a 3% card processing fee and annualized setup.</p>
        </form>
        <aside class="rt-price" aria-labelledby="rt-price-h">
          <h3 id="rt-price-h">Starter plan</h3>
          <p class="rt-price__n"><b>$${low}</b> a month</p>
          <p class="rt-price__s">${SALE?`Christmas Sale price. `:""}${s.fee}.</p>
          <ul class="ticks">${s.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn btn--primary btn--big" href="book.html?plan=starter">Ask about Starter</a>
          <a class="rt-price__all" href="index.html#pricing">Compare all plans</a>
        </aside>
      </div>
    </div>
  </section>

  <section class="rt-first ruled" aria-labelledby="rt-first-h">
    <div class="wrap rt-split">
      <div>
        <h2 id="rt-first-h" class="rise"><span>Six things to check before spending a dollar</span></h2>
        <p class="lead">Check off what your kitchen already has live before you spend a dollar on marketing. Nothing is sent anywhere.</p>
        <p class="rt-progress" id="rt-count" aria-live="polite">0 of 6 checked on your kitchen list</p>
      </div>
      <ul class="rt-checks" id="rt-list">
        ${CHECKLIST.map(([t,p],i)=>`<li><label class="rt-chk"><input type="checkbox" id="rt-c-${i}"><span><b>${t}</b><small>${p}</small></span></label></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="rt-calls ruled" aria-labelledby="rt-calls-h">
    <div class="wrap">
      <h2 id="rt-calls-h" class="rise"><span>Four ways a guest buys from you</span></h2>
      <p class="lead">Each one deserves its own page.</p>
      <ol>${CALLS.map(([q,t,w,a])=>`<li><p class="rt-q">${I("search")}<span>${q}</span></p><div><h3>${t}</h3><p>${w}</p></div><ul class="ticks">${a.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul></li>`).join("")}</ol>
    </div>
  </section>

  <section class="rt-proof ruled" aria-labelledby="rt-proof-h">
    <div class="wrap rt-proof__in">
      <div>
        <h2 id="rt-proof-h" class="rise"><span>The catering call that comes at 12:30</span></h2>
        <p class="lead">Nobody at the host stand can take it. Starter sends a text, and you call back after the rush.</p>
        <dl class="rt-tiers">
          <div><dt>Starter</dt><dd>Missed calls receive an instant text back with your direct ordering or catering page link.</dd></div>
          <div><dt>Growth</dt><dd>An AI receptionist answers calls and texts around the clock, shares hours, allergy notes and links tables or catering requests.</dd></div>
        </dl>
      </div>
      <div class="rt-stage" aria-hidden="true">${smsScreen}</div>
    </div>
    <div class="wrap"><p class="rt-src">Oakridge Bistro &amp; Bakery and Karen Lin are made-up examples showing how search pages and missed-call text-back work.</p></div>
  </section>

  <section class="rt-months ruled" aria-labelledby="rt-months-h">
    <div class="wrap">
      <h2 id="rt-months-h" class="rise"><span>What we would do, month by month</span></h2>
      <p class="lead">A free 30-minute call comes first.</p>
      <div class="rt-grid3">
        ${MONTHS.map(([m,t,d])=>`<article class="rt-card"><span>${m}</span><h3>${t}</h3><p>${d}</p></article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="rt-what ruled" aria-labelledby="rt-what-h">
    <div class="wrap">
      <h2 id="rt-what-h" class="rise"><span>Is this worth it for your place?</span></h2>
      <p class="rt-big">Restaurant SEO is the work of showing up when someone nearby searches for a meal, a cake or a catering tray, and giving them your own link to order from.</p>
      <div class="rt-fit">
        <div>
          <h3>It fits you if</h3>
          <ul class="ticks">${["Apps take a cut from people who live down the street","Your menu is a PDF or a picture","Takeout, cakes, rooms or catering could fill slow days"].map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Wait if</h3>
          <ul class="rt-wait">
            <li>Your Google hours are wrong. Fix them today, free</li>
            <li>You cannot take an order on your own site or register link yet</li>
            <li>Every table is full and you want no more takeout</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Owners ask</span></h2>
      <div class="asks">
        ${FAQ.map(x=>ask(x)).join("\n        ")}
      </div>
    </div>
  </section>

`+end()+foot("restaurant").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
