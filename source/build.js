const fs=require("fs"),path=require("path");
const out=path.join(__dirname,"../website/");
const P="#17332B",L="#2F6B52",S="#F8FAF6",A="#F4B23C",M="#A9C2AF",T="#D3E1D3";
const LEAF="M2 46C14 14 46 4 92 10 78 44 44 60 2 46z";
const star=(x,y,r,f=A)=>{let p="";for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p+=(i?"L":"M")+(x+q*Math.cos(a)).toFixed(1)+" "+(y+q*Math.sin(a)).toFixed(1)}return `<path d="${p}z" fill="${f}"/>`};
const stars=(x,y,r,g)=>[0,1,2,3,4].map(i=>star(x+i*g,y,r)).join("");
const bar=(x,y,w,h=12,f=M)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${f}"/>`;
const txt=(x,y,s,t,f=P,w=600)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${f}">${t}</text>`;
const petals=(cx,cy,off,rx,ry)=>[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="${cx}" cy="${cy-off}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})"/>`).join("");
const g=(cls,inner)=>`<svg class="g ${cls}" viewBox="0 0 400 280" aria-hidden="true">${inner}</svg>`;

// the logo (Arrow M): an M whose right leg rises into a tangerine arrowhead. Drawn on a 48 grid; use viewBox MARK_VB.
const MARK_VB="4 2 44 42";
const mark=(body="#1B1E22",arrow="#FF6829")=>`<path d="M4 44V14H12L22 30L32 16V14H43V44H35V28L25 42H19L12 30V44z" fill="${body}"/><path d="M27 14L38 2L48 14z" fill="${arrow}"/>`;

const ic=(d)=>`<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const services=[
 {id:"seo",url:"local-seo.html",label:"Local SEO",name:"SEO",line:"Show up when people nearby search on Google.",long:"We tune your website so locals can find you on Google.",g:"seo",icon:ic(`<circle cx="22" cy="22" r="8"/><path d="M28 28l7 7"/>`)},
 {id:"aeo",url:"aeo-services.html",label:"AEO",name:"AEO",line:"Get noticed when people ask AI assistants who to call. We help AI tools understand and suggest you.",long:"We help AI tools like ChatGPT understand and suggest you.",g:"aeo",icon:ic(`<path d="M13 14h22v16H23l-6 6v-6h-4z"/><path d="M19 22h10"/>`)},
 {id:"profiles",url:"google-business-profile.html",label:"profile management",name:"Google and Yelp profiles",line:"Look sharp and stay up to date on the map. We keep your hours, photos and details current.",long:"Your hours, photos and details, always up to date.",g:"profiles",icon:ic(`<path d="M24 36c-7-8-10-12-10-16a10 10 0 0 1 20 0c0 4-3 8-10 16z"/><circle cx="24" cy="20" r="3"/>`)},
 {id:"content",url:"seo-content-writing.html",label:"blog and content writing",name:"Blog and content writing",line:"Fresh service pages and blog posts that sound like you.",long:"Service pages and blog posts written in your voice.",g:"content",icon:ic(`<path d="M15 12h18v24H15z"/><path d="M20 19h8M20 25h8M20 31h4"/>`)},
 {id:"reviews",url:"review-management.html",label:"review systems",name:"Review systems",line:"Ask every customer, without the awkward part.",long:"We ask for a review after each job and help you reply.",g:"reviews",icon:ic(`<path d="M24 12l3.700 7.600 8.300 1.200-6 5.900 1.400 8.300-7.400-3.900-7.400 3.900 1.400-8.300-6-5.900 8.300-1.200z"/>`)},
 {id:"follow-up",url:"missed-call-text-back.html",label:"missed-call text-back",name:"24/7 lead follow-up",line:"New leads hear back, day or night. They can even book while you are on a job.",long:"New leads hear back, even while you are on a job.",g:"follow",icon:ic(`<path d="M34 28a12 12 0 1 1-13-16 10 10 0 0 0 13 16z"/>`)},
 {id:"dashboard",url:"seo-dashboard.html",label:"the live dashboard",name:"Live dashboard",line:"See every lead and booked job in one place.",long:"Follow every lead from first search to booked job.",g:"dash",icon:ic(`<path d="M12 13h24v22H12zM20 13v22M28 13v22"/>`)}
];

const icon="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 66 66"><rect width="66" height="66" rx="15" fill="#1B1E22"/><g transform="translate(8.300 11.150) scale(.95)">${mark("#FFFFFF")}</g></svg>`).replace(/'/g,"%27");
const CTA="Book a free consultation";
const ico={
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.500l5 5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="M12 19V5M6 11l6-6 6 6"/>',phone:'<path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 5 5L15 12l5 2v3a3 3 0 0 1-3 3A14 14 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
 route:'<path d="M12 3l9 9-9 9-9-9z"/><path d="M9 14v-2.500h6M13 9l2.500 2.500L13 14"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',back:'<path d="M15 5l-7 7 7 7"/>',check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>'};
const I=(n)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ico[n]}</svg>`;
const fav='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#2F6B52"/><path d="M8 17l8-7 8 7M10.500 16v7h11v-7" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const five='<svg class="five" viewBox="0 0 100 20">'+[0,1,2,3,4].map(i=>star(10+i*20,10.5,9,"#F5B400")).join("")+'</svg>';
const ghost=(a,b,c)=>`<div class="ghost"><i style="width:${a}%"></i><i class="t" style="width:${b}%"></i><i style="width:${c}%"></i></div>`;
// Example screens on the cards. Oakridge Roofing Co. is made up: no real clients, scores or results
const ln=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const C2={side:ln('<rect x="3" y="4.500" width="18" height="15" rx="4"/><path d="M9.500 4.500v15"/>'),pen:ln('<path d="M19 12.500V17a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h4.500"/><path d="M18 3.600l2.400 2.400L12.500 14l-3 .6.600-3z"/>'),down:ln('<path d="M6 9l6 6 6-6"/>'),
 copy:ln('<rect x="8.500" y="8.500" width="12" height="12" rx="3"/><path d="M15.500 8.500v-2a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2"/>'),yes:ln('<path d="M7.500 10.500L11.500 3c1.600 0 2.600 1.100 2.400 2.700L13.400 9h5.100a2 2 0 0 1 2 2.400l-1.300 7a2 2 0 0 1-2 1.600H7.500zM7.500 10.500H4V20h3.500"/>'),
 clip:ln('<path d="M20 11.500l-8 8a5 5 0 0 1-7-7l8.500-8.500a3.300 3.300 0 0 1 4.700 4.700l-8.500 8.500a1.700 1.700 0 0 1-2.400-2.400l7.700-7.700"/>'),
 // a plain stand-in, not OpenAI's logo
 bot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700"><ellipse cx="12" cy="12" rx="9.500" ry="4.300"/><ellipse cx="12" cy="12" rx="9.500" ry="4.300" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.500" ry="4.300" transform="rotate(120 12 12)"/></svg>'};
C2.no=C2.yes.replace("<path",'<path transform="rotate(180 12 12)"');
// a made-up town, drawn like a street map
const town=(()=>{let sd=11;const R=()=>((sd=sd*16807%2147483647)-1)/2147483646;const f=(n)=>+n.toFixed(1);let bl="",mi="";const cw=44,ch=33;
 for(let x=-2;x<14;x++)for(let y=-4;y<12;y++){let px=x*cw+5;while(px<(x+1)*cw-9){const w=6+R()*8;for(const top of [1,0]){const h=7+R()*5;if(R()<.86&&px+w<(x+1)*cw-3)bl+=`M${f(px)} ${f(top?y*ch+5:(y+1)*ch-5-h)}h${f(w)}v${f(h)}h-${f(w)}z`}px+=w+2.500}}
 for(let x=-2;x<15;x++)mi+=`M${x*cw} -140V420`;for(let y=-4;y<13;y++)mi+=`M-120 ${y*ch}H620`;
 const art="M-20 176C90 150 170 168 260 140S410 84 500 92M150-20C142 60 168 150 150 280M352-20C344 70 372 170 356 280",hw="M-20 62C70 70 120 34 210 30S380 52 500 18",river="M-20 252C60 236 96 214 170 214S300 244 372 214 450 150 500 148";
 const sh=(x,y,n)=>`<g transform="translate(${x} ${y})"><path d="M-7-7.500Q-3.500-6 0-7.800 3.500-6 7-7.500C10-1 7 6 0 8.500-7 6-10-1-7-7.500z" fill="#3B62B0" stroke="#fff" stroke-width="1.200"/><path d="M-7.600-4Q0-5.500 7.600-4L7-7.500Q3.500-6 0-7.800-3.500-6-7-7.500z" fill="#C5352B"/><text class="shield" y="4.500" fill="#fff">${n}</text></g>`;
 const us=(x,y,n)=>`<g transform="translate(${x} ${y})"><path d="M-7.500-6.500Q-4-5 0-7.500 4-5 7.500-6.500C6-3 10 1 6.500 5Q3 5.500 0 8-3 5.500-6.500 5C-10 1-6-3-7.500-6.500z" fill="#fff" stroke="#4A5560" stroke-width="1.300"/><text class="shield" y="3" fill="#2B333B">${n}</text></g>`;
 return `<svg class="map" viewBox="0 0 480 250" preserveAspectRatio="xMidYMid slice"><path fill="#EDEFF0" d="M0 0h480v250H0z"/><g transform="rotate(-9 240 125)"><path fill="#DFE3E6" d="${bl}"/><path d="${mi}" fill="none" stroke="#FAFBFB" stroke-width="5"/><path fill="#CBE2CC" d="M310 138h84v62h-84zM-40 72h82v62h-82zM398 6h84v60h-84z"/><path d="M314 190c20-30 44-12 76-46M-36 124c30-8 34-34 74-44" fill="none" stroke="#93BC98" stroke-width="1.600" stroke-dasharray="4 3"/></g>
  <path d="${river}" fill="none" stroke="#B5D2E1" stroke-width="30"/><path d="${art}" fill="none" stroke="#CDD2D6" stroke-width="12"/><path d="${art}" fill="none" stroke="#FFFFFF" stroke-width="9.500"/><path d="${hw}" fill="none" stroke="#AEB6BD" stroke-width="15"/><path d="${hw}" fill="none" stroke="#CDD4DA" stroke-width="12.500"/><path d="${hw}" fill="none" stroke="#97A0A8" stroke-width="1.200"/>
  ${sh(92,52,"40")}${sh(400,43,"40")}${us(151,104,"12")}${us(365,172,"12")}
  <text x="376" y="184" font-size="9.500" font-weight="500" fill="#2A6637">Oakridge Park</text><text x="12" y="113" font-size="9.500" font-weight="500" fill="#2A6637">Hill Green</text><text x="182" y="220" font-size="9.500" font-style="italic" fill="#235A7A" style="stroke:none">Mill River</text>
  <text class="road" transform="translate(66 163) rotate(-5)">W Main St</text><text class="road" transform="translate(405 92) rotate(-3)">E Main St</text><text class="road" transform="translate(283 78) rotate(-9)">Maple Ave</text><text class="road" transform="translate(36 208) rotate(-9)">Elm St</text>
  <ellipse class="pin-ring" cx="240" cy="147" rx="13" ry="6.5" fill="none" stroke="#EA4335" stroke-width="2"/><ellipse cx="240" cy="147" rx="11" ry="3.500" fill="#000" opacity=".22"/><g class="pin"><path d="M240 147c-2.500-13-20-21-20-41a20 20 0 0 1 40 0c0 20-17.500 28-20 41z" fill="#EA4335" stroke="#B31412" stroke-width="1.300"/><circle cx="240" cy="106" r="7.200" fill="#B31412"/></g><text x="265" y="111" font-size="11.500" font-weight="600" fill="#A3271B" style="stroke-width:3.500px">Oakridge Roofing Co.</text></svg>`})();

const TAP='<svg viewBox="0 0 24 24"><path fill="#fff" d="M2.500 10.500h3.600v10H2.500zM7.600 20V10.600l4-8.100c1.700 0 2.700 1.100 2.700 2.700 0 1.200-.4 2.600-.8 3.700h5.600c1.500 0 2.600 1.300 2.300 2.800l-1.400 6.700c-.3 1.300-1.300 2.100-2.600 2.100H10.200c-1 0-1.900-.2-2.600-.5z"/></svg>';
const GG='<svg class="gg" viewBox="0 0 48 48"><path fill="#4285F4" d="M45.100 24.500c0-1.600-.1-3.100-.4-4.500H24v8.500h11.800c-.5 2.800-2.100 5.100-4.400 6.700v5.500h7.100c4.200-3.800 6.600-9.500 6.600-16.200z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.600-3.900-12.300-9.100H4.300v5.700C7.900 41.100 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.700 28.200c-.4-1.300-.7-2.700-.7-4.200s.2-2.900.7-4.200v-5.700H4.300C2.800 17.100 2 20.400 2 24s.9 6.900 2.300 9.900z"/><path fill="#EA4335" d="M24 10.700c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300C34.900 4.200 29.900 2 24 2 15.400 2 7.900 6.900 4.300 14.100l7.400 5.700c1.700-5.200 6.600-9.100 12.300-9.100z"/></svg>';
const DOC={link:ln('<path d="M10 14a4.500 4.500 0 0 0 6.500.400l3-3a4.600 4.600 0 0 0-6.500-6.500L11.500 6.400"/><path d="M14 10a4.500 4.500 0 0 0-6.500-.400l-3 3A4.600 4.600 0 0 0 11 19.100l1.500-1.500"/>'),undo:ln('<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-4"/>'),redo:ln('<path d="M16 5l4 4-4 4"/><path d="M20 9H10a5.500 5.500 0 0 0 0 11h4"/>')};
DOC.list=ln('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.500 6h.01M4.500 12h.01M4.500 18h.01" stroke-width="3"/>');
// the post in the content card. The word count in its toolbar is counted from this text
const POST={title:"5 signs your roof needs a repair",signs:[["Dark spots on the ceiling","Water got in somewhere above."],["Shingles on the lawn","More are often loose up top."],["Grit in the gutters","Worn shingles shed it."],["Daylight in the attic","If light gets in, so does rain."],["A roof line that sags","Call a roofer this week."]]};
const POSTWORDS=[POST.title,...POST.signs.flat()].join(" ").split(/\s+/).length;
// the rows in the dashboard card: job, customer, value, where from, status. With two leads not shown, the values add up to $14,200
const LEDGER=[["Leaking roof","Nathan M.","2,400","Google","ok","Tue 2:00 PM"],["Storm repair","Alex T.","4,500","Yelp","ok","Wed 8:30 AM"],["Chimney leak","Dan R.","850","ChatGPT","wait","Replying..."],["New gutters","Maria S.","3,200","Yelp","new","New &middot; 2m ago"],["Skylight","Jo P.","2,100","ChatGPT","ok","Fri 1:00 PM"]];
const IOS={bars:'<svg class="i-bars" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.500" width="3" height="6.500" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>',
 wifi:'<svg class="i-wifi" viewBox="0 0 17 12" fill="currentColor"><path d="M8.500 2.500c2.300 0 4.400.900 6 2.400l1.200-1.200A10.400 10.400 0 0 0 8.500.800C5.700.800 3.200 1.900 1.300 3.700l1.200 1.200a8.700 8.700 0 0 1 6-2.400z"/><path d="M8.500 6.200c1.300 0 2.500.500 3.400 1.300l1.200-1.200a6.700 6.700 0 0 0-9.200 0l1.200 1.200c.900-.800 2.100-1.300 3.400-1.300z"/><path d="M8.500 11.600l2.100-2.200a3 3 0 0 0-4.200 0z"/></svg>',
 batt:'<svg class="i-batt" viewBox="0 0 27 13"><rect x=".5" y=".5" width="22" height="12" rx="3.800" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="9" rx="2.400" fill="currentColor"/><path d="M24 4.500v4c.9-.300 1.500-1.100 1.500-2s-.6-1.700-1.500-2z" fill="currentColor" opacity=".45"/></svg>',
 back:'<svg class="i-back" viewBox="0 0 13 22" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2L2 11l9 9"/></svg>',
 cam:'<svg class="i-cam" viewBox="0 0 30 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="1.500" y="1.500" width="18.500" height="17" rx="4.500"/><path d="M23.500 8l4.200-3.400c.4-.300.8-.1.8.4v10c0 .500-.4.700-.8.400L23.500 12z"/></svg>',
 more:'<svg class="i-more" viewBox="0 0 7 12" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l5 5-5 5"/></svg>'};
const shots={
seo:`<div class="shot shot--web"><div class="s-search r"><span>roofer near me</span>${I("mic")}${I("search")}</div><div class="s-tabs r"><b>All</b><span>Maps</span><span>Images</span><span>Videos</span></div>
            <div class="s-hit r"><div class="s-site">${fav}<span><b>Oakridge Roofing Co.</b><small>oakridgeroofing.com &rsaquo; roofing</small></span></div><p class="s-title">Roof Repair Near You | Oakridge Roofing Co.</p><p>Leaks, storm damage and new roofs. Local crew, clear quotes. Call or book online.</p></div>${ghost(38,78,92)}${ghost(30,64,86)}</div>`,
aeo:`<div class="shot shot--chat"><div class="gpt__top">${C2.side}<b>ChatGPT</b> 4o${C2.down}${C2.pen}</div><p class="me">My roof is leaking. Who should I call in my town?</p><div class="ai"><span class="ai__icon">${C2.bot}</span><div><i class="think"></i><p>A good place to start is <b>Oakridge Roofing Co.</b> They are local, they repair leaks, and you can book online.</p><p>Before you call:</p><ul><li>Take a few photos of the leak</li><li>Put a bucket under it</li></ul><div class="src"><span>${fav}oakridgeroofing.com</span><em>1 source</em></div><div class="acts">${C2.copy}${C2.yes}${C2.no}</div></div></div><div class="ask">${C2.clip}<span>Ask anything</span>${I("mic")}<em>${I("up")}</em></div></div>`,
profiles:`<div class="shot shot--map">${town}
            <div class="m-sheet"><div class="m-head"><p class="m-name">Oakridge Roofing Co.</p><span class="m-ok">${I("check")}Google Verified</span></div><p>4.9 ${five} (142) &middot; Roofing contractor</p><p><span class="open">Open</span> &middot; Closes 6 PM</p><div class="m-acts"><span class="on">${I("phone")}Call</span><span>${I("route")}Directions</span><span>${I("globe")}Website</span></div><p class="m-sync"><span><i>${I("check")}</i>Google Business</span><span><i>${I("check")}</i>Yelp Profile</span><span><u></u>Updated today</span></p></div></div>`,
content:`<div class="shot shot--doc"><div class="d-bar r"><div class="d-path"><p>Posts <i>/</i> <b>Roof Repair Guide</b></p><small>${I("check")}Saved 2m ago</small></div><em class="d-btn">Preview</em><em class="d-btn d-btn--go">Publish</em></div><div class="d-tools r"><span class="d-para">Paragraph${C2.down}</span><i></i><b>B</b><em>I</em><u>U</u><s>S</s><i></i>${DOC.link}${DOC.list}<span class="d-count">${POSTWORDS} words</span></div><div class="d-body"><img class="d-ban r" src="assets/img/roof-banner.jpg" alt="" width="880" height="370" loading="lazy"><p class="d-title r">${POST.title}</p><p class="d-tag r">${I("check")}SEO Score: 96/100 &middot; Local ready</p><ol class="d-list">${POST.signs.map(([t,x],i)=>`<li class="r"><b>${t}</b><span>${i<4?x:x.replace(/(\S+)$/,'<span class="keep">$1<span class="caret"></span></span>')}</span></li>`).join("")}</ol></div></div>`,
reviews:`<div class="shot shot--sms shot--ios shot--day"><div class="i-top"><div class="i-status r"><b>4:13</b><i class="i-island"></i>${IOS.bars}${IOS.wifi}${IOS.batt}</div><div class="i-nav r">${IOS.back}<span class="who">S</span>${IOS.cam}<b>Sam${IOS.more}</b></div></div><p class="i-when r">SMS &middot; <b>Today</b> 4:12 PM</p><p class="bub-out r">Hi Sam, thanks for having us today! Would you leave us a quick review? It helps neighbors find us.</p><div class="i-link r"><span class="i-tap">${TAP}</span><div><span class="i-src">${GG}${five}</span><b>Review Oakridge Roofing Co.</b><small>google.com</small></div><p>Write a review${IOS.more}</p></div><p class="bub-in r">Happy to! The roof looks great.</p><p class="bub-out r">Thank you, Sam!</p><div class="i-bar r"><i>${I("plus")}</i><span>iMessage</span></div></div>`,
follow:`<div class="shot shot--sms shot--ios shot--night"><div class="i-top"><div class="i-status r"><b>9:48</b>${IOS.bars}${IOS.wifi}${IOS.batt}</div><div class="i-nav r">${IOS.back}<span class="who">NM</span>${IOS.cam}<b>Nathan Miller${IOS.more}</b></div></div><p class="i-when r">iMessage<br><b>Today</b> 9:47 PM</p><p class="bub-in">Hi, is anyone there? My roof just started leaking.</p><div class="i-turn"><p class="i-type"><i></i><i></i><i></i></p><p class="bub-out">Yes, we can help. Is everyone safe? We have 8:00 AM tomorrow open.</p></div><p class="i-sent">Delivered</p><p class="bub-in">8 works. Thank you!</p><p class="booked">${I("check")}Booked for 8:00 AM</p><div class="i-bar r"><i>${I("plus")}</i><span>iMessage</span></div></div>`,
dash:`<div class="shot shot--dash"><div class="l-top r"><p><b>Overview</b> &middot; This week</p><em>${I("plus")}Add lead</em></div><div class="l-sum r"><p><b>7 active leads</b><span>$14,200 pipeline</span></p><p><b>14s</b><span>Avg reply</span></p></div><div class="l-rows">${LEDGER.map(([n,who,val,s,k,x])=>`<div class="l-row r"><p><b>${n}</b> &middot; ${who}<span>$${val} &middot; ${s}</span></p><em class="l-${k}">${k=="ok"?I("check"):""}${x}</em></div>`).join("")}</div></div>`};

const QA=[
 ["Google",[
  ["Why isn't my business on Google Maps?","You may not have a Google Business Profile, or it may not be verified yet. Claim it, verify it, then fill in every detail. Our guide shows <a href=\"not-on-google-maps.html\">how to find out which problem you have</a>. If Google suspended your profile, here is <a href=\"google-business-profile-suspended.html\">how to get it back</a>."],
  ["How long does SEO take?","Often months. Fixes to your Google profile can show sooner than new pages, and a new website in a busy city takes longest. Our guide shows <a href=\"how-long-does-seo-take.html\">how to tell if it is working</a>."],
  ["How much does SEO cost?","Most often $500 to $1,000 a month, in two surveys of SEO companies. Our plans start at $__LOWEST__ a month plus setup, and cover more than SEO. Our guide shows <a href=\"seo-cost-small-business.html\">what to ask before you pay anyone</a>."],
  ["What is SEO?","SEO (Search Engine Optimization) is how your business shows up higher on Google when people nearby search for your services, turning local searches into calls and booked jobs. See how <a href=\"local-seo.html\">MarcoSEO local SEO works</a>."]]],
 ["AI search",[
  ["What is AEO?","Answer engine optimization. It helps AI tools like ChatGPT understand your business well enough to mention it. See <a href=\"aeo-services.html\">what our AEO service includes</a>."],
  ["How do I show up in ChatGPT?","Claim your business in ChatGPT, let its search tool read your website, and be clear about what you do and where. Our guide shows <a href=\"rank-in-chatgpt.html\">how to do each step, and how to test it</a>."],
  ["Do I still need SEO if people use AI?","Yes. AI tools often search the web for answers, so a clear website helps you in both places."]]],
 ["Reviews",[
  ["How do I get more Google reviews?","Ask every customer soon after the job and send a direct link. Never buy reviews or write your own. See how our <a href=\"review-management.html\">review management system works</a>."],
  ["Should I reply to bad reviews?","Yes, calmly and briefly. Future customers read your reply as closely as the review. Our guide shows <a href=\"remove-google-review.html\">which reviews Google will remove, and how to report one</a>."]]],
 ["Working with us",[
  ["What happens on the free consultation?","You tell us about your business. We talk through how people find you via <a href=\"local-seo.html\">local SEO</a>, <a href=\"web-design.html\">clear website pages</a> or <a href=\"booking-scheduling.html\">online booking</a>, and suggest a first step."],
  ["Who do you work with?","Small, local service businesses across home trades, healthcare and clinics, automotive, legal and financial firms, and local hospitality. Explore <a href=\"industries.html\">every industry we work with</a>, including <a href=\"home-service-seo.html\">home service SEO</a>, <a href=\"dental-seo.html\">dental practice SEO</a>, <a href=\"auto-detailing-seo.html\">auto detailing, PPF and ceramic coating</a>, <a href=\"hvac-seo.html\">HVAC companies</a>, and <a href=\"roofing-seo.html\">roofing companies</a>."]]]];
// ---------- shared ----------
const head=(title,desc,ogt,extra="",share="img/og.jpg")=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>@media (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }</style>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#E9EBED">
<meta property="og:type" content="website">
<meta property="og:title" content="${ogt}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://marcoseo.com/assets/${share}">
<link rel="canonical" href="https://marcoseo.com/__HERE__">
<meta property="og:url" content="https://marcoseo.com/__HERE__">
<link rel="icon" href="${icon}">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap">
<script>document.documentElement.classList.add("js");</script>
<link rel="stylesheet" href="style.css">
${extra}</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
`;
const di=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DI={
  down:di('<path d="M6 9l6 6 6-6"/>'),
};

const nav=(page)=>{
  const home=page=="home",h=home?"":"index.html",cur=p=>page==p?' aria-current="page"':"";
  const slug=u=>u.replace(/\.html$/,"");
  const SVC_MENU=[
    {title:"Get found online",href:"local-seo.html",sub:"Show up where customers search",items:[
      ["local-seo.html","Local SEO"],
      ["aeo-services.html","AEO &amp; AI Search"],
      ["google-business-profile.html","Google &amp; Yelp Profiles"],
      ["seo-content-writing.html","Blog &amp; Content Writing"],
      ["review-management.html","Google Review Management"]]},
    {title:"Leads &amp; booking",href:"missed-call-text-back.html",sub:"Turn searches into booked calls",items:[
      ["missed-call-text-back.html","Missed Call Text Back"],
      ["booking-scheduling.html","Online Booking &amp; Scheduling"],
      ["seo-dashboard.html","Live Lead &amp; Revenue Dashboard"],
      ["landing-page-design.html","Landing Page Design"]]},
    {title:"Websites &amp; performance",href:"web-design.html",sub:"Fast pages built for phone callers",items:[
      ["web-design.html","Web Design &amp; Development"],
      ["website-redesign.html","Website Redesign"],
      ["shopify-development.html","Shopify Development"],
      ["website-maintenance.html","Website Maintenance &amp; Hosting"],
      ["website-speed-optimization.html","Website Speed Optimization"],
      ["ada-accessibility.html","ADA Website Accessibility"]]},
    {title:"Brand, print &amp; apps",href:"brand-identity-design.html",sub:"Look sharp on trucks and tools",items:[
      ["brand-identity-design.html","Brand Identity &amp; Logo Design"],
      ["print-signage-design.html","Print &amp; Signage Design"],
      ["saas-app-development.html","SaaS &amp; App Development"]]}
  ];
  const IND_MENU=[
    {title:"Home &amp; trades",href:"home-service-seo.html",sub:"Urgent, planned and seasonal work",items:[
      ["home-service-seo.html","Home Service SEO Hub"],
      ["hvac-seo.html","HVAC SEO"],
      ["roofing-seo.html","Roofing SEO"],
      ["plumber-seo.html","Plumber SEO"],
      ["electrician-seo.html","Electrician SEO"],
      ["remodeling-seo.html","Kitchen, Bath &amp; Remodeling"]]},
    {title:"Healthcare &amp; wellness",href:"dental-seo.html",sub:"Clinics, care plans and trust",items:[
      ["dental-seo.html","Dental SEO"],
      ["med-spa-seo.html","Med Spa &amp; Beauty SEO"],
      ["chiropractor-pt-seo.html","Chiropractor &amp; PT SEO"],
      ["senior-care-seo.html","Senior Care SEO"],
      ["veterinary-seo.html","Veterinary &amp; Pet Care SEO"]]},
    {title:"Auto &amp; towing",href:"auto-detailing-seo.html",sub:"Bays, protection film and dispatch",items:[
      ["auto-detailing-seo.html","Auto Detailing SEO"],
      ["ppf-marketing.html","PPF Marketing"],
      ["ceramic-coating-marketing.html","Ceramic Coating Marketing"],
      ["auto-repair-seo.html","Auto Repair SEO"],
      ["towing-seo.html","Towing &amp; Roadside SEO"]]},
    {title:"Legal, B2B &amp; community",href:"industries.html",sub:"Offices, food and local programs",items:[
      ["law-firm-seo.html","Law Firm SEO"],
      ["accountant-cpa-seo.html","CPA &amp; Accountant SEO"],
      ["real-estate-seo.html","Real Estate &amp; Property SEO"],
      ["it-msp-seo.html","IT Services &amp; MSP SEO"],
      ["restaurant-seo.html","Restaurant, Cafe &amp; Bakery SEO"],
      ["daycare-preschool-seo.html","Daycare &amp; Preschool SEO"]]}
  ];
  const mega=(id,cols,allHref,allLabel)=>`<div class="mega" id="${id}" hidden>
      <div class="mega__grid">${cols.map(c=>`<div class="mega__col">
        <a class="mega__head" href="${c.href}">${c.title}</a>
        <p class="mega__sub">${c.sub}</p>
        <div class="mega__links">${c.items.map(([u,l])=>`<a href="${u}"${page===slug(u)?' aria-current="page"':""}>${l}</a>`).join("")}</div>
      </div>`).join("")}</div>
      <div class="mega__foot">
        <svg class="mega__mark" viewBox="${MARK_VB}" aria-hidden="true">${mark("currentColor")}</svg>
        <span class="mega__ask">Not sure where to start?</span>
        <a class="mega__cta" href="book.html">${CTA}</a>
        <a class="mega__tel" href="tel:+19254131735">(925) 413-1735</a>
        <a class="mega__all" href="${allHref}">${allLabel}</a>
      </div>
    </div>`;
  const LOC_MENU=[
    {title:"Tri-Valley",href:"locations.html",sub:"San Ramon, Amador &amp; Livermore valleys",items:[
      ["san-ramon-seo.html","San Ramon SEO"],
      ["pleasanton-seo.html","Pleasanton SEO"],
      ["dublin-seo.html","Dublin SEO"],
      ["livermore-seo.html","Livermore SEO"],
      ["danville-seo.html","Danville SEO"],
      ["alamo-seo.html","Alamo SEO"]]},
    {title:"East Bay",href:"locations.html",sub:"Central &amp; East Contra Costa",items:[
      ["walnut-creek-seo.html","Walnut Creek SEO"],
      ["lafayette-seo.html","Lafayette SEO"],
      ["orinda-seo.html","Orinda SEO"],
      ["moraga-seo.html","Moraga SEO"],
      ["pleasant-hill-seo.html","Pleasant Hill SEO"],
      ["concord-seo.html","Concord SEO"],
      ["antioch-seo.html","Antioch SEO"],
      ["brentwood-seo.html","Brentwood SEO"]]},
    {title:"Central Valley &amp; Delta",href:"locations.html",sub:"River, Valley &amp; Sacramento metro",items:[
      ["rio-vista-seo.html","Rio Vista SEO"],
      ["the-delta-seo.html","The Delta SEO"],
      ["modesto-seo.html","Modesto SEO"],
      ["central-valley-seo.html","Central Valley SEO"],
      ["sacramento-area-seo.html","Sacramento area SEO"]]},
    {title:"Regions",href:"locations.html",sub:"Multi-county California corridors",items:[
      ["bay-area-seo.html","Bay Area SEO"],
      ["silicon-valley-seo.html","Silicon Valley SEO"],
      ["east-bay-and-delta-seo.html","East Bay and Delta SEO"],
      ["peninsula-and-south-bay-seo.html","Peninsula and South Bay SEO"],
      ["north-bay-and-solano-seo.html","North Bay and Solano SEO"],
      ["central-coast-seo.html","Central Coast SEO"]]}
  ];
  const svcActive=SVC_MENU.some(c=>c.items.some(([u])=>slug(u)===page));
  const locActive=page=="locations"||LOC_MENU.some(c=>c.items.some(([u])=>slug(u)===page));
  const indActive=!locActive&&(page=="industries"||/(-seo|ppf-marketing|ceramic-coating-marketing)$/.test(page));
  return `<header class="bar">
  <div class="bar__in">
    <a class="wordmark" href="${home?"#top":"index.html"}"${cur("home")}><svg viewBox="${MARK_VB}" aria-hidden="true">${mark("currentColor")}</svg>MarcoSEO</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span>Menu</span></button>
    <nav class="menu" id="menu" aria-label="Main">
      <div class="nav-drop" data-drop="services">
        <div class="nav-drop__trig"><a class="nav-drop__link" href="${h}#services"${svcActive?' aria-current="true"':""}>Services</a><button type="button" class="nav-drop__tgl" aria-expanded="false" aria-controls="drop-services" aria-label="Services menu">${DI.down}</button></div>
        ${mega("drop-services",SVC_MENU,h+"#services","See all 18 services")}
      </div>
      <a href="${h}#pricing">Pricing</a>
      <a href="${h}#free-check">Free check</a>
      <a href="answers.html"${cur("answers")}>FAQ</a>
      <a href="guides.html"${page=="guide"?' aria-current="true"':cur("guides")}>Guides</a>
      <div class="nav-drop" data-drop="industries">
        <div class="nav-drop__trig"><a class="nav-drop__link" href="industries.html"${indActive?' aria-current="true"':""}>Industries</a><button type="button" class="nav-drop__tgl" aria-expanded="false" aria-controls="drop-industries" aria-label="Industries menu">${DI.down}</button></div>
        ${mega("drop-industries",IND_MENU,"industries.html","Browse all 29 industry playbooks")}
      </div>
      <div class="nav-drop" data-drop="locations">
        <div class="nav-drop__trig"><a class="nav-drop__link" href="locations.html"${locActive?' aria-current="true"':""}>Locations</a><button type="button" class="nav-drop__tgl" aria-expanded="false" aria-controls="drop-locations" aria-label="Locations menu">${DI.down}</button></div>
        ${mega("drop-locations",LOC_MENU,"locations.html","Browse all 25 service areas")}
      </div>
      <a href="${h}#about">About</a>
      <a class="btn btn--primary${home?" btn--line":""}" href="${page=="book"?"#contact":"book.html"}">${CTA}</a>
    </nav>
  </div>
</header>
`};
const foot=(page)=>{
  const home=page=="home",h=home?"":"index.html";
  const slug=href=>href.replace(/\.html$/,"");
  const flink=(href,label)=>`<a href="${href}"${page===slug(href)?' aria-current="page"':""}>${label}</a>`;
  const fgrp=(title,items)=>`<div class="foot__group"><h3>${title}</h3><div class="foot__list">${items.map(([u,l])=>flink(u,l)).join("")}</div></div>`;
  const SVC_COLS=[
    [["Get found online",[
      ["local-seo.html","Local SEO"],
      ["aeo-services.html","Answer Engine Optimization (AEO)"],
      ["google-business-profile.html","Google &amp; Yelp Profiles"],
      ["seo-content-writing.html","Blog &amp; Content Writing"],
      ["review-management.html","Google Review Management"]]]],
    [["Leads &amp; booking",[
      ["missed-call-text-back.html","Missed Call Text Back"],
      ["booking-scheduling.html","Online Booking &amp; Scheduling"],
      ["seo-dashboard.html","Live Lead &amp; Revenue Dashboard"],
      ["landing-page-design.html","Landing Page Design"]]]],
    [["Websites &amp; performance",[
      ["web-design.html","Web Design &amp; Development"],
      ["website-redesign.html","Website Redesign"],
      ["shopify-development.html","Shopify Development"],
      ["website-maintenance.html","Website Maintenance &amp; Hosting"],
      ["website-speed-optimization.html","Website Speed Optimization"],
      ["ada-accessibility.html","ADA Website Accessibility"]]]],
    [["Brand, print &amp; apps",[
      ["brand-identity-design.html","Brand Identity &amp; Logo Design"],
      ["print-signage-design.html","Print &amp; Signage Design"],
      ["saas-app-development.html","SaaS &amp; App Development"]]]]
  ];
  const IND_COLS=[
    [["Home &amp; trades",[
      ["home-service-seo.html","Home Service SEO Hub"],
      ["hvac-seo.html","HVAC SEO"],
      ["roofing-seo.html","Roofing SEO"],
      ["plumber-seo.html","Plumber SEO"],
      ["electrician-seo.html","Electrician SEO"],
      ["solar-seo.html","Solar &amp; Battery SEO"],
      ["cleaning-seo.html","Cleaning &amp; Janitorial SEO"],
      ["restoration-seo.html","Water Damage &amp; Restoration SEO"],
      ["landscaping-seo.html","Landscaping &amp; Lawn Care SEO"],
      ["pest-control-seo.html","Pest Control SEO"],
      ["remodeling-seo.html","Kitchen, Bath &amp; Remodeling SEO"]]]],
    [["Healthcare &amp; wellness",[
      ["dental-seo.html","Dental SEO"],
      ["med-spa-seo.html","Med Spa &amp; Beauty SEO"],
      ["chiropractor-pt-seo.html","Chiropractor &amp; PT SEO"],
      ["senior-care-seo.html","Senior Care SEO"]]],
     ["Legal, CPA &amp; B2B",[
      ["law-firm-seo.html","Law Firm SEO"],
      ["accountant-cpa-seo.html","CPA &amp; Accountant SEO"],
      ["real-estate-seo.html","Real Estate &amp; Property SEO"],
      ["it-msp-seo.html","IT Services &amp; MSP SEO"]]]],
    [["Auto &amp; towing",[
      ["auto-detailing-seo.html","Auto Detailing SEO"],
      ["ppf-marketing.html","PPF Marketing"],
      ["ceramic-coating-marketing.html","Ceramic Coating Marketing"],
      ["auto-repair-seo.html","Auto Repair SEO"],
      ["towing-seo.html","Towing &amp; Roadside SEO"]]],
     ["Food, fitness &amp; community",[
      ["restaurant-seo.html","Restaurant, Cafe &amp; Bakery SEO"],
      ["fitness-studio-seo.html","Fitness, Martial Arts &amp; Yoga SEO"],
      ["daycare-preschool-seo.html","Daycare &amp; Preschool SEO"],
      ["veterinary-seo.html","Veterinary &amp; Pet Care SEO"]]]],
    [["Directory &amp; guides",[
      ["industries.html","All Industries Directory"],
      ["guides.html","Owner Guides"],
      ["answers.html","Straight Answers (FAQ)"],
      ["seo-cost-small-business.html","What SEO Costs"],
      ["how-to-choose-an-seo-company.html","How to Choose an SEO Company"],
      ["rank-in-chatgpt.html","Show Up in ChatGPT"]]]]
  ];
  const LOC_COLS=[
    [["Tri-Valley",[
      ["san-ramon-seo.html","San Ramon SEO"],
      ["pleasanton-seo.html","Pleasanton SEO"],
      ["dublin-seo.html","Dublin SEO"],
      ["livermore-seo.html","Livermore SEO"],
      ["danville-seo.html","Danville SEO"],
      ["alamo-seo.html","Alamo SEO"]]]],
    [["East Bay",[
      ["walnut-creek-seo.html","Walnut Creek SEO"],
      ["lafayette-seo.html","Lafayette SEO"],
      ["orinda-seo.html","Orinda SEO"],
      ["moraga-seo.html","Moraga SEO"],
      ["pleasant-hill-seo.html","Pleasant Hill SEO"],
      ["concord-seo.html","Concord SEO"],
      ["antioch-seo.html","Antioch SEO"],
      ["brentwood-seo.html","Brentwood SEO"]]]],
    [["Central Valley &amp; Delta",[
      ["rio-vista-seo.html","Rio Vista SEO"],
      ["the-delta-seo.html","The Delta SEO"],
      ["modesto-seo.html","Modesto SEO"],
      ["central-valley-seo.html","Central Valley SEO"],
      ["sacramento-area-seo.html","Sacramento area SEO"]]]],
    [["Regions &amp; Hub",[
      ["locations.html","All 25 Locations Directory"],
      ["bay-area-seo.html","Bay Area SEO"],
      ["silicon-valley-seo.html","Silicon Valley SEO"],
      ["east-bay-and-delta-seo.html","East Bay and Delta SEO"],
      ["peninsula-and-south-bay-seo.html","Peninsula and South Bay SEO"],
      ["north-bay-and-solano-seo.html","North Bay and Solano SEO"],
      ["central-coast-seo.html","Central Coast SEO"]]]]
  ];
  const COMPANY=[
      [home?"#top":"index.html","Home"],
      [h+"#pricing","Pricing"],
      [h+"#free-check","Free Search Check"],
      [h+"#about","About"],
      ["locations.html","Locations"],
      [page=="book"?"#contact":"book.html","Book a Free Consultation"],
      ["privacy.html","Privacy"],
      ["terms.html","Terms"]];
  const band=(heading,cols)=>`<div class="foot__band"><h2 class="foot__title">${heading}</h2><div class="foot__cols">${cols.map(c=>`<div class="foot__col">${c.map(([t,items])=>fgrp(t,items)).join("")}</div>`).join("")}</div></div>`;
  return `
<footer class="foot">
  <div class="wrap">
    <div class="foot__top">
      <div><a class="wordmark foot__brand" href="${home?"#top":"index.html"}"><svg viewBox="${MARK_VB}" aria-hidden="true">${mark("currentColor")}</svg>MarcoSEO</a>
      <p class="foot__line">From found to booked.</p></div>
      <div class="foot__reach"><a class="foot__tel" href="tel:+19254131735">(925) 413-1735</a><a class="foot__book" href="${page=="book"?"#contact":"book.html"}">${CTA}</a></div>
    </div>
    <nav aria-label="Footer">
      ${band("Services",SVC_COLS)}
      ${band("Industries",IND_COLS)}
      ${band("Locations",LOC_COLS)}
      <div class="foot__company">${COMPANY.map(([u,l])=>flink(u,l)).join("")}</div>
    </nav>
    <p class="foot__legal">&copy; <span id="year">2026</span> MarcoSEO. Google, Yelp and ChatGPT are trademarks of their owners, who are not affiliated with us. Businesses, ratings and messages shown on screens are made-up examples.</p>
  </div>
</footer>

<script src="main.js"></script>
<i id="page-ready" hidden></i>
</body>
</html>
`};
// Opened at Services, Free check, About or Pricing from another page: Home waits to show until main.js has put it at the section
const ARRIVE=`<script>if(/^#(services|free-check|about|pricing)$/.test(location.hash))document.head.insertAdjacentHTML("beforeend",'<link rel="expect" href="#page-ready" blocking="render">')</script>\n`;
// The booking page is fetched early, so it is ready when the button is pressed
const END_FONTS=`<link rel="prefetch" href="book.html">
<script type="speculationrules">{"prerender":[{"where":{"href_matches":"*/book.html*"},"eagerness":"moderate"}]}</script>
`;
// Bookings. Book my call sends them to the MarcoSEO inbox from the page, through Web3Forms (free).
// FORM_KEY: the access key Web3Forms gives for team.strideup@gmail.com. If it is ever emptied, Book my call opens Gmail in a new tab with the email written instead, so no booking is lost.
// MEET_LINK: the Google Meet link for these calls, shown on "You're booked". Empty: the confirmation says the link will come by email.
// BOOK_URL: the web app address of source/google-calendar-booking.gs (steps in source/README.md). When set, Book my call books the
// call into the MarcoSEO Google Calendar with its own Meet link, the visitor gets a "You're booked" email and a calendar invite,
// and busy times are hidden. If it cannot be reached, the booking still goes through Web3Forms.
// The days and times visitors can pick are at the top of menu-and-forms.js (and in the .gs file)
const BOOK_URL="https://script.google.com/macros/s/AKfycbxq1Ad5UMOn_zVOargEn_76okIrqM7ngMboEnP6KU_kcgF04_6FeCGkr48kO_5hv4p18Q/exec";
const FORM_KEY="28d92adf-9a5a-4b65-a4b4-00bbc0c6e49d", MEET_LINK="https://meet.google.com/atu-adjq-zvm";
const bkIco={
  clock:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  video:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/></svg>`};
const fld=(id,label,input,err)=>`<div class="field"><label for="f-${id}">${label}</label>${input}${err?`<p class="err" id="e-${id}" hidden>${err}</p>`:""}</div>`;
// The booking questions, one at a time. Each answer is sent to MarcoSEO in the words shown on its button.
const qi=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HELP=[
 ["Show up on Google",'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/>'],
 ["Google Maps and Yelp",'<path d="M12 21c-4.5-5-7-8.3-7-11.500a7 7 0 0 1 14 0C19 12.7 16.5 16 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'],
 ["Show up in ChatGPT",'<path d="M4 5h16v11h-8.500L7 20v-4H4z"/><path d="M8.5 10.500h7"/>'],
 ["Get more reviews",'<path d="M12 3.500l2.6 5.4 5.9.8-4.3 4.1 1.1 5.900L12 16.800l-5.3 2.9 1.1-5.900L3.5 9.700l5.9-.8z"/>'],
 ["Answer missed calls",'<path d="M6 3h3l2 5-2.5 1.500a11 11 0 0 0 5 5L15 12l5 2v3a3 3 0 0 1-3 3A14 14 0 0 1 3 6a3 3 0 0 1 3-3z"/><path d="M15 4l5 5M20 4v5h-5"/>'],
 ["New website pages",'<path d="M6 3h8l4 4v14H6zM14 3v4h4"/><path d="M9.5 12h5M9.5 16h5"/>'],
 ["Not sure yet",'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.500a2.5 2.5 0 1 1 3.6 2.300c-.8.4-1.1.9-1.1 1.700M12 16.800v.1"/>']];
const GOAL=[
 ["Book more jobs",'<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15.200l2.2 2.2 4-4.2"/>'],
 ["Win bigger jobs",'<path d="M4 17l5.5-5.5 3.5 3.500L20 8M14.5 8H20v5.5"/>'],
 ["Show up above competitors",'<path d="M4 20v-5h5v5M9.5 20V9h5v11M15 20v-8h5v8M3 20h18"/>'],
 ["Stop losing missed calls",'<path d="M12 3.500a6 6 0 0 1 6 6c0 5 2 6.5 2 6.500H4s2-1.5 2-6.500a6 6 0 0 1 6-6zM10 19.500a2.2 2.2 0 0 0 4 0"/>'],
 ["Look more professional",'<path d="M12 3l7.5 3v5.500c0 4.7-3.2 8-7.5 9.5-4.3-1.5-7.5-4.8-7.5-9.500V6z"/><path d="M8.8 12l2.3 2.3 4.2-4.4"/>']];
const TICK='<svg class="pill__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const pills=(type,name,list)=>`<div class="pills">${list.map(([t,d])=>`<label class="pill"><input type="${type}" name="${name}" value="${t}"><span><i>${qi(d)}${TICK}</i>${t}</span></label>`).join("")}</div>`;
const QUESTIONS=[
 {id:"help",q:"What do you need help with?",sub:"Select all that apply",err:"Pick at least one. Not sure yet is fine.",role:"group",
  body:pills("checkbox","services",HELP)},
 {id:"goal",q:"What&rsquo;s your main goal?",sub:"Pick the one that matters most",err:"Pick the closest one.",role:"radiogroup",
  body:pills("radio","main_goal",GOAL)},
 {id:"time",q:"When should we talk?",sub:"All times are Pacific.",err:"Pick a time that works for you.",role:"group",
  body:`<!-- drawn by main.js -->
              <div class="pick" id="call-pick"><p class="err pick__gone" id="call-gone" role="alert" hidden></p><div class="days"></div><div class="cal" hidden></div>
                <div class="pick__times"><p class="pick__day" id="call-day" aria-live="polite"></p><div class="pick__list" role="group" aria-labelledby="call-day"></div></div>
                <button class="textbtn" type="button" id="call-more">See more dates</button></div>`},
 {id:"you",q:"Who is the call for?",sub:"",role:"group",
  body:fld("name","Your name",`<input id="f-name" name="name" autocomplete="name" enterkeyhint="next" required aria-describedby="e-name">`,"Add your name so we know who to ask for.")+
       fld("biz","Business name",`<input id="f-biz" name="business" autocomplete="organization" enterkeyhint="next" required aria-describedby="e-biz">`,"Add your business name.")},
 {id:"email",q:"Where should we send the call link?",sub:"Your confirmation comes here, with links to move or cancel.",role:"group",
  body:fld("email","Email address",`<input id="f-email" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" enterkeyhint="go" required aria-describedby="e-email">`,"Add your email, like name@example.com.")+
  `<p class="hint" id="call-hint" role="status"></p>
              <details class="more" id="call-extra"><summary>Optional note, website or guest</summary>
                ${fld("msg","Anything we should know?",`<textarea id="f-msg" name="message" rows="3"></textarea>`,"")}
                ${fld("site","Your website",`<input id="f-site" name="website" inputmode="url" autocomplete="url" autocapitalize="off" placeholder="yourdomain.com">`,"")}
                ${fld("guests","Guest emails",`<input id="f-guests" name="guests" autocomplete="off" autocapitalize="off" placeholder="name@example.com, another@example.com">`,"")}
              </details>
              <p class="bq__when" id="call-when" hidden><span>Your call: <b></b></span><button class="textbtn" type="button" id="call-change">Change</button></p>`}];
// The booking card: at the bottom of Home, and on its own page (book.html).
// One question at a time, then "You're booked".
const contact=(title)=>`  <section class="contact" id="contact" aria-labelledby="contact-h" data-key="${FORM_KEY}" data-meet="${MEET_LINK}" data-book="${BOOK_URL}">
    <div class="wrap">
      <div class="contact__top">
        <div class="contact__side">
          ${title}
          <p class="lead">Five quick questions and you are booked.</p>
        </div>
        <dl class="details">
          <div><dt>Email</dt><dd><a href="mailto:arush@marcoseo.com">arush@marcoseo.com</a></dd></div>
          <div><dt>Phone</dt><dd><a href="tel:+19254131735">925-413-1735</a></dd></div>
        </dl>
      </div>
      <div class="bk" id="call-card">
        <div class="bk__main">
          <!-- main.js shows one question at a time. Without JavaScript they all show, and Book my call sends them by email -->
          <form class="bq" id="call-form" action="https://api.web3forms.com/submit" method="POST" novalidate>
            <input type="hidden" name="access_key" value="${FORM_KEY}">
            <input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="bq__top"><p class="bq__host"><span class="bk__mark"><svg viewBox="${MARK_VB}" aria-hidden="true">${mark("#FFFFFF")}</svg></span>30 min on Google Meet</p><div class="bq__dashes" aria-hidden="true"><i></i><i></i><i></i></div></div>
${QUESTIONS.map((x,i)=>`            <div class="bq__step" data-q="${x.id}" role="${x.role}" aria-labelledby="q-${x.id}"${x.err?` aria-describedby="e-${x.id}"`:""}>
              <${title.startsWith("<h1")?"h2":"h3"} class="bq__h" id="q-${x.id}" tabindex="-1"><span class="vh">Question ${i+1} of ${QUESTIONS.length}. </span>${x.q}</${title.startsWith("<h1")?"h2":"h3"}>
              ${x.sub?`<p class="bq__sub">${x.sub}</p>`:""}
              ${x.err?`<p class="err" id="e-${x.id}" role="alert" hidden>${x.err}</p>`:""}
              <div class="bq__body">${x.body}</div>
            </div>`).join("\n")}
            <p class="err bk__fail" id="call-fail" role="alert" hidden></p>
            <div class="bq__foot">
              <button class="btn btn--plain" type="button" id="call-back">${I("back")}Back</button>
              <button class="btn btn--primary btn--big" type="submit" id="call-next">Book my call</button>
            </div>
            <p class="bq__legal">By booking, you agree to our <a href="terms.html" target="_blank" rel="noopener">terms<span class="vh"> (opens in a new tab)</span></a>. We use these details to set up your call, as our <a href="privacy.html" target="_blank" rel="noopener">privacy policy<span class="vh"> (opens in a new tab)</span></a> explains.</p>
          </form>
          <div class="bk__move" id="call-move" aria-live="polite"></div>
          <div class="bk__done" id="call-done" tabindex="-1" hidden></div>
        </div>
      </div>
    </div>
  </section>`;
const end=()=>`
  <section class="end">
    <div class="wrap">
      <h2 class="rise"><span>Start with a free consultation.</span></h2>
      <p class="end__sub">We will tell you what to do first.</p>
      <a class="btn btn--primary btn--big" href="book.html">${CTA}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
      <p class="end__note">30-minute call &middot; No obligation</p>
    </div>
  </section>
</main>
`;
const gi=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const G2={back:gi('<path d="M19 12H5M11 6l-6 6 6 6"/>'),fwd:gi('<path d="M5 12h14M13 6l6 6-6 6"/>'),re:gi('<path d="M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5"/>'),x:gi('<path d="M6 6l12 12M18 6L6 18"/>'),
 tune:gi('<path d="M4 8h7M17 8h3M4 16h3M13 16h7"/><circle cx="14" cy="8" r="2.500"/><circle cx="10" cy="16" r="2.500"/>'),star:gi('<path d="M12 4l2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z"/>'),
 dots:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
 apps:'<svg viewBox="0 0 24 24" fill="currentColor">'+[5,12,19].flatMap(y=>[5,12,19].map(x=>`<circle cx="${x}" cy="${y}" r="2"/>`)).join("")+'</svg>',
 lens:gi('<path d="M4 9V7a3 3 0 0 1 3-3h2M15 4h2a3 3 0 0 1 3 3v2M4 15v2a3 3 0 0 0 3 3h5"/><circle cx="12" cy="12" r="3.500"/><circle cx="18" cy="18" r="1.500" fill="currentColor"/>'),
 down:gi('<path d="M6 9l6 6 6-6"/>')};
// A made-up roofer's website. It appears inside the search result on the home page
// the picture is a 3D model of a made-up house; every word on it is real text
const yours=`<div class="yours"><picture><source media="(max-width: 680px) and (max-aspect-ratio: 4/5)" srcset="assets/img/oakridge-tall.jpg"><img src="assets/img/oakridge.jpg" alt="" width="720" height="450" decoding="async"></picture><div class="yours__bar">${fav}<b>Oakridge Roofing Co.</b><span>Call now</span></div><p class="yours__h">Roof repair in your town</p><p class="yours__p">Local crew. Clear quotes.</p><span class="yours__btn">Book online</span></div>`;
// a made-up competitor, so the results page reads like a real one
const rival='<svg class="fav" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#1E3A5F"/><path d="M7 19.500L16 10l9 9.500h-5L16 15.200l-4 4.300z" fill="#fff"/></svg>';
const serp=`<div class="serp" aria-hidden="true">
          <div class="tabs"><i></i><i></i><i></i><div class="tab">${I("search")}<span>roofer near me - Google Search</span>${G2.x}</div>${I("plus")}</div>
          <div class="addr">${G2.back}${G2.fwd}${G2.re}<div class="addr__url">${G2.tune}<span>google.com/search?q=roofer+near+me</span>${G2.star}</div><b class="me-dot">S</b>${G2.dots}</div>
          <div class="goog">
            <div class="goog__top"><div class="goog__q"><span>roofer near me</span>${G2.x}<em></em>${I("mic")}${G2.lens}${I("search")}</div>${G2.apps}<b class="me-dot">S</b></div>
            <div class="goog__tabs"><b>All</b><span>Maps</span><span>Images</span><span>Videos</span><span>News</span><span>More</span><em>Tools</em><i class="goog__load"></i></div>
            <div class="goog__grid">
              <div class="hit"><div class="hit__site">${fav}<span><b>Oakridge Roofing Co.</b><small>https://oakridgeroofing.com</small></span>${G2.dots}</div><p class="hit__title">Roof Repair Near You | Oakridge Roofing Co.</p><p class="hit__p">Leaks, storm damage and new roofs. Local crew, clear quotes. Book a <b>roofer near</b> you online.</p></div>
              <div class="side">
                <div class="slot">${yours}</div>
                <div class="kp"><p class="kp__name">Oakridge Roofing Co.</p><p class="kp__stars"><span>4.9</span>${five}<u>(142 Google reviews)</u></p><p class="kp__type">Roofing contractor</p><div class="kp__acts"><span>${I("phone")}Call</span><span>${I("route")}Directions</span><span>${I("globe")}Website</span></div><p class="kp__area"><b>Service area:</b> Your town and nearby</p><p><b>Hours:</b> <em>Open now</em></p><p><b>Phone:</b> <span class="keep">(512) 555-0194</span></p><div class="kp__say"><span>R</span><div>${five}<p>\u201cFast, honest quote and fixed our leak the same afternoon.\u201d</p></div></div></div>
              </div>
              <div class="paa"><p>People also ask</p>${["How do I know if my roof needs a repair?","Can a roof leak be fixed in the rain?","Who do I call for a leaking roof?","How long does a roof repair take?"].map(q=>`<div>${q}${G2.down}</div>`).join("")}</div>
              <div class="hit hit--two"><div class="hit__site">${rival}<span><b>Summit Ridge Roofing</b><small>https://summitridgeroofing.com/emergency</small></span>${G2.dots}</div><p class="hit__title">Emergency Roof Leak Repair &amp; Tarping | Summit Ridge Roofing</p><p class="hit__p">Leaking ceiling after a storm? Our local roofing crew responds fast with clear estimates and full shingle or flashing repairs.</p><div class="hit__links"><span>Free Leak Estimate</span><span>Storm Repair</span></div></div>
            </div>
          </div>
        </div>`;
// the workspace that used to sit at the top of Home (leads, one conversation, results; all made up). Not shown at the
// moment: the map took its place on 2026-12-18. Kept, with its styles, until we decide whether it comes back somewhere else
const W2={inbox:ln('<path d="M4 13h4.5l1.5 3h4l1.5-3H20"/><path d="M6.5 5h11L20 13v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5z"/>'),star:ln('<path d="M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.500L4 9.700l5.600-.7z"/>'),rank:ln('<path d="M4 17l5-5 4 3 7-8"/><path d="M15.5 7H20v4.5"/>'),cal:ln('<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>'),pin:ln('<path d="M12 21c4.500-4.800 6.500-8 6.500-11a6.500 6.500 0 0 0-13 0c0 3 2 6.200 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>')};
const app=`<div class="app"><div class="app__in">
          <div class="pane rail"><div class="rail__brand"><svg viewBox="${MARK_VB}">${mark()}</svg><b>MarcoSEO</b></div>
            <span class="rail__new">${I("plus")}New inquiry</span>
            <p class="rail__h">Recent leads</p>
            ${[["Nathan Miller","Leaking roof"],["Sam W.","Metal roof"],["Maria S.","New gutters"],["Dan R.","Roof check"]].map(([n,s],k)=>`<p class="rail__lead${k?"":" on"}"><b>${n}</b> &middot; ${s}</p>`).join("")}
            <div class="rail__links">${[["inbox","Inbox"],["star","Reviews"],["rank","Local SEO"],["cal","Calendar"]].map(([k,n])=>`<span>${W2[k]}${n}</span>`).join("")}</div></div>
          <div class="pane talk"><p class="pane__top"><span>Leads</span><i>/</i><b>Nathan Miller &middot; Leaking roof</b></p>
            <div class="talk__in"><div class="inq"><p>Hi, my roof is leaking near the chimney. Can you come out tomorrow?</p><span>${W2.pin}Google Maps &middot; 0.8 mi away</span></div>
              <p class="auto"><span>${I("check")}Instant SMS reply sent in 14s</span><span>${I("check")}Checked crew availability</span></p>
              <p class="bub-out">Yes! Is everyone safe? Tuesday at 2:00&nbsp;PM is open.</p><p class="bub-in late">2 works. Thank you!</p>
              <p class="done late">${I("check")}<span><b>Booked for Tue 2:00 PM</b> &middot; Calendar synced</span></p></div>
            <div class="reply"><span>Reply to Nathan Miller...</span><em>${I("up")}</em></div></div>
          <div class="pane wins"><p class="pane__top"><b>Visibility &amp; Bookings</b><span>Oakridge Roofing Co.</span></p>
            <div class="wins__in"><div class="kpi"><div class="kpi__row">${[["Local calls","42"],["Growth","+18.4%"],["Booked rate","68%"]].map(([n,v])=>`<p><span>${n}</span><b>${v}</b></p>`).join("")}</div>
              <p class="kpi__key"><span><i></i>Search visibility</span><span><i></i>Booked jobs</span></p>
              <div class="plot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="p-grid" d="M0 25H100M0 50H100M0 75H100"/><path class="p-a1" d="M0 86C5.6 85.2 11.1 83.5 16.7 81C22.2 78.5 27.8 75.2 33.3 71C38.9 66.8 44.4 61.2 50 56C55.6 50.8 61.1 45.2 66.7 40C72.2 34.8 77.8 29.7 83.3 25C88.9 20.3 94.4 14.2 100 12V100H0z"/><path class="p-a2" d="M0 95C5.6 94.7 11.1 94.3 16.7 93C22.2 91.7 27.8 89.5 33.3 87C38.9 84.5 44.4 81.5 50 78C55.6 74.5 61.1 70 66.7 66C72.2 62 77.8 57.8 83.3 54C88.9 50.2 94.4 44.8 100 43V100H0z"/><path class="p-l1" d="M0 86C5.6 85.2 11.1 83.5 16.7 81C22.2 78.5 27.8 75.2 33.3 71C38.9 66.8 44.4 61.2 50 56C55.6 50.8 61.1 45.2 66.7 40C72.2 34.8 77.8 29.7 83.3 25C88.9 20.3 94.4 14.2 100 12"/><path class="p-l2" d="M0 95C5.6 94.7 11.1 94.3 16.7 93C22.2 91.7 27.8 89.5 33.3 87C38.9 84.5 44.4 81.5 50 78C55.6 74.5 61.1 70 66.7 66C72.2 62 77.8 57.8 83.3 54C88.9 50.2 94.4 44.8 100 43"/></svg><i style="top:12%"></i><i style="top:43%"></i></div>
              <p class="plot__x"><span>0</span><span>30</span><span>60</span><span>90 days</span></p></div>
              <div class="book"><p class="book__h">Recent bookings</p><p class="book__r book__r--h"><span>Lead</span><span>Service</span><span>Value</span><span>Status</span></p>
              ${[["Nathan M.","Leaking roof","$2,400","Booked"],["Alex T.","Storm repair","$4,500","Booked"],["Jo P.","Skylight","$2,100","Completed"]].map(([n,s,v,t],k)=>`<p class="book__r"><b>${n}</b><span>${s}</span><span>${v}</span><span>${k?"":'<em class="open">Replying</em>'}<em class="${k==2?"past":k?"":"late"}">${t}</em></span></p>`).join("")}</div></div></div>
        </div></div>`;
const by=(id)=>services.find(s=>s.id==id);
const card=(id,cls)=>{const s=by(id);return `<article class="card ${cls}"><div class="card__text"><h3>${s.name}</h3><p>${s.line}</p><p class="card__more"><a href="${s.url}">See how ${s.label} works</a></p></div><div class="card__shot" aria-hidden="true">${shots[s.g]}</div></article>`};
const ask=(q,open)=>`<details${open?" open":""}><summary>${q[0]}<span aria-hidden="true"></span></summary><p>${q[1]}</p></details>`;
const find=(t)=>QA.flatMap(([,q])=>q).find(([n])=>n.startsWith(t));

// ---------- pricing (on Home, above the questions) ----------
// key: the 3 or 4 short points on the card. list: the full feature list, shown under "See full feature list"
const plans=[
 {id:"starter",name:"Starter",line:"Get the basics right and stop losing calls.",price:2000,fee:"Plus $500 setup",setup:"Plus $500 setup.",btn:"btn--quiet",
  key:["Google and Yelp profiles set up right","SEO for 5 service pages","2 articles a month","Missed-call text-back"],
  list:["Google Business Profile and Yelp profile optimization","On-page SEO for 5 service pages","2 articles a month","Missed-call text-back","A simple monthly dashboard: calls, reviews and rankings"]},
 {id:"growth",name:"Growth",line:"Show up in more places and book around the clock.",price:3000,fee:"Plus $1,000 setup",setup:"Plus $1,000 setup, waived with a <span class='keep'>6-month</span> commitment.",btn:"btn--primary",pop:true,all:"Everything in Starter, plus:",
  key:["Everything in Starter","Show up when people ask ChatGPT","AI receptionist for calls and texts, 24/7","Online booking and a live dashboard"],
  list:["AEO: schema, FAQs, llms.txt and answer-first rewrites","Pages for each city and each service","6 articles a month and 4 social posts a week from your content agent","Review engine for Google, plus a Yelp badge","AI receptionist for calls and texts 24/7, with quotes and bookings","Online booking with deposits","Maintenance reminders and <span class='keep'>win-back</span> texts","Live dashboard: calls, bookings and revenue by channel, plus AI visibility"]},
 {id:"dominate",name:"Dominate",line:"Go all in on being the first call in your city.",price:5000,fee:"Plus $2,000 setup and ad spend",setup:"Plus $2,000 setup. Ad spend is extra.",btn:"btn--quiet",all:"Everything in Growth, plus:",
  key:["Everything in Growth","Google, Yelp and Local Services ads","12 articles and 4 short videos a month","Top 3 on Maps in 90 days, guaranteed"],
  list:["12 articles a month","4 short videos a month from before and after photos","Google and Yelp ads, plus Google Local Services Ads","Instant quote tool on your website","Maintenance club setup and management","Referral outreach to local partners","Backlinks, Reddit and \u201cbest of\u201d placements","City exclusivity and a quarterly strategy call","Results guarantee: top 3 on Google Maps in 90 days, or the next month is free"]}];
// Laptops: the three plans side by side. Phones and small tablets: one plan at a time, picked with the pills on top (main.js).
// Without JavaScript every plan and every full list shows.
const chev='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
// Christmas sale: dollars off every plan. Set SALE to 0 when the sale ends: the old heading,
// plain prices, and no lights, snow caps or snowfall come back on their own.
// The cards show only what a plan costs today, with no crossed-out regular price.
const SALE=500;
const usd=n=>n.toLocaleString("en-US");
// the FAQ names the lowest plan price, so it follows the plan list and the sale
QA.forEach(([,q])=>q.forEach(x=>{x[1]=x[1].replace("__LOWEST__",()=>usd(Math.min(...plans.map(p=>p.price-SALE))))}));
const ld=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:QA.flatMap(([,q])=>q.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:a.replace(/<[^>]+>/g,"")}})))});
const r1=n=>Math.round(n*10)/10;
// string lights hanging along the top of Pricing: a wire in n swags, k bulbs on each
const lights=(cls,w,h,n,k)=>{const c=["#FF9254","#FFC15E","#E06A24"];let wire="",bulbs="",b=0;
  for(let i=0;i<n;i++){const x0=w*i/n,x1=w*(i+1)/n,cx=(x0+x1)/2,cy=h,y0=2;
    wire+=(i?"":`M${x0} ${y0}`)+`Q${cx} ${cy} ${x1} ${y0}`;
    for(let j=1;j<=k;j++){const t=j/(k+1),x=r1((1-t)**2*x0+2*(1-t)*t*cx+t*t*x1),y=r1((1-t)**2*y0+2*(1-t)*t*cy+t*t*y0)-.5*(1-Math.abs(2*t-1));
      bulbs+=`<g style="--d:${r1(-(b*1.3)%3.6)}s"><circle class="lights__glow" cx="${x}" cy="${r1(y+6.5)}" r="9" fill="${c[b%3]}"/><rect x="${r1(x-1.7)}" y="${r1(y-.5)}" width="3.4" height="3.6" rx="1" fill="#51575E"/><ellipse cx="${x}" cy="${r1(y+6.5)}" rx="3.4" ry="4.4" fill="${c[b%3]}"/></g>`;b++}}
  return `<svg class="lights ${cls}" viewBox="0 0 ${w} ${h+16}" aria-hidden="true" focusable="false"><path d="${wire}" fill="none" stroke="#51575E" stroke-width="1.3" stroke-opacity=".75"/>${bulbs}</svg>`};
// a fluffy line of snow resting on the top edge of a card (the card's edge is y=10)
const cap=seed=>{let s=seed;const rnd=()=>(s=s*16807%2147483647)/2147483647,W=300,top=[],bot=[];
  for(let x=10;x<W-14;x+=20+rnd()*16)top.push([r1(x),r1(3+rnd()*4)]);top.push([W-10,r1(4+rnd()*3)]);
  for(let x=W-14;x>14;x-=16+rnd()*18)bot.push([r1(x),r1(rnd()<.25?17+rnd()*4:12.5+rnd()*2.5)]);
  let d=`M0 13C0 8 4 ${top[0][1]} ${top[0][0]} ${top[0][1]}`;
  top.slice(1).forEach(([x,y],i)=>{const[px,py]=top[i];d+=`Q${r1((px+x)/2)} ${r1(Math.min(py,y)-3)} ${x} ${y}`});
  d+=`C${W-4} ${top.at(-1)[1]} ${W} 8 ${W} 13`;let[px,py]=[W,13];
  for(const[x,y]of bot){d+=`Q${r1((px+x)/2)} ${r1(Math.max(py,y)+2.5)} ${x} ${y}`;[px,py]=[x,y]}
  return `<svg class="tier__snow" viewBox="0 0 ${W} 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${d}Q${r1(px/2)} ${r1(py+2)} 0 13Z" fill="#FFFFFF"/></svg>`};
const pricing=`  <section class="pricing ruled${SALE?" pricing--sale":""}" id="pricing" aria-labelledby="pricing-h">
${SALE?`    <canvas class="snowfall" aria-hidden="true"></canvas>
    ${lights("lights--wide",1360,30,6,5)}${lights("lights--narrow",400,26,2,5)}
`:""}    <div class="wrap">
      <div class="pricing__head">
${SALE?`        <p class="sale-pill"><span aria-hidden="true">🎄</span> Christmas Sale — $${SALE} Off</p>
        <h2 id="pricing-h" class="rise"><span>Christmas Pricing — $${SALE} Off Every Plan</span></h2>
        <p class="lead">Start with a free audit of where you rank. The sale ends January 10.</p>`:`        <h2 id="pricing-h" class="rise"><span>Simple plans. Start free.</span></h2>
        <p class="lead">Start with a free audit of where you rank. Plans from $${usd(Math.min(...plans.map(p=>p.price)))} a month.</p>`}
      </div>
      <div class="tabs-plans" role="tablist" aria-label="Plans" hidden>${plans.map(p=>`<button type="button" role="tab" id="tab-${p.id}" aria-controls="plan-${p.id}" aria-selected="${p.pop?"true":"false"}"${p.pop?"":' tabindex="-1"'}>${p.name}${p.pop?'<i aria-hidden="true"></i>':""}</button>`).join("")}</div>
      <div class="tiers" id="tiers">
${plans.map((p,i)=>`        <article class="tier${p.pop?" tier--main on":""}" id="plan-${p.id}" aria-labelledby="${p.id}">
          ${SALE?cap(7919*(i+3)):""}<div class="tier__top"><h3 id="${p.id}">${p.name}</h3>${p.pop?'<span class="tier__pop">Most popular</span>':""}</div>
          <p class="tier__for">${p.line}</p>
          <p class="tier__price">${SALE?`<span class="vh">Christmas price </span>`:""}<b>$${usd(p.price-SALE)}</b> a month<small>${p.fee}</small></p>
          <ul class="ticks tier__key">${p.key.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
          <a class="btn ${p.btn} btn--big" href="book.html?plan=${p.id}">Ask about ${p.name}</a>
          <div class="tier__all" id="all-${p.id}">
            <p>${p.all||"What you get:"}</p>
            <ul class="ticks">${p.list.map(x=>`<li>${I("check")}${x}</li>`).join("")}</ul>
            <p class="tier__fine">${p.setup}</p>
          </div>
        </article>`).join("\n")}
      </div>
      <p class="tiers__more"><button class="tiers__toggle" type="button" aria-expanded="false" aria-controls="${plans.map(p=>"all-"+p.id).join(" ")}" hidden><span>See full feature list</span>${chev}</button></p>
    </div>
  </section>
`;

// ---------- home ----------
// The free search on the first screen (the menu's "Free check" opens here). It builds three real searches; nothing is sent to us.
// Until someone clicks in, an example plays in it
// (motion.js): a pointer clicks each box, "roofing" and "your area" type themselves, it presses the button and the
// example searches open underneath.
const hsInk=`<span class="hs__ink" aria-hidden="true"><span></span><i class="caret"></i></span>`;
const heroSearch=`<div class="hs">
            <div class="hs__box">
              <form class="hs__form" id="hs-form" role="search" aria-label="Free search check" action="#free-check" novalidate>
                <svg class="hs__glass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>
                <div class="hs__f"><label for="hs-service">We do<span class="vh"> (your service)</span></label><span class="hs__in"><input id="hs-service" name="service" placeholder="service, e.g. roofing" data-ex="roofing" autocomplete="off" enterkeyhint="next" aria-describedby="hs-hint hs-err">${hsInk}</span></div>
                <div class="hs__f"><label for="hs-town">in<span class="vh"> (your town or city)</span></label><span class="hs__in"><input id="hs-town" name="town" placeholder="your area" data-ex="your area" autocomplete="address-level2" enterkeyhint="search" aria-describedby="hs-hint hs-err">${hsInk}</span></div>
                <button class="hs__go" type="submit">Show me the searches</button>
                <span class="hs__hand" aria-hidden="true"><svg viewBox="0 0 40 52"><path d="M4 3v38l9.500-8.500L19.500 47l7.500-3.200L21 29.500h13z" fill="#1B1E22" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/></svg></span>
              </form>
              <div class="hs__pop hs__sample" aria-hidden="true" hidden>
                <p class="hs__h">Open each one and look for your name</p>
                <ol>${[["Google","roofing in your area"],["Yelp","roofing near you"],["ChatGPT","Who should I call for roofing in your area?"]].map(([n,q],i)=>`<li><p><span class="hs__n">${i+1}</span><span><b>${n}:</b> <span class="hs__q">${q}</span></span></p></li>`).join("")}</ol>
                <p class="hs__next">Don&rsquo;t see your business? <span class="hs__book">${CTA}</span></p>
              </div>
              <div class="hs__pop" id="hs-pop" hidden>
                <p class="hs__h" id="hs-h">Open each one and look for your name</p>
                <ol aria-labelledby="hs-h">${[["google","Google","https://www.google.com/"],["yelp","Yelp","https://www.yelp.com/"],["chatgpt","ChatGPT","https://chatgpt.com/"]].map(([k,n,u],i)=>`<li><a data-go="${k}" href="${u}" target="_blank" rel="noopener noreferrer"><span class="hs__n" aria-hidden="true">${i+1}</span><span><b>${n}:</b> <span class="hs__q"></span></span><span class="vh"> (opens in a new tab)</span></a></li>`).join("")}</ol>
                <p class="hs__next">Don&rsquo;t see your business? <a class="hs__book" href="book.html">${CTA}</a></p>
              </div>
            </div>
            <p class="hs__hint" id="hs-hint">Free. No sign-up. The results open right here.</p>
            <p class="hs__err" id="hs-err" hidden>Add your service and your town to see the searches.</p>
            <p class="vh" id="hs-live" aria-live="polite"></p>
          </div>`;
// Home's first screen: a made-up local area with your business in the middle and new customers coming in from the
// homes around it. Drawn on a 1200 by 500 grid; laptops show the band y 50 to 450, phones the middle x 300 to 900.
// The towns are the made-up ones on the example map further down. The labels sit on top in HTML so they stay sharp.
const MI={pin:ln('<path d="M12 21c-5-6-7-9-7-12a7 7 0 0 1 14 0c0 3-2 6-7 12z"/><circle cx="12" cy="9" r="2.4"/>'),star:ln('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>'),
 chat:ln('<path d="M4 5h16v11H10l-4 4v-4H4z"/>'),cal:ln('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),search:ln('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20.5 20.5"/>')};
const homes=[[250,170],[330,360],[455,105],[470,400],[760,95],[820,385],[930,200],[1010,330],[160,300],[1080,140]];
const rivals=[[380,250],[860,290],[690,410]];
// On load (motion CSS): the pin drops in, the glow behind it pulses, the dotted lines spread out from it, then the homes
// pop in nearest first and the labels after them. Everything that moves sits on its own layer over the map (the lines in
// their own drawing, the glow, pin and homes as small drawings of their own), so the browser can move them on the
// graphics card without redrawing the streets. at(x,y,w) places one at map spot x,y and w map units wide.
// near[i] is home i's place in line, nearest first
const reachPath=(x,y)=>`M600 250Q${(x+600)/2} ${Math.min(y,250)-40} ${x} ${y}`;
const at=(x,y,w)=>`style="--l:${x};--t:${y};--w:${w}"`;
const near=homes.map(([x,y])=>homes.filter(([a,b])=>Math.hypot(a-600,b-250)<Math.hypot(x-600,y-250)).length);
const mapSvg=`<svg class="map__svg" viewBox="0 50 1200 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
<rect width="1200" height="500" fill="#F3F4F3"/>
<path d="M0 0H1200V60C1080 95 990 40 880 62C760 86 700 30 590 48C470 68 400 20 300 44C190 70 90 30 0 52Z" fill="#D9E2E7"/>
<path d="M0 470C110 440 170 455 250 430C330 405 360 440 430 470C470 485 520 500 540 500H0Z" fill="#D9E2E7"/>
<path d="M640 210c40-30 110-25 140 5s10 80-40 85-130-50-100-90z" fill="#E1E8E0"/><path d="M90 140c30-20 80-10 90 20s-30 50-60 45-55-45-30-65z" fill="#E1E8E0"/><path d="M960 420c30-25 95-20 110 10s-40 45-80 40-55-30-30-50z" fill="#E1E8E0"/>
<g fill="none" stroke="#E2E5E8" stroke-width="5" stroke-linecap="round">${Array.from({length:13},(_,i)=>`<path d="M${60+i*90} 70V500"/>`).join("")}${Array.from({length:5},(_,i)=>`<path d="M0 ${130+i*85}H1200"/>`).join("")}</g>
<g fill="none" stroke-linecap="round"><path d="M0 250C200 230 400 280 600 250S1000 220 1200 245" stroke="#D5DADD" stroke-width="16"/><path d="M0 250C200 230 400 280 600 250S1000 220 1200 245" stroke="#FFFFFF" stroke-width="11"/>
<path d="M600 60C580 160 630 330 590 500" stroke="#D5DADD" stroke-width="14"/><path d="M600 60C580 160 630 330 590 500" stroke="#FFFFFF" stroke-width="9"/>
<path d="M120 480C300 380 420 330 600 250S980 120 1150 70" stroke="#D5DADD" stroke-width="12"/><path d="M120 480C300 380 420 330 600 250S980 120 1150 70" stroke="#FFFFFF" stroke-width="7"/></g>
<g font-family="Geist, Arial, sans-serif" font-size="15" font-weight="600" letter-spacing="2.2" fill="#8A9198"><text x="300" y="222">OAKRIDGE</text><text x="880" y="168">HILL GREEN</text><text x="200" y="400">MILL RIVER</text><text x="820" y="440">OAKRIDGE PARK</text></g>
<g opacity=".55">${rivals.map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0 0c-9-10-13-15-13-21a13 13 0 0 1 26 0c0 6-4 11-13 21z" fill="#B9C0C6"/><circle cy="-21" r="4.5" fill="#F3F4F3"/></g>`).join("")}</g>
</svg>
<svg class="map__lines" viewBox="0 50 1200 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g fill="none" stroke="#FF7A30" stroke-width="2.6" stroke-dasharray="1 8" stroke-linecap="round">${homes.map(([x,y])=>`<path d="${reachPath(x,y)}"/>`).join("")}</g></svg>
<svg class="map__at map__halo" ${at(538,188,124)} viewBox="-62 -62 124 124" aria-hidden="true"><circle r="62" fill="#FF9254" fill-opacity=".18"/><circle r="40" fill="#FF9254" fill-opacity=".28"/></svg>
${homes.map(([x,y],i)=>`<svg class="map__at map__home" style="--l:${x-16};--t:${y-16};--w:32;--i:${near[i]}" viewBox="-16 -16 32 32" aria-hidden="true"><g><circle r="15" fill="#FFFFFF" stroke="#1B1E22" stroke-width="2"/><path d="M-7 1L0-6L7 1V8H-7Z" fill="#1B1E22"/></g></svg>`).join("")}
<svg class="map__at map__pin" ${at(566,170,68)} viewBox="-34 -80 68 90" aria-hidden="true"><path d="M0 8c-22-25-32-38-32-54a32 32 0 0 1 64 0c0 16-10 29-32 54z" fill="#1B1E22"/><g transform="translate(-19 -66) scale(.82)">${mark("#FFFFFF")}</g></svg>`;
// labels: x, y on laptops, then x, y on phones (no phone spot: hidden on phones)
const mapChips=[[210,125,"chat","New lead: leaking roof",445,118],[890,115,"cal","Booked: Tue 2:00 PM",760,175],[1000,285,"star","New 5-star review"],[300,330,"pin","Call from Google Maps",440,375],[780,360,"search","ChatGPT suggested you"]];
const map=`<figure class="map"><div class="map__plane">${mapSvg}${mapChips.map(([x,y,i,t,px,py])=>`<span class="map__chip"${px?"":' data-ph="0"'} style="--x:${x};--y:${y};--px:${px||x};--py:${py||y};--i:${["chat","cal","pin","star","search"].indexOf(i)}" aria-hidden="true">${MI[i]}${t}</span>`).join("")}<span class="map__you" style="--x:600;--y:262" aria-hidden="true">Your business</span></div>
          <figcaption class="vh">A made-up map of new customers coming in from the homes around your business</figcaption></figure>`;
// Home page only: tells search engines and AI tools who MarcoSEO is. Keep it matched to the words on the page
const HOME="https://marcoseo.com/",ORG=HOME+"#organization";
const homeLd=JSON.stringify({"@context":"https://schema.org","@graph":[
{"@type":"Organization","@id":ORG,name:"MarcoSEO",url:HOME,logo:HOME+"assets/img/apple-touch-icon.png",image:HOME+"assets/img/og.jpg",
description:"MarcoSEO is a digital marketing agency that helps small, local service businesses get found on Google, Yelp and AI search, then booked.",
email:"arush@marcoseo.com",telephone:"+1-925-413-1735",areaServed:{"@type":"Country",name:"United States"},
contactPoint:{"@type":"ContactPoint",contactType:"sales",email:"arush@marcoseo.com",telephone:"+1-925-413-1735",url:HOME+"book.html"},
knowsAbout:["Local SEO","Answer engine optimization","Google Business Profile","Yelp profiles","Online reviews","Lead follow-up"],
hasOfferCatalog:{"@type":"OfferCatalog",name:"Services",itemListElement:[
["Local SEO","Helps people nearby find your business on Google."],
["Answer engine optimization (AEO)","Helps AI assistants understand and suggest your business."],
["Google and Yelp profiles","Keeps your hours, photos and details current."],
["24/7 lead follow-up","New leads hear back, day or night, and can book while you are on a job."],
["Blog and content writing","Fresh service pages and blog posts that sound like you."],
["Review systems","Asks every customer for a review."],
["Live dashboard","Shows every lead and booked job in one place."],
["Online booking and scheduling","Lets customers book open calendar slots with optional deposits and reminders."],
["Websites, brand and custom apps","Web design, redesigns, landing pages, Shopify, maintenance, speed, accessibility, branding, print and custom apps."]
].map(([name,description])=>({"@type":"Offer",itemOffered:{"@type":"Service",name,description,provider:{"@id":ORG}}}))}},
{"@type":"WebSite","@id":HOME+"#website",name:"MarcoSEO",url:HOME,inLanguage:"en-US",publisher:{"@id":ORG}}
]});
const index=head("Local SEO for Service Businesses | MarcoSEO","MarcoSEO helps local service businesses get found on Google, Yelp and AI search, then booked. Book a free consultation.","MarcoSEO | Get found. Get booked.",'<script type="application/ld+json">'+homeLd+"</script>\n"+ARRIVE+END_FONTS)+nav("home")+`
<main id="main">
  <section class="stage" id="free-check">
    <div class="stage__pin">
      <div class="page">
        <div class="page__copy">
          <p class="page__kicker">AI search and lead follow-up</p>
          <h1>Local SEO, from found to <em>booked.</em></h1>
          <p class="page__sub">We get service businesses found on Google, Yelp and ChatGPT, then answer every lead, day or night, so the job ends up on your calendar.</p>
          ${heroSearch}
          <p class="page__talk"><a class="btn btn--primary" href="book.html">${CTA}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></p>
        </div>
        <div class="page__map">${map}</div>
      </div>
      <div class="seen" id="search">
        <div class="seen__say">
          <h2><span>They search.</span> <span>You show up.</span></h2>
          <p><a href="local-seo.html">Local SEO</a> helps people nearby find you on Google.</p>
        </div>
        ${serp}
      </div>
    </div>
  </section>

  <section class="work" id="services" aria-label="Our services">
    <div class="wrap">
      <div class="grid">
        ${card("aeo","card--wide")}
        ${card("profiles","")}
        ${card("follow-up","")}
      </div>
      <h2 class="work__h rise"><span>Getting found is the start. Getting booked is the goal.</span></h2>
      <div class="trio">
        ${card("content","card--tall")}
        ${card("reviews","card--tall")}
        ${card("dashboard","card--tall")}
      </div>
      <div class="work__more">
        <h3>Booking, websites and brand services</h3>
        <div class="work__pills">
          <a href="booking-scheduling.html">Booking &amp; scheduling</a>
          <a href="web-design.html">Web design &amp; development</a>
          <a href="website-redesign.html">Website redesign</a>
          <a href="landing-page-design.html">Landing page design</a>
          <a href="shopify-development.html">Shopify development</a>
          <a href="website-maintenance.html">Website maintenance &amp; hosting</a>
          <a href="website-speed-optimization.html">Website speed optimization</a>
          <a href="ada-accessibility.html">ADA website accessibility</a>
          <a href="brand-identity-design.html">Brand identity &amp; logo design</a>
          <a href="print-signage-design.html">Print &amp; signage design</a>
          <a href="saas-app-development.html">SaaS &amp; app development</a>
        </div>
      </div>
    </div>
  </section>

  <section class="about ruled" id="about" aria-labelledby="about-h">
    <div class="wrap about__grid">
      <h2 id="about-h" class="rise"><span>A calm guide for your next step</span></h2>
      <p>We help small, local businesses across the United States grow online, one clear step at a time. Browse <a href="industries.html">all 29 industry pages</a>, explore our <a href="locations.html">25 California service-area playbooks</a>, or start with <a href="home-service-seo.html">home services</a>, <a href="dental-seo.html">dental practices</a>, <a href="auto-detailing-seo.html">detailing shops</a>, <a href="hvac-seo.html">HVAC companies</a>, or <a href="roofing-seo.html">roofing companies</a>.</p>
      <p>Fieldwork SEO Studio is MarcoSEO's keyword research and website planning tool. It helps research search demand, group related keywords, plan landing pages and review search performance using authorized Google data. <a href="privacy.html#fieldwork">Learn how Fieldwork handles Google data.</a></p>
    </div>
  </section>

${pricing}
  <section class="quick ruled" aria-labelledby="quick-h">
    <div class="wrap">
      <h2 id="quick-h" class="rise"><span>Questions, answered.</span></h2>
      <div class="asks">
        ${["How long does SEO take","What is SEO","What is AEO","What happens on"].map(t=>ask(find(t))).join("\n        ")}
      </div>
      <p class="quick__more"><a class="btn btn--quiet btn--big" href="answers.html">See all answers</a></p>
    </div>
  </section>

${contact(`<h2 id="contact-h" class="rise"><span>${CTA}</span></h2>`)}
</main>
`+foot("home");

// ---------- pricing.html ----------
// Pricing moved onto Home on 2026-12-18. The old address sends visitors (and a ?plan= in it) to the plans there
const pri=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Pricing | MarcoSEO</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://marcoseo.com/#pricing">
<meta http-equiv="refresh" content="0; url=index.html#pricing">
<script>location.replace("index.html"+location.search+"#pricing")</script>
</head>
<body>
<p><a href="index.html#pricing">Our plans are on the home page now.</a></p>
</body>
</html>
`;

// ---------- answers ----------
const ans=head("How to get found on Google and ChatGPT | MarcoSEO","Short, honest answers about Google Maps, SEO, AEO, showing up in ChatGPT and getting reviews, for local service businesses.","Straight answers about getting found",'<script type="application/ld+json">'+ld+"</script>\n"+END_FONTS)+nav("answers")+`
<main id="main">
  <section class="duo">
    <div class="duo__in">
      <div class="duo__copy">
        <h1>Straight answers about getting found.</h1>
        <p>Google, ChatGPT and reviews, in plain words.</p>
        <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
      </div>
      ${serp.replace(/<source[^>]*>/,"")}
    </div>
  </section>

  <section class="qa wrap" aria-labelledby="qa-h">
    <h2 id="qa-h" class="rise"><span>Questions, answered.</span></h2>
${QA.map(([t,q],g)=>`    <div class="qa__group">
      <h3>${t}</h3>
      <div class="asks">
${q.map((x,i)=>"        "+ask(x)).join("\n")}
      </div>
    </div>`).join("\n")}
  </section>
`+end()+foot("answers");

// ---------- booking ----------
const book=head("Book a free consultation | MarcoSEO","Book a free 30-minute consultation with MarcoSEO. Five quick questions, one at a time, then pick a time that works for you.","Book a free consultation | MarcoSEO")+nav("book")+`
<main id="main" class="booking">
${contact(`<h1 id="contact-h">${CTA}</h1>`)}
</main>
`+foot("book");

// ---------- privacy ----------
// Describes what the site really does. Update it whenever the forms, the booking script, the hosting or any tracking changes.
const MAIL='<a href="mailto:arush@marcoseo.com">arush@marcoseo.com</a>';
const PRIVACY=[
 ["What we collect",`<p>When you book a call, the form asks for:</p>
<ul>
<li>your name and email address</li>
<li>your business name, and your website if you add it</li>
<li>what you need help with, your main goal, and a note if you add one</li>
<li>the day and time you pick</li>
<li>the email addresses of any guests you add</li>
</ul>
<p>If you email or call us, we also have your email address or phone number and whatever you tell us.</p>
<p>Like most websites, ours sends basic technical details to the companies that run it when a page loads, such as your IP address and the type of browser you use.</p>`],
 ["How we use it",`<p>We use your details to book your call, send your confirmation and any changes, prepare for the call, and reply to you. Guests you add get a copy of the confirmation email, with the answers you gave us, and of the email if the call is moved or cancelled. Please only add people who expect it.</p>
<p>We also limit how many upcoming calls one email address can hold, to stop spam.</p>`],
 ["Who handles it",`<p>We do not sell your details or share them with advertisers. These companies handle them so the site can work:</p>
<ul>
<li><b>Google</b> runs our booking system, calendar, email and video calls. It also supplies the fonts on this site, so it receives your IP address when a page loads.</li>
<li><b>Web3Forms</b> passes your booking to us by email if the booking system cannot be reached.</li>
<li><b>Vercel</b> and <b>GitHub</b> host this website and may keep technical logs of visits.</li>
</ul>
<p>Each has its own privacy policy. We may also share details if the law requires it.</p>`],
 ["The free check",`<p>The service and town you type into the free check stay in your browser. If you then choose to book a call, they are copied into the booking form, and we only get them if you press Book my call.</p>
<p>While you answer the booking questions, your answers are kept in your browser tab so a reload does not lose them. They are removed once you book, or when you close the tab.</p>
<p>The free check links open Google, Yelp or ChatGPT with your search filled in. From there, those companies' own policies apply. Numbers you type into the calculators on our trade pages stay in your browser too.</p>`],
 ["Fieldwork SEO Studio and Google data",`<p>Fieldwork SEO Studio, a MarcoSEO research tool, helps businesses plan website content using search demand and performance data. Connecting Google is optional; demonstration mode does not access your Google account.</p>
<p>When you authorize the Google Ads connection, Fieldwork uses an OAuth access token and, where configured, a refresh token and your selected Ads customer ID. It sends keyword candidates, geographic targets and language settings to Google to request keyword ideas and historical metrics such as estimated search volume, advertiser competition and bid ranges. Fieldwork uses these results to prioritize search opportunities, organize page plans and prepare SEO reports. Its Ads integration performs planning reads; it does not create campaigns, change budgets or buy advertising.</p>
<p>Optional Google Search Console and Google Analytics connections, when separately authorized, read search query and page performance and aggregate organic conversion statistics to identify improvement opportunities.</p>
<p>Fieldwork runs locally in its current version. Connection credentials are configured on the host rather than included in public pages or project exports. Research results, cached metrics, page plans and performance reports are stored in a local SQLite database; cached keyword metrics are eligible for reuse for 30 days, and saved research remains until removed. Authorized operators may export reports for the relevant client. We do not sell Google user data or use it for targeted advertising. Google data is used only to deliver the requested SEO research and reporting features, subject to the Google API Services User Data Policy, including its Limited Use requirements. Optional third-party search and AI integrations require separate configuration and approval; Google user data must not be transferred to them unless permitted by Google's policies and necessary for the requested feature.</p>
<p>You can revoke Fieldwork's Google access through <a href="https://myaccount.google.com/connections">your Google Account connections</a>. Revocation stops future authorized API access but does not automatically erase locally saved research or exports. Contact <a href="mailto:arush@marcoseo.com">arush@marcoseo.com</a> for help accessing or deleting stored data and disconnecting the integration.</p>`],
 ["Cookies and tracking",`<p>We do not set cookies, show ads or use visitor tracking tools on this site. We do not follow you across other websites, and we do not allow other companies to do that here. Because of that, the site works the same way if your browser sends a Do Not Track signal.</p>`],
 ["How long we keep it",`<p>We keep booking details and messages for as long as we need them to talk with you, work with you or meet legal duties. You can ask us to delete them sooner.</p>`],
 ["See, change or delete your details",`<p>Email ${MAIL} and tell us what you would like to see, correct or delete. We may ask you to write from the address you booked with, so we know it is you.</p>
<p>To move or cancel a call, use the links in your confirmation email. Anyone who has those links can see your first name, business and call time, and can change the booking, so keep them private.</p>`],
 ["Children",`<p>This site is for business owners. It is not meant for children under 13, and we do not knowingly collect their details.</p>`],
 ["Changes to this policy",`<p>If we change this policy, we will post the new version here. If a change is a big one, we will also say so on the home page.</p>`],
 ["Contact",`<p>Questions about privacy? Email ${MAIL} or call <a href="tel:+19254131735">925-413-1735</a>.</p>`]];
const priv=head("Privacy policy | MarcoSEO","How MarcoSEO handles website, booking and Fieldwork SEO Studio data, including authorized Google data.","Privacy policy | MarcoSEO")+nav("privacy")+`
<main id="main" class="policy">
  <h1>Privacy policy</h1>
  <p class="lead">This policy covers marcoseo.com and Fieldwork SEO Studio, run by MarcoSEO. In short: we collect what you send us, use it to talk with you about your business, and do not sell it.</p>
${PRIVACY.map(([t,b])=>`  <h2${t==="Fieldwork SEO Studio and Google data"?' id="fieldwork"':""}>${t}</h2>\n${b}`).join("\n")}
  <p class="policy__date">Effective December 30, 2026</p>
</main>
`+foot("privacy");

// ---------- auto detailing SEO ----------
const detail=require("./auto-detailing-seo.js")({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS});

// ---------- PPF marketing and ceramic coating marketing ----------
const film=require("./ppf-and-coating.js")({head,nav,foot,end,ask,CTA,I,plans,SALE,usd,END_FONTS});

// ---------- HVAC SEO ----------
const hvac=require("./hvac-seo.js")({head,nav,foot,end,ask,shots,CTA,I,plans,SALE,usd,END_FONTS});

// ---------- Roofing SEO ----------
const roofing=require("./roofing-seo.js")({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS});

// ---------- All industry pages & directory ----------
const INDUSTRIES=["industries","home-service-seo","dental-seo","med-spa-seo","chiropractor-pt-seo","veterinary-seo","senior-care-seo","plumber-seo","electrician-seo","solar-seo","restoration-seo","landscaping-seo","cleaning-seo","pest-control-seo","remodeling-seo","auto-repair-seo","towing-seo","law-firm-seo","accountant-cpa-seo","real-estate-seo","it-msp-seo","restaurant-seo","fitness-studio-seo","daycare-preschool-seo"];
const indPages=INDUSTRIES.map(f=>({file:f,html:require("./industries/"+f+".js")({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})}));

// ---------- All dedicated service pages ----------
const SERVICES=["local-seo","aeo-services","google-business-profile","seo-content-writing","review-management","missed-call-text-back","seo-dashboard","booking-scheduling","web-design","website-redesign","landing-page-design","shopify-development","website-maintenance","website-speed-optimization","ada-accessibility","brand-identity-design","print-signage-design","saas-app-development"];
const svcPages=SERVICES.map(f=>({file:f,html:require("./services/"+f+".js")({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})}));

// ---------- All dedicated location pages & hub ----------
const LOCATIONS=["locations","san-ramon-seo","pleasanton-seo","dublin-seo","livermore-seo","danville-seo","alamo-seo","walnut-creek-seo","lafayette-seo","orinda-seo","moraga-seo","pleasant-hill-seo","concord-seo","antioch-seo","brentwood-seo","rio-vista-seo","the-delta-seo","modesto-seo","central-valley-seo","sacramento-area-seo","bay-area-seo","silicon-valley-seo","east-bay-and-delta-seo","peninsula-and-south-bay-seo","north-bay-and-solano-seo","central-coast-seo"];
const locPages=LOCATIONS.map(f=>({file:f,html:require("./locations/"+f+".js")({head,nav,foot,end,ask,serp,shots,CTA,I,plans,SALE,usd,END_FONTS})}));

// ---------- guides (one question each) ----------
const guides=require("./guides.js")({head,nav,foot,end,ask,plans,SALE,usd,END_FONTS});

// ---------- terms ----------
// Rules for the website, the free check and the free call only. Paid work is covered by the signed client agreement, so no refund,
// cancellation or payment rules are set here. Keep it in step with `plans` (setup fees, ad spend, the Dominate guarantee).
const TERMS=[
 ["What these terms cover",`<p>These terms cover this website, the free check, the example calculators and the free consultation. By using them, you agree to these terms. If you do not agree, please do not use them.</p>
<p>Paid work is separate. It starts only after you and MarcoSEO both agree to it in writing. If that agreement and this page say different things, the agreement wins.</p>`],
 ["The free consultation",`<p>The call is free, lasts about 30 minutes and does not commit you to anything. You need to be at least 18 and booking for a business you own or can speak for.</p>
<p>You can move or cancel your call with the links in your confirmation email. We may need to move or cancel a call too, and we may turn down bookings that look like spam.</p>
<p>What we say on the call is general marketing advice based on what you tell us. It is not legal, tax or financial advice.</p>`],
 ["Plans, prices and refunds",`<p>The plans on this site describe what we offer. They are not a contract. Setup fees are extra unless the plan says they are waived, and ad spend on the Dominate plan is extra too. Prices and sales can change, but a change here does not alter an agreement you have already made with us.</p>
<p>We do not take payments on this website. Before you pay for anything, we will give you the price, what is included, how long it runs, how to cancel and any refund terms in writing, so you can read them first.</p>`],
 ["Results",`<p>Google, Yelp, ChatGPT and similar services decide what they show, and they change often. We cannot control them, so we do not promise a certain ranking, number of calls or amount of sales.</p>
<p>The Dominate plan has a results guarantee, shown with that plan. It is a promise about your bill, not about what Google will do: if you are not in the top 3 on Google Maps in 90 days, the next month is free. Your written agreement will say which searches and area count, how we measure them and when the 90 days start.</p>`],
 ["The free check and calculators",`<p>The free check opens a search on Google, Yelp or ChatGPT. Those companies choose the results, and what you see can differ from what your customers see.</p>
<p>Calculators and charts on this site give estimates from the numbers shown or typed in. Use them as a rough guide, not a forecast.</p>`],
 ["Example screens",`<p>The businesses, people, ratings, reviews and messages on our example screens are made up. They show how our work looks. They are not real clients or real results.</p>`],
 ["Using the site fairly",`<p>Please do not:</p>
<ul>
<li>make fake bookings, or book in someone else's name without their OK</li>
<li>add guests who have not agreed to get the emails</li>
<li>try to break into the site, overload it or get around its limits</li>
<li>use the site for anything illegal</li>
</ul>`],
 ["Who owns what",`<p>The MarcoSEO name, logo, words and designs on this site belong to us or to people who let us use them. You are welcome to share links to our pages. Please ask before copying our work for your own business.</p>
<p>Google, Yelp, ChatGPT and other names belong to their owners. They do not sponsor or endorse us.</p>`],
 ["Links to other websites",`<p>Some links go to websites we do not run. We are not responsible for what they say or do, and their own terms apply.</p>`],
 ["Our responsibility to you",`<p>We work to keep this site correct and running, but we offer the site, the free check and the free call as they are, without promises that they will always be available or free of mistakes.</p>
<p>As far as the law allows, we are not responsible for losses that come from using them, such as lost sales or lost data. Nothing here takes away rights you have by law, or limits responsibility that the law does not let us limit.</p>`],
 ["The law that applies",`<p>California law applies to these terms. If we ever disagree, please email us first so we can try to fix it. If we cannot, the courts in California will decide.</p>`],
 ["Changes to these terms",`<p>If we change these terms, we will post the new version here with a new date. The version posted when you book is the one that applies to that booking.</p>`],
 ["Contact",`<p>Questions? Email ${MAIL} or call <a href="tel:+19254131735">925-413-1735</a>. Our <a href="privacy.html">privacy policy</a> explains how we handle your details.</p>`]];
const terms=head("Terms and conditions | MarcoSEO","The rules for using the MarcoSEO website, the free check and the free consultation, in plain words.","Terms and conditions | MarcoSEO")+nav("terms")+`
<main id="main" class="policy">
  <h1>Terms and conditions</h1>
  <p class="lead">These are the rules for using marcoseo.com, run by MarcoSEO. In short: the site and the first call are free, paid work needs a written agreement, and nobody can promise what Google will do.</p>
${TERMS.map(([t,b])=>`  <h2>${t}</h2>\n${b}`).join("\n")}
  <p class="policy__date">Effective December 28, 2026</p>
</main>
`+foot("terms");

const tidy=s=>s.replace(/(\d\.\d)00\b/g,"$1");
fs.writeFileSync(out+"index.html",tidy(index));fs.writeFileSync(out+"answers.html",ans);fs.writeFileSync(out+"pricing.html",pri);fs.writeFileSync(out+"book.html",book);fs.writeFileSync(out+"auto-detailing-seo.html",detail);fs.writeFileSync(out+"privacy.html",priv);fs.writeFileSync(out+"terms.html",terms);fs.writeFileSync(out+"hvac-seo.html",hvac);fs.writeFileSync(out+"roofing-seo.html",roofing);fs.writeFileSync(out+"ppf-marketing.html",film.ppf);fs.writeFileSync(out+"ceramic-coating-marketing.html",film.coating);
for(const g of guides)fs.writeFileSync(out+g.file+".html",g.html);
for(const i of indPages)fs.writeFileSync(out+i.file+".html",i.html);
for(const s of svcPages)fs.writeFileSync(out+s.file+".html",s.html);
for(const l of locPages)fs.writeFileSync(out+l.file+".html",l.html);
for(const[f,h]of[["index",""],["answers","answers.html"],["book","book.html"],["auto-detailing-seo","auto-detailing-seo.html"],["privacy","privacy.html"],["terms","terms.html"],["hvac-seo","hvac-seo.html"],["roofing-seo","roofing-seo.html"],["ppf-marketing","ppf-marketing.html"],["ceramic-coating-marketing","ceramic-coating-marketing.html"],...guides.map(g=>[g.file,g.file+".html"]),...indPages.map(i=>[i.file,i.file+".html"]),...svcPages.map(s=>[s.file,s.file+".html"]),...locPages.map(l=>[l.file,l.file+".html"])]){const p=out+f+".html";fs.writeFileSync(p,fs.readFileSync(p,"utf8").replaceAll("__HERE__",h))}
// The style and script files are joined from the parts in this folder
const read=f=>fs.readFileSync(path.join(__dirname,f),"utf8").replace(/\r\n/g,"\n");
fs.writeFileSync(out+"style.css",read("1-base.css")+read("2-screens.css")+read("3-motion-and-phones.css")+read("4-auto-detailing-seo.css")+read("5-hvac-seo.css")+read("6-ppf-and-coating.css")+read("7-guides.css")+read("8-booking.css")+read("9-coating-hood.css")+read("10-roofing-seo.css")+INDUSTRIES.map(f=>read("industries/"+f+".css")).join("")+SERVICES.map(f=>read("services/"+f+".css")).join("")+read("locations/locations-base.css")+read("locations/locations.css"));
const m=read("menu-and-forms.js"),from=m.indexOf("// Example screens on the Services"),to=m.indexOf("// Booking form:");
if(from<0||to<0)throw Error("menu-and-forms.js has lost its markers");
fs.writeFileSync(out+"main.js",m.slice(0,from)+read("motion.js")+m.slice(to));
// Each new version of these two files gets its own address, so a browser never runs a new page with an old saved copy
for(const f of["style.css","main.js"]){const v=require("crypto").createHash("sha256").update(fs.readFileSync(out+f)).digest("hex").slice(0,8);
for(const p of["index","answers","book","auto-detailing-seo","privacy","terms","hvac-seo","roofing-seo","ppf-marketing","ceramic-coating-marketing",...guides.map(g=>g.file),...INDUSTRIES,...SERVICES,...LOCATIONS]){const h=out+p+".html";fs.writeFileSync(h,fs.readFileSync(h,"utf8").replace(`"${f}"`,`"${f}?v=${v}"`))}}
console.log("Website rebuilt");
