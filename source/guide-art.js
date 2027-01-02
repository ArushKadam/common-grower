// The pictures in the guides: one cover photo for each guide, and the diagrams inside them. guides.js puts them on the pages.
// The covers are real photos. guide-photos/README.md says where each one is from and how to add one.
const K="#1B1E22",K3="#454C54",O="#FF9254",W="#FAFBFB",G="#DADEE2";
const PIN="M0 0C-36-44-62-74-62-112a62 62 0 0 1 124 0C62-74 36-44 0 0z";
const pin=(x,y,s,f,hole,x2="")=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${PIN}" fill="${f}" ${x2}/>${hole?`<circle cy="-112" r="23" fill="${hole}"/>`:""}</g>`;
const COVERS={
 // ground is the plate's color beside the photo, at is the part of the photo that stays in view when the frame crops it
 "not-on-google-maps":{ground:"ink",h:1070,at:"54% 60%",alt:"One small shop lit up on a dark street"},
 "google-business-profile-video-verification":{ground:"tan",h:988,at:"72% 100%",alt:"Someone filming a street with a phone while a white van drives past"},
 "google-business-profile-suspended":{ground:"grey",h:933,at:"30% 40%",alt:"A brass padlock hanging on a metal shutter"},
 "remove-google-review":{ground:"white",h:894,at:"40% 50%",alt:"A worn board eraser with the word eraser on its side"},
 "google-reviews-not-showing":{ground:"ink",h:931,at:"62% 55%",alt:"Rows of empty grey seats with one orange seat"},
 "rank-in-chatgpt":{ground:"tan",h:933,at:"60% 50%",alt:"Two hands typing on a phone in the dark"},
 "seo-cost-small-business":{ground:"grey",h:924,at:"36% 45%",alt:"A card machine with a long curl of blank receipt paper"},
 "how-to-choose-an-seo-company":{ground:"white",h:951,at:"50% 50%",alt:"Two business people shaking hands across an office desk"},
 "how-long-does-seo-take":{ground:"ink",h:983,at:"65% 50%",alt:"A silver alarm clock resting on a wooden shelf"},
 "do-i-need-llms-txt":{ground:"ink",h:1019,at:"50% 42%",alt:"Curved wooden library bookshelves filled with rows of reference books"},
 "schema-markup-small-business":{ground:"grey",h:895,at:"50% 45%",alt:"A fountain pen signing a tidy business document on a desk"},
 "robots-txt-ai-crawlers":{ground:"tan",h:860,at:"50% 45%",alt:"A closed metal scissor gate locked with a small brass padlock"},
 "diy-website-seo-audit":{ground:"white",h:975,at:"50% 45%",alt:"A hand marking checkboxes in an open notebook beside glasses and a laptop"},
};
const photo=(name,w,h,alt,extra="")=>`<img src="assets/guides/${name}-${w}.webp" width="${w}" height="${h}" alt="${alt}"${extra}>`;
const ground=file=>{if(!COVERS[file])throw Error("guide-art.js: "+file+" has no cover photo yet. guide-photos/README.md says how to add one");return COVERS[file].ground};
// first: the photo at the top of a page loads at once, the others when you scroll near them
const cover=(file,first,named=true)=>{const c=COVERS[file],p="assets/guides/"+file;return `<div class="cv"${named?` style="view-transition-name:cv-${file}"`:""}>${photo(file,1400,c.h,c.alt,` srcset="${p}-720.webp 720w, ${p}-1400.webp 1400w" sizes="(max-width: 680px) 94vw, 55vw" style="object-position:${c.at}"${first?' fetchpriority="high" decoding="sync"':' loading="lazy" decoding="async"'}`)}</div>`};

// ---------- diagrams inside the guides ----------
const fig=(cls,body,cap)=>`<figure class="gd-fig ${cls}">${body}<figcaption>${cap}</figcaption></figure>`;
// rows of days: [words, how long in words, days filled]. The words say everything, so the squares are hidden from screen readers
const days=(rows,total,cap)=>fig("gd-days",rows.map(([a,b,n])=>`<div><p><b>${a}</b> <span>${b}</span></p><div class="gd-cells" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i${i<n?' class="on"':""}></i>`).join("")}</div></div>`).join(""),cap);
const flow=(list,cap)=>fig("gd-flow",`<ol>${list.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol>`,cap);
const home=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="24" fill="${W}" stroke="${K}" stroke-width="3"/><path d="M-11 9V-3L0-12 11-3V9z" fill="${K}"/></g>`;
const mini=(x,y,f,s=.42)=>pin(x,y,s,f,W);
const shot=(name,h,alt,t)=>`<li>${photo("film-"+name,480,h,alt,' loading="lazy" decoding="async"')}<span>${t}</span></li>`;
const usd=n=>n.toLocaleString("en-US");

// where each diagram goes: guide, then section, then [words it comes after, diagram]
const figures=({plans,SALE})=>{
 const now=plans.map(p=>({name:p.name,n:p.price-SALE})),low=Math.min(...now.map(p=>p.n)),keep=300,top=Math.max(5000,...now.map(p=>p.n)),at=n=>(n/top*100).toFixed(2)+"%";
 return {
 "not-on-google-maps":{
  new:["up to 3 days",days([["A change to your profile","up to 3 days",3],["A new or newly verified profile","up to 30 days",30]],30,"Each square is one day.")],
  duplicate:["it will not show on Search or Maps",fig("gd-papers gd-twins",`<div><p>First profile</p><b>Rivera Plumbing</b><i></i><i></i><span>On Google</span></div><div><p>Second profile</p><b>Rivera Plumbing</b><i></i><i></i><span>Hidden as a duplicate</span></div>`,"A made-up example. Two profiles for one business, and only one can show.")],
  low:["reply to the ones you get",fig("gd-near",`<svg viewBox="0 0 1000 300" role="img" aria-label="A map. One customer is close to your business. The other is across town, near three other businesses." preserveAspectRatio="xMidYMid slice"><rect width="1000" height="300" fill="${G}"/><g fill="none" stroke="${W}"><path stroke-width="20" d="M-20 210L1020 110M380-20L440 320"/><path stroke-width="9" d="M-20 90L1020-10M-20 320L1020 220M130-20L190 320M640-20L700 320M860-20L920 320"/></g><path d="M302 184L362 158M708 156L384 148" stroke="${K}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/>${mini(372,166,O,.62)}${mini(520,262,K3)}${mini(628,100,K3)}${mini(738,92,K3)}${mini(672,250,K3)}${home(286,190)}${home(724,158)}</svg>
   <div class="gd-lists"><div><p>Customer on your street</p><ol><li class="you">You</li><li>Another plumber</li><li>Another plumber</li></ol></div><div><p>Customer across town</p><ol><li>Another plumber</li><li>Another plumber</li><li>Another plumber</li><li class="you">You</li></ol></div></div>`,"A made-up example. Two people type the same words and see a different order.")]},
 "google-business-profile-video-verification":{
  film:["Finish on an invoice",fig("gd-take",`<ol>${shot("sign",360,"A street name sign","The street sign")}${shot("van",278,"A white work van parked at the curb","The name on the van")}${shot("tools",360,"A tool pouch full of screwdrivers","The tools inside")}${shot("invoice",359,"A paper job slip with empty lines","An invoice, with the customer covered")}</ol><p class="gd-rec">One take, at least 30 seconds</p>`,"The made-up plumber's video, start to finish.")],
  code:["Either one cancels the first",days([["Most codes arrive by mail","within 14 days",14],["The code stops working","after 30 days",30]],30,"Each square is one day.")]},
 "google-business-profile-suspended":{
  proof:["fix the profile, not the license",fig("gd-papers",`<div><p>Business license</p><b>Rivera Plumbing</b><i></i><i></i></div><div><p>Google profile</p><b>Rivera Plumbing <s>Fresno</s></b><i></i><i></i></div>`,"The made-up example above. Take the extra word off the profile, and the two match.")],
  send:["also check the appeals tool",flow([["Send one appeal","with every paper attached"],["Wait","up to 5 business days"],["Get the answer","by email"]],"Do not send a second appeal for the same problem while you wait.")],
  account:["appeal the profile",fig("gd-tree",`<p>Google Account <span>Restricted</span></p><ul><li>Profile one <span>Suspended</span></li><li>Profile two <span>Suspended</span></li><li>Profile three <span>Suspended</span></li></ul>`,"One restricted account takes every profile down with it. Appeal the account first.")]},
 "remove-google-review":{
  appeal:["Google sends the answer by email",flow([["Report the review","in the Reviews Management Tool"],["Wait for a decision","typically several days"],["Appeal once","if Google says no"],["Get the answer","by email"]],"You get one appeal for each review.")]},
 "google-reviews-not-showing":{
  merge:["your replies may be lost",fig("gd-merge",`<div><p>Old profile</p>${"<i></i>".repeat(3)}</div><div><p>New profile</p>${"<i></i>".repeat(2)}</div><div class="one"><p>One profile</p>${"<i></i>".repeat(5)}</div>`,"The reviews are combined. Your replies may be lost.")],
  stars:["may not move it at all",fig("gd-try gd-avg",`<div class="gd-ask"><label for="avg-n">Reviews you have now <output for="avg-n" data-n>40</output></label><input id="avg-n" type="range" min="5" max="300" step="5" value="40"><fieldset><legend>The new review</legend><label><input type="radio" name="avg-s" value="5"><span>5 stars</span></label><label><input type="radio" name="avg-s" value="1" checked><span>1 star</span></label></fieldset></div><p class="gd-ans" aria-live="polite"><span>From <b>4.8</b> to</span><strong data-out>4.7</strong></p>`,"An example that starts at 4.8 stars, rounded to one decimal place.")]},
 "rank-in-chatgpt":{
  read:["blocks it too",fig("gd-code",`<div><p>This keeps it out</p><pre><code>User-agent: OAI-SearchBot\n<mark>Disallow: /</mark></code></pre></div><div><p>This lets it in</p><pre><code>User-agent: OAI-SearchBot\nAllow: /</code></pre></div>`,"What the two look like in a robots.txt file.")],
  clear:["Your trusted roofing experts",fig("gd-words",`<p class="no">Your trusted roofing experts</p><p class="yes">We fix <mark>leaking roofs<small>service</small></mark> in <mark>Fremont and Hayward<small>towns</small></mark>. Most repairs take <mark>one day<small>time</small></mark>.</p>`,"The same made-up roofer, written two ways. Only one gives a search tool something to match.")]},
 "seo-cost-small-business":{
  limits:["So it runs high",fig("gd-scale",`<div class="gd-axis" role="img" aria-label="A price line from $0 to $${usd(top)} a month. The most common price in both surveys is $500 to $1,000. The average from Ahrefs is $3,209. Our plans are ${now.map(p=>"$"+usd(p.n)).join(", ")}."><span class="band" style="left:${at(500)};width:${at(500)}"><em>Most common<b>$500 to $1,000</b></em></span><span class="mark" style="left:${at(3209)}"><em>The "average"<b>$3,209</b></em></span>${now.map(p=>`<span class="plan" style="left:${at(p.n)}"><em>${p.name}<b>$${usd(p.n)}</b></em></span>`).join("")}</div>`,"Dollars a month. Survey prices are above the line and our three plans are below it.")],
  earn:["before those jobs come",fig("gd-try gd-even",`<div class="gd-ask"><label for="ev-p">Monthly price <output for="ev-p" data-p>$${usd(low)}</output></label><input id="ev-p" type="range" min="250" max="${top}" step="250" value="${low}"><label for="ev-k">What you keep from one job <output for="ev-k" data-k>$${usd(keep)}</output></label><input id="ev-k" type="range" min="50" max="2000" step="50" value="${keep}"></div><p class="gd-ans" aria-live="polite"><strong data-out>${Math.ceil(low/keep)}</strong><span data-unit>extra jobs a month to break even</span></p>`,"Move the two sliders to your own numbers. Setup is not included.")]},
 "do-i-need-llms-txt":{
  who:["agentic browsing checks",fig("gd-route",`<div class="gd-rcol gd-rcol--main"><p class="gd-rlab">Web &amp; local search</p><ul><li><b>Google &amp; AI Overviews</b><span>Reads HTML pages, ignores llms.txt</span></li><li><b>ChatGPT Search</b><span>Crawls live web pages with OAI-SearchBot</span></li><li><b>Claude Search</b><span>Reads normal web pages with Claude-SearchBot</span></li></ul></div><div class="gd-rcol gd-rcol--side"><p class="gd-rlab">Docs &amp; coding agents</p><ul><li><b>Coding &amp; API assistants</b><span>Fetches /llms.txt for clean Markdown links</span></li><li><b>Chrome Lighthouse audit</b><span>Checks for /llms.txt under agentic browsing</span></li><li><b>Software doc hosts</b><span>Generate /llms.txt automatically on docs sites</span></li></ul></div>`,"Where search tools read vs. where coding and documentation agents look.")],
  build:["Upload that plain text file",fig("gd-try gd-builder gd-llms",`<div class="gd-ask gd-build-in"><fieldset><legend>Pick a starting shape</legend><label><input type="radio" name="llms-mode" value="local" checked><span>Local service shop</span></label><label><input type="radio" name="llms-mode" value="saas"><span>Software or B2B</span></label></fieldset><label class="gd-field" for="llms-name"><span>Business name</span><input id="llms-name" type="text" value="Rivera Plumbing"></label><label class="gd-field" for="llms-city"><span>Town or service area</span><input id="llms-city" type="text" value="Fremont and Hayward, CA"></label><label class="gd-field" for="llms-note"><span>What you do (one plain line)</span><input id="llms-note" type="text" value="Licensed residential plumbing, water heaters and drain clearing."></label><label class="gd-field" for="llms-url"><span>Main website address</span><input id="llms-url" type="url" value="https://example.com"></label></div><div class="gd-ans gd-build-out"><div class="gd-out-top"><span>/llms.txt preview</span><button type="button" class="gd-copy" data-copy="llms-code">Copy file text</button></div><pre><code id="llms-code"># Rivera Plumbing

> Licensed residential plumbing, water heaters and drain clearing in Fremont and Hayward, CA.

## Services
- [Emergency plumbing](https://example.com/emergency-plumbing.html): same-day leak and pipe repair.
- [Book a visit](https://example.com/book.html): call or request an arrival window online.</code></pre></div>`,"A made-up example. Edit the boxes, copy the text into a plain /llms.txt file, then change the links to your own real pages.")]},
 "schema-markup-small-business":{
  dropped:["not allowed in the markup either",fig("gd-keepdrop",`<div class="gd-kd gd-kd--keep"><p>Worth keeping</p><ul><li><b>LocalBusiness</b><span>Matches visible name, address and hours</span></li><li><b>Service</b><span>Labels what each trade page sells</span></li><li><b>BlogPosting</b><span>Shows author and checked date</span></li></ul></div><div class="gd-kd gd-kd--drop"><p>Skip or dropped</p><ul><li><b>FAQPage rich results</b><span>Removed from Google Search in May 2026</span></li><li><b>Self-serving star ratings</b><span>No stars for reviews of yourself on your own site</span></li><li><b>Hidden schema claims</b><span>Anything missing from visible text breaks rules</span></li></ul></div>`,"What helps Google understand your pages vs. markup that no longer pays off.")],
  test:["Paste your code or page address",fig("gd-try gd-builder gd-schema",`<div class="gd-ask gd-build-in"><fieldset><legend>Where you meet customers</legend><label><input type="radio" name="sc-kind" value="shop" checked><span>Customers visit a shop</span></label><label><input type="radio" name="sc-kind" value="sab"><span>You drive to them</span></label></fieldset><label class="gd-field" for="sc-name"><span>Business name</span><input id="sc-name" type="text" value="Rivera Plumbing"></label><label class="gd-field" for="sc-phone"><span>Public phone</span><input id="sc-phone" type="text" value="+1-555-014-8820"></label><label class="gd-field" for="sc-city"><span>City and state</span><input id="sc-city" type="text" value="Fremont, CA"></label><label class="gd-field" for="sc-url"><span>Website address</span><input id="sc-url" type="url" value="https://example.com"></label></div><div class="gd-ans gd-build-out"><div class="gd-out-top"><span>JSON-LD snippet</span><button type="button" class="gd-copy" data-copy="sc-code">Copy JSON-LD</button></div><pre><code id="sc-code">&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Rivera Plumbing",
  "url": "https://example.com",
  "telephone": "+1-555-014-8820",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Fremont",
    "addressRegion": "CA",
    "addressCountry": "US"
  }
}
&lt;/script&gt;</code></pre></div>`,"Made-up example. Rivera Plumbing and its 555 phone number are not real. Put your own details in every box before you paste this into your homepage.")]},
 "robots-txt-ai-crawlers":{
  split:["separate user-fetch bot",fig("gd-bots",`<div class="gd-bgroup"><p class="gd-btog">Search &amp; live citations</p><ul><li><code>Googlebot</code><span>Google Search &amp; AI Overviews</span></li><li><code>OAI-SearchBot</code><span>ChatGPT search answers</span></li><li><code>Claude-SearchBot</code><span>Claude web search</span></li><li><code>PerplexityBot</code><span>Perplexity search links (no model training)</span></li></ul></div><div class="gd-bgroup gd-bgroup--mute"><p class="gd-btog">AI model training</p><ul><li><code>Google-Extended</code><span>Gemini training &amp; grounding control</span></li><li><code>GPTBot</code><span>OpenAI model training</span></li><li><code>ClaudeBot</code><span>Anthropic model training</span></li><li><code>__usage_ai-training</code><span>Google early-2027 shared preference token</span></li></ul></div>`,"Live search bots read pages so buyers can find you. Training bots collect copy to build future models.")],
  maker:["save it at the root of your site",fig("gd-try gd-builder gd-robots",`<div class="gd-ask gd-build-in"><fieldset><legend>Pick your policy</legend><label><input type="radio" name="rb-mode" value="hybrid" checked><span>Allow AI search, block training</span></label><label><input type="radio" name="rb-mode" value="open"><span>Allow all search and training</span></label><label><input type="radio" name="rb-mode" value="strict"><span>Search engines only</span></label></fieldset><label class="gd-field" for="rb-hide"><span>Folder to keep out of crawl (optional)</span><input id="rb-hide" type="text" value="/admin/"></label><label class="gd-field" for="rb-map"><span>Your sitemap link</span><input id="rb-map" type="url" value="https://example.com/sitemap.xml"></label></div><div class="gd-ans gd-build-out"><div class="gd-out-top"><span>/robots.txt file</span><button type="button" class="gd-copy" data-copy="rb-code">Copy robots.txt</button></div><pre><code id="rb-code">User-agent: *
User-agent: Googlebot
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Disallow: /admin/
Allow: /

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Disallow: /

Sitemap: https://example.com/sitemap.xml</code></pre></div>`,"Pick one rule set and replace example.com with your real domain.")]},
 "diy-website-seo-audit":{
  speed:["late-loading cookie bars or popups",fig("gd-vitals",`<div class="gd-vm"><b>LCP</b><strong>2.5 seconds or less</strong><span>Main photo or headline loads fast</span><i aria-hidden="true"></i></div><div class="gd-vm"><b>INP</b><strong>200 milliseconds or less</strong><span>Menu and buttons respond cleanly</span><i aria-hidden="true"></i></div><div class="gd-vm"><b>CLS</b><strong>0.1 or less</strong><span>Layout stays steady without jumping</span><i aria-hidden="true"></i></div>`,"Google's good threshold targets for Core Web Vitals on phones and desktops.")],
  scorecard:["as you work through each section",fig("gd-try gd-audit-score",`<div class="gd-ask gd-audit-list">
   <label class="gd-chk"><input type="checkbox" value="1"><span>Pages show up when searching site:yourdomain.com</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>robots.txt leaves your public service pages open</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>Canonical tag on the homepage matches https:// address</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>Sitemap loads cleanly without old 404 links</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>Main headline states your trade and town clearly</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>Phone layout has no sideways scrollbars or clipped buttons</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>Tap-to-call button dials cleanly on mobile</span></label>
   <label class="gd-chk"><input type="checkbox" value="1"><span>Test contact form lead arrives in your own inbox</span></label>
  </div><div class="gd-ans gd-audit-out" aria-live="polite"><span class="gd-audit-bar"><i data-audit-bar style="width:0%"></i></span><strong data-audit-done>0 / 8</strong><p data-audit-msg>Check each item as you verify it on your site.</p><button type="button" class="gd-copy gd-audit-reset">Reset checks</button></div>`,"Interactive sample self-audit. Checks stay on your device.")]},
 };};
// the website check in "not on Google Maps" is a search box with its two answers
const site=fig("gd-site",`<p class="gd-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg><span>site:example.com</span></p><dl><div><dt>Pages come up</dt><dd>Google has your site. Work on how it ranks.</dd></div><div><dt>Nothing comes up</dt><dd>Google may not have it yet.</dd></div></dl>`,"Put your own web address after the colon.");

// puts a diagram after the paragraph or list that holds the given words
const place=(html,words,f)=>{const i=html.indexOf(words);if(i<0)throw Error("guide-art.js: these words are gone from the guide, so its diagram has no place: "+words);
 const ends=["</p></blockquote>","</p>","</ul>","</ol>"].map(t=>[html.indexOf(t,i),t]).filter(([n])=>n>=0).sort((a,b)=>a[0]-b[0]||b[1].length-a[1].length)[0];const li=html.lastIndexOf("<li>",i)>html.lastIndexOf("</li>",i);
 const e=li?["</ul>","</ol>"].map(t=>html.indexOf(t,i)).filter(n=>n>=0).sort((a,b)=>a-b)[0]+5:ends[0]+ends[1].length;return html.slice(0,e)+"\n"+f+html.slice(e)};
module.exports=kit=>{const all=figures(kit);all["not-on-google-maps"].website=["from a day or two to a few weeks",site];
 return {cover,ground,draw:(file,id,html)=>{const f=all[file]&&all[file][id];return f?place(html,f[0],f[1]):html},check:list=>{for(const f in all)for(const id in all[f]){const g=list.find(x=>x.file==f);if(!g||!g.steps.some(s=>s[0]==id))throw Error("guide-art.js: no section "+id+" in "+f)}}}};
