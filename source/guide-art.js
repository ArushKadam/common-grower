// The pictures in the guides: one cover for each guide, and the small diagrams inside them. guides.js puts them on the pages.
// Every picture is flat shapes in the site's own colors. A cover shows the problem first, then solves it: class "a" is what
// moves, and 7-guides.css says how. A cover is drawn on 800 by 600 and shapes may run past the edges, so any crop looks full.
const K="#1B1E22",K2="#2C3138",K3="#454C54",O="#FF9254",W="#FAFBFB",G="#DADEE2",G2="#B7BEC5",G3="#8A929A";
const PIN="M0 0C-36-44-62-74-62-112a62 62 0 0 1 124 0C62-74 36-44 0 0z";
const pin=(x,y,s,f,hole,x2="")=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${PIN}" fill="${f}" ${x2}/>${hole?`<circle cy="-112" r="23" fill="${hole}"/>`:""}</g>`;
const starD=(x,y,r)=>{let p="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.47:r;p+=(i?"L":"M")+(x+q*Math.cos(a)).toFixed(1)+" "+(y+q*Math.sin(a)).toFixed(1)}return p+"z"};
const star=(x,y,r,f)=>`<path d="${starD(x,y,r)}" fill="${f}" stroke="${f}" stroke-width="${(r*.14).toFixed(1)}" stroke-linejoin="round"/>`;
const box=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const streets=(c)=>`<g fill="none" stroke="${c}"><path stroke-width="46" d="M-900 470L1700 190M103-1800L617 2400"/><path stroke-width="20" d="M-900 250L1700-30M-900 690L1700 410M-900 30L1700-250M-900 910L1700 630M-157-1800L357 2400M363-1800L877 2400M623-1800L1137 2400M883-1800L1397 2400M-417-1800L97 2400M-677-1800L-163 2400"/></g>`;

// a review card: a face, stars and two lines of words
const review=(x,y,n,f,ink,soft)=>`<g transform="translate(${x} ${y})">${box(0,0,560,132,f,18)}<circle cx="62" cy="66" r="30" fill="${soft}"/>${[0,1,2,3,4].map(i=>star(134+i*38,44,14,i<n?ink:soft)).join("")}${box(120,76,380,11,soft,5.5)}${box(120,98,260,11,soft,5.5)}</g>`;
// a receipt that hangs from above the picture, y is where it ends
const slip=(x,y,w,rows,f)=>{const z=20,n=w/z;let e="";for(let i=0;i<n;i++)e+=`l${-z/2} 16l${-z/2}-16`;return `<path d="M${x}-900H${x+w}V${y}${e}z" fill="${f}"/>${Array.from({length:rows},(_,i)=>{const q=y-120-i*46;return box(x+28,q,[110,122,80,96][i%4],12,G2,6)+box(x+w-28-44,q,44,12,G2,6)}).join("")}${box(x+28,y-74,w-56,46,O,8)}${box(x+44,y-57,56,12,K,6)}${box(x+w-44-60,y-57,60,12,K,6)}`};
const frame=(x,d)=>`<g transform="translate(${x} 0)">${box(0,196,230,208,W,8)}${d}</g>`;

const COVERS={
 // the pin that is not on the map drops into its place
 "not-on-google-maps":{ground:"ink",art:`${streets(K2)}${pin(150,250,.62,K3,K)}${pin(690,205,.62,K3,K)}${pin(620,560,.62,K3,K)}${pin(110,590,.62,K3,K)}${pin(980,420,.62,K3,K)}${pin(-190,420,.62,K3,K)}
  <ellipse cx="400" cy="482" rx="58" ry="15" fill="${K2}"/><g class="gap" transform="translate(400 480) scale(2.05)"><path d="${PIN}" fill="${K}" stroke="${O}" stroke-width="4" stroke-dasharray="11 9" stroke-linecap="round"/></g><g class="a">${pin(400,480,2.05,O,K)}</g>`},
 // one take: the phone moves along a film strip with the three things Google wants to see
 "google-business-profile-video-verification":{ground:"tan",art:`${box(16,140,1700,320,K,16)}${Array.from({length:42},(_,i)=>box(36+i*40,156,18,18,O,4)+box(36+i*40,426,18,18,O,4)).join("")}
  ${frame(35,`<path d="M115 236V404" stroke="${K}" stroke-width="12"/><path d="M52 232h108l22 21-22 21H52z" fill="${K}"/><path d="M178 288H86l-20 19 20 19h92z" fill="${G3}"/>`)}
  ${frame(285,`<path d="M84 282v-22a14 14 0 0 1 14-14h34a14 14 0 0 1 14 14v22" fill="none" stroke="${K}" stroke-width="12"/>${box(40,278,150,88,K,10)}${box(40,312,150,8,W)}${box(103,302,24,28,O,5)}`)}
  ${frame(535,`<circle cx="70" cy="300" r="30" fill="none" stroke="${K}" stroke-width="16"/><path d="M100 300h88M152 300v28M180 300v34" fill="none" stroke="${K}" stroke-width="16"/>`)}${frame(785,"")}${frame(1035,"")}
  <g class="a"><rect x="14" y="112" width="272" height="376" rx="34" fill="none" stroke="${W}" stroke-width="18"/><circle cx="150" cy="466" r="8" fill="${W}"/></g>`},
 // a pin shut like a padlock. The bar lifts
 "google-business-profile-suspended":{ground:"grey",art:`${[-310,-130,50,750,930,1110].map(x=>pin(x,486,.95,G2,G)).join("")}
  <g class="a"><path d="M314 250V150a86 86 0 0 1 172 0v100" fill="none" stroke="${O}" stroke-width="40"/></g>${pin(400,540,2.3,K)}<circle cx="400" cy="270" r="29" fill="${G}"/><path d="M388 280h24l12 66h-48z" fill="${G}"/>`},
 // the review that breaks the rules slides out of the list
 "remove-google-review":{ground:"white",art:`${review(120,-190,5,G,K,G2)}${review(120,-40,5,G,K,G2)}${review(120,110,4,G,K,G2)}<rect x="124" y="264" width="552" height="124" rx="16" fill="none" stroke="${G2}" stroke-width="4" stroke-dasharray="12 11"/>${review(120,410,5,G,K,G2)}${review(120,560,4,G,K,G2)}${review(120,710,5,G,K,G2)}<g class="a">${review(120,260,1,O,K,"#D9742F")}</g>`},
 // a wall of stars with one missing
 "google-reviews-not-showing":{ground:"ink",art:`${[[-40,K2],[130,K2],[470,K2],[640,K2]].map(([y,f])=>Array.from({length:13},(_,i)=>star(-500+i*150,y,56,f)).join("")).join("")}${[-500,-350,-200,-50].map(x=>star(x,300,56,K2)).join("")}${[850,1000,1150,1300].map(x=>star(x,300,56,K2)).join("")}
  ${[100,250,400,700].map(x=>star(x,300,64,W)).join("")}<path class="gap" d="${starD(550,300,64)}" fill="${K}" stroke="${O}" stroke-width="5" stroke-dasharray="13 10" stroke-linecap="round" stroke-linejoin="round"/><g class="a">${star(550,300,64,O)}</g>`},
 // someone asks, and the answer is you
 "rank-in-chatgpt":{ground:"tan",art:`<path d="M390 40h330a34 34 0 0 1 34 34v74a34 34 0 0 1-34 34H390a34 34 0 0 1-34-34V74a34 34 0 0 1 34-34z" fill="${K}"/><path d="M700 160l52 58-96-40z" fill="${K}"/>${box(396,84,250,16,W,8)}${box(396,116,170,16,G3,8)}
  <path d="M90 236h530a40 40 0 0 1 40 40v220a40 40 0 0 1-40 40H90a40 40 0 0 1-40-40V276a40 40 0 0 1 40-40z" fill="${W}"/><path d="M76 510l-32 82 116-60z" fill="${W}"/>
  <g class="dots" fill="${K}"><circle cx="290" cy="386" r="17"/><circle cx="355" cy="386" r="17"/><circle cx="420" cy="386" r="17"/></g>
  <g class="a">${pin(166,486,1.12,K,O)}${box(276,308,310,22,K,11)}${box(276,356,330,16,G2,8)}${box(276,392,280,16,G2,8)}${box(276,428,190,16,G2,8)}</g>`},
 // two quotes, one much longer than the other
 "seo-cost-small-business":{ground:"grey",art:`${slip(130,330,240,4,W)}<g class="a">${slip(430,520,240,12,W)}</g>`},
};
const PLAIN={ground:"ink",art:`${streets(K2)}<ellipse cx="400" cy="482" rx="58" ry="15" fill="${K2}"/>${pin(400,480,2.05,O,K)}`};
const ground=file=>(COVERS[file]||PLAIN).ground;
const cover=(file)=>`<div class="cv cv--${ground(file)} cv-${file}" style="view-transition-name:cv-${file}" aria-hidden="true"><svg viewBox="0 0 800 600">${(COVERS[file]||PLAIN).art}</svg></div>`;

// ---------- diagrams inside the guides ----------
const fig=(cls,body,cap)=>`<figure class="gd-fig ${cls}">${body}<figcaption>${cap}</figcaption></figure>`;
// rows of days: [words, how long in words, days filled]. The words say everything, so the squares are hidden from screen readers
const days=(rows,total,cap)=>fig("gd-days",rows.map(([a,b,n])=>`<div><p><b>${a}</b> <span>${b}</span></p><div class="gd-cells" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i${i<n?' class="on"':""}></i>`).join("")}</div></div>`).join(""),cap);
const flow=(list,cap)=>fig("gd-flow",`<ol>${list.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join("")}</ol>`,cap);
const home=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="24" fill="${W}" stroke="${K}" stroke-width="3"/><path d="M-11 9V-3L0-12 11-3V9z" fill="${K}"/></g>`;
const mini=(x,y,f,s=.42)=>pin(x,y,s,f,W);
const shot=(d,t)=>`<li><svg viewBox="0 0 240 180" aria-hidden="true">${box(0,0,240,180,G)}${d}</svg><span>${t}</span></li>`;
const van=`<path d="M34 58h118v78H34z" fill="${W}"/><path d="M152 74h30l24 32v30h-54z" fill="${W}"/><path d="M162 84h16l16 22h-32z" fill="${G3}"/><circle cx="66" cy="138" r="15" fill="${K}"/><circle cx="174" cy="138" r="15" fill="${K}"/><circle cx="66" cy="138" r="5" fill="${G}"/><circle cx="174" cy="138" r="5" fill="${G}"/>`;
const usd=n=>n.toLocaleString("en-US");

// where each diagram goes: guide, then section, then [words it comes after, diagram]
const figures=({plans,SALE})=>{
 const now=plans.map(p=>({name:p.name,n:p.price-SALE})),low=Math.min(...now.map(p=>p.n)),keep=300,top=Math.max(5000,...now.map(p=>p.n)),at=n=>(n/top*100).toFixed(2)+"%";
 return {
 "not-on-google-maps":{
  new:["up to 3 days",days([["A change to your profile","up to 3 days",3],["A new or newly verified profile","up to 30 days",30]],30,"Each square is one day.")],
  duplicate:["it will not show on Search or Maps",fig("gd-papers gd-twins",`<div><p>First profile</p><b>Rivera Plumbing</b><i></i><i></i><span>On Google</span></div><div><p>Second profile</p><b>Rivera Plumbing</b><i></i><i></i><span>Hidden as a duplicate</span></div>`,"A made-up example. Two profiles for one business, and only one can show.")],
  low:["reply to the ones you get",fig("gd-near",`<svg viewBox="0 0 1000 300" role="img" aria-label="A map. One customer is close to your business. The other is across town, near three other businesses." preserveAspectRatio="xMidYMid slice"><rect width="1000" height="300" fill="${G}"/><g fill="none" stroke="${W}"><path stroke-width="20" d="M-20 210L1020 110M380-20L440 320"/><path stroke-width="9" d="M-20 90L1020-10M-20 320L1020 220M130-20L190 320M640-20L700 320M860-20L920 320"/></g><path d="M196 178L282 152M806 150L300 142" stroke="${K}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/>${mini(290,164,O,.62)}${mini(560,250,K3)}${mini(735,96,K3)}${mini(886,116,K3)}${mini(760,250,K3)}${home(180,184)}${home(824,154)}</svg>
   <div class="gd-lists"><div><p>Customer on your street</p><ol><li class="you">You</li><li>Another plumber</li><li>Another plumber</li></ol></div><div><p>Customer across town</p><ol><li>Another plumber</li><li>Another plumber</li><li>Another plumber</li><li class="you">You</li></ol></div></div>`,"A made-up example. Two people type the same words and see a different order.")]},
 "google-business-profile-video-verification":{
  film:["Finish on an invoice",fig("gd-take",`<ol>${shot(`<path d="M120 50V180" stroke="${K}" stroke-width="9"/><path d="M58 44h108l20 19-20 19H58z" fill="${K}"/><path d="M182 92H88L70 109l18 17h94z" fill="${G3}"/>`,"The street sign")}${shot(`${van}${box(48,78,88,12,O,6)}${box(48,98,56,8,G2,4)}`,"The name on the van")}${shot(`<path d="M94 72V58a10 10 0 0 1 10-10h32a10 10 0 0 1 10 10v14" fill="none" stroke="${K}" stroke-width="9"/>${box(52,70,136,72,K,8)}${box(52,98,136,6,G)}${box(110,90,20,22,O,4)}`,"The tools inside")}${shot(`${box(72,22,96,140,W,4)}${box(84,36,52,12,O,6)}${box(84,62,72,16,K,3)}${box(84,92,72,7,G2,3.5)}${box(84,108,60,7,G2,3.5)}${box(84,124,66,7,G2,3.5)}`,"An invoice, with the customer covered")}</ol><p class="gd-rec">One take, at least 30 seconds</p>`,"The made-up plumber's video, start to finish.")],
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
 };};
// the website check in "not on Google Maps" is a search box with its two answers
const site=fig("gd-site",`<p class="gd-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></svg><span>site:example.com</span></p><dl><div><dt>Pages come up</dt><dd>Google has your site. Work on how it ranks.</dd></div><div><dt>Nothing comes up</dt><dd>Google may not have it yet.</dd></div></dl>`,"Put your own web address after the colon.");

// puts a diagram after the paragraph or list that holds the given words
const place=(html,words,f)=>{const i=html.indexOf(words);if(i<0)throw Error("guide-art.js: these words are gone from the guide, so its diagram has no place: "+words);
 const ends=["</p></blockquote>","</p>","</ul>","</ol>"].map(t=>[html.indexOf(t,i),t]).filter(([n])=>n>=0).sort((a,b)=>a[0]-b[0]||b[1].length-a[1].length)[0];const li=html.lastIndexOf("<li>",i)>html.lastIndexOf("</li>",i);
 const e=li?["</ul>","</ol>"].map(t=>html.indexOf(t,i)).filter(n=>n>=0).sort((a,b)=>a-b)[0]+5:ends[0]+ends[1].length;return html.slice(0,e)+"\n"+f+html.slice(e)};
module.exports=kit=>{const all=figures(kit);all["not-on-google-maps"].website=["from a day or two to a few weeks",site];
 return {cover,ground,draw:(file,id,html)=>{const f=all[file]&&all[file][id];return f?place(html,f[0],f[1]):html},check:list=>{for(const f in all)for(const id in all[f]){const g=list.find(x=>x.file==f);if(!g||!g.steps.some(s=>s[0]==id))throw Error("guide-art.js: no section "+id+" in "+f)}}}};
