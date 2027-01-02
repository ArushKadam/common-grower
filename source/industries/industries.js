// The words and layout of industries.html. build.js passes in the shared parts of the site.
// Main searches: "local seo industries", "service business seo directory", "trade seo playbooks", "small business seo by industry".

const TABS=[
 {id:"all",label:"All",desc:"All 6 industry sectors and 28 dedicated trade playbooks"},
 {id:"trades",label:"Home & Trades",desc:"Home & Trade Services"},
 {id:"health",label:"Healthcare & Wellness",desc:"Healthcare, Wellness & Beauty"},
 {id:"auto",label:"Auto & Towing",desc:"Automotive, Towing, Logistics & Industrial"},
 {id:"b2b",label:"Legal, CPA & B2B",desc:"Professional, Legal, Financial & Real Estate"},
 {id:"community",label:"Food, Fitness & Education",desc:"Food, Hospitality, Retail & Education, Pets & Community"}
];

// 28 dedicated MarcoSEO trade & hub pages (5 existing + 23 new), organized across all 6 sectors.
const PAGES=[
 // Home & Trades (11)
 {file:"home-service-seo.html",name:"Home service SEO hub",tab:"trades",sector:"Home & Trade Services",badge:"Hub",desc:"Multi-trade playbook for contractors, repair trucks and service-area crews who want direct calls instead of shared lead directories."},
 {file:"hvac-seo.html",name:"HVAC SEO",tab:"trades",sector:"Home & Trade Services",badge:"Live",desc:"Seasonal AC and furnace search planning, tune-up pages, maintenance plan math and missed-call text-back for heating and cooling crews."},
 {file:"roofing-seo.html",name:"Roofing SEO",tab:"trades",sector:"Home & Trade Services",badge:"Live",desc:"Leak repair, storm inspection and roof replacement pages with license proof, job-profit math and instant text follow-up."},
 {file:"plumber-seo.html",name:"Plumber SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Emergency drain, water heater and repipe search pages built for C-36 and state-licensed plumbing trucks."},
 {file:"electrician-seo.html",name:"Electrician SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Panel upgrades, EV charger installs, generators and troubleshooting pages that turn electrical searches into dispatched jobs."},
 {file:"solar-seo.html",name:"Solar and battery SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Direct homeowner search pages for solar, battery backup and EV bundles without buying shared aggregator leads."},
 {file:"cleaning-seo.html",name:"Cleaning and janitorial SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Recurring house cleaning, commercial janitorial, carpet and window routes with honest quote math and fast replies."},
 {file:"restoration-seo.html",name:"Water damage and restoration SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"24/7 emergency dispatch visibility for water, fire and mold mitigation crews when homeowners need help right away."},
 {file:"landscaping-seo.html",name:"Landscaping and lawn care SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Recurring maintenance routes, irrigation repair and design-build hardscape pages split by buyer intent."},
 {file:"pest-control-seo.html",name:"Pest control SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Termite, rodent and quarterly route pages with seasonal timing and fast phone follow-up."},
 {file:"remodeling-seo.html",name:"Kitchen, bath and remodeling SEO",tab:"trades",sector:"Home & Trade Services",badge:"New",desc:"Project galleries, realistic budget ranges and scope pages for kitchen, bath, ADU and general remodelers."},

 // Healthcare & Wellness (4)
 {file:"dental-seo.html",name:"Dental SEO",tab:"health",sector:"Healthcare, Wellness & Beauty",badge:"New",desc:"General family care, implants, orthodontics and emergency toothache pages built for booked chairs."},
 {file:"med-spa-seo.html",name:"Med spa and beauty SEO",tab:"health",sector:"Healthcare, Wellness & Beauty",badge:"New",desc:"Consultation pages for aesthetics, injectables, skin treatments and salons with clear booking paths."},
 {file:"chiropractor-pt-seo.html",name:"Chiropractor and physical therapy SEO",tab:"health",sector:"Healthcare, Wellness & Beauty",badge:"New",desc:"Condition and care-plan pages for chiropractors, physical therapists and sports rehab clinics."},
 {file:"senior-care-seo.html",name:"Senior care SEO",tab:"health",sector:"Healthcare, Wellness & Beauty",badge:"New",desc:"Family-trust pages for non-medical home care, assisted living and memory care communities."},

 // Auto & Towing (5)
 {file:"auto-detailing-seo.html",name:"Auto detailing SEO",tab:"auto",sector:"Automotive, Towing, Logistics & Industrial",badge:"Live",desc:"Full detail, paint correction and protection search pages for shop and mobile detailers."},
 {file:"ppf-marketing.html",name:"PPF marketing",tab:"auto",sector:"Automotive, Towing, Logistics & Industrial",badge:"Live",desc:"Package coverage clarity, edge photos and film warranty explanations for paint protection film installers."},
 {file:"ceramic-coating-marketing.html",name:"Ceramic coating marketing",tab:"auto",sector:"Automotive, Towing, Logistics & Industrial",badge:"Live",desc:"Honest prep explanations, real maintenance advice and yearly check reminders for coating shops."},
 {file:"auto-repair-seo.html",name:"Auto repair SEO",tab:"auto",sector:"Automotive, Towing, Logistics & Industrial",badge:"New",desc:"Service bay, brake, diagnostic and make-specialist pages that bring local drivers straight to your shop."},
 {file:"towing-seo.html",name:"Towing and roadside SEO",tab:"auto",sector:"Automotive, Towing, Logistics & Industrial",badge:"New",desc:"Stranded-driver Google Maps visibility and instant call capture for light-duty and heavy-duty tow fleets."},

 // Legal, CPA & B2B (4)
 {file:"law-firm-seo.html",name:"Law firm SEO",tab:"b2b",sector:"Professional, Legal, Financial & Real Estate",badge:"New",desc:"Practice-area pages for family, estate, business and injury attorneys who want qualified case consultations."},
 {file:"accountant-cpa-seo.html",name:"CPA and accountant SEO",tab:"b2b",sector:"Professional, Legal, Financial & Real Estate",badge:"New",desc:"Year-round advisory, tax prep, bookkeeping and fractional CFO pages beyond the April rush."},
 {file:"real-estate-seo.html",name:"Real estate and property SEO",tab:"b2b",sector:"Professional, Legal, Financial & Real Estate",badge:"New",desc:"Neighborhood seller, brokerage and property-management pages that earn direct inquiries without portal fees."},
 {file:"it-msp-seo.html",name:"IT services and MSP SEO",tab:"b2b",sector:"Professional, Legal, Financial & Real Estate",badge:"New",desc:"Managed IT, cybersecurity and commercial support pages built for recurring B2B contracts."},

 // Food, Fitness & Education (4)
 {file:"restaurant-seo.html",name:"Restaurant, cafe, brewery and bakery SEO",tab:"community",sector:"Food, Hospitality, Retail, Events & Outdoor",badge:"New",desc:"Direct Google Maps ordering math, HTML menu checklists and catering follow-up to cut 25% to 30% app fees."},
 {file:"fitness-studio-seo.html",name:"Fitness, martial arts, dance and yoga SEO",tab:"community",sector:"Education, Pets & Community Services",badge:"New",desc:"Intro-trial to monthly membership retention math and class schedule pages for studios and gyms."},
 {file:"daycare-preschool-seo.html",name:"Daycare, preschool and Montessori SEO",tab:"community",sector:"Education, Pets & Community Services",badge:"New",desc:"Tour-to-enrollment waitlist math and parent licensing trust checklists for childcare centers."},
 {file:"veterinary-seo.html",name:"Veterinary and pet care SEO",tab:"community",sector:"Education, Pets & Community Services",badge:"New",desc:"Emergency care, wellness exams, boarding and grooming pages that fill daily pet visits."}
];

// All 6 parent sectors from the Tri-Valley industry inventory
const SECTORS=[
 {name:"Home & Trade Services",tab:"trades",summary:"Dispatch trades, repairs, exterior builds, cleaning and seasonal property work.",links:[["Home service hub","home-service-seo.html"],["HVAC","hvac-seo.html"],["Roofing","roofing-seo.html"],["Plumber","plumber-seo.html"],["Electrician","electrician-seo.html"],["Solar","solar-seo.html"],["Cleaning","cleaning-seo.html"],["Restoration","restoration-seo.html"],["Landscaping","landscaping-seo.html"],["Pest control","pest-control-seo.html"],["Remodeling","remodeling-seo.html"]]},
 {name:"Healthcare, Wellness & Beauty",tab:"health",summary:"Dental offices, med spas, chiropractors, physical therapy, and senior care.",links:[["Dental","dental-seo.html"],["Med spa & beauty","med-spa-seo.html"],["Chiropractor & PT","chiropractor-pt-seo.html"],["Senior care","senior-care-seo.html"]]},
 {name:"Automotive, Towing, Logistics & Industrial",tab:"auto",summary:"Repair bays, detailing, PPF, ceramic coating, roadside towing and commercial fleets.",links:[["Auto detailing","auto-detailing-seo.html"],["PPF marketing","ppf-marketing.html"],["Ceramic coating","ceramic-coating-marketing.html"],["Auto repair","auto-repair-seo.html"],["Towing","towing-seo.html"]]},
 {name:"Professional, Legal, Financial & Real Estate",tab:"b2b",summary:"Attorneys, CPAs, real estate, property management and managed IT providers.",links:[["Law firms","law-firm-seo.html"],["CPA & accounting","accountant-cpa-seo.html"],["Real estate","real-estate-seo.html"],["IT & MSP","it-msp-seo.html"]]},
 {name:"Food, Hospitality, Retail, Events & Outdoor",tab:"community",summary:"Independent restaurants, cafes, bakeries, breweries, caterers, venues and local retail.",links:[["Restaurants, cafes & bakeries","restaurant-seo.html"]]},
 {name:"Education, Pets & Community Services",tab:"community",summary:"Daycares, preschools, Montessori programs, martial arts, dance, veterinary and pet care.",links:[["Daycare & preschool","daycare-preschool-seo.html"],["Fitness & martial arts","fitness-studio-seo.html"],["Veterinary & pet care","veterinary-seo.html"]]}
];

// Specialized niches mapped cleanly to the closest trade playbook or consultation booking
const NICHES=[
 ["Locksmith","24/7 emergency dispatch, service-area Google Maps rules and fast text-back.","home-service-seo.html","See Home service SEO"],
 ["Garage door repair and install","Urgent spring repairs vs new door quotes on separate pages.","home-service-seo.html","See Home service SEO"],
 ["Tree service and arborists","Storm cleanup, stump grinding, permit rules and neighborhood proof.","landscaping-seo.html","See Landscaping SEO"],
 ["Pool service and builders","Weekly route density, equipment repair and seasonal openings.","landscaping-seo.html","See Landscaping SEO"],
 ["Flooring contractors","Hardwood, tile and LVP comparison pages with estimate intake.","remodeling-seo.html","See Remodeling SEO"],
 ["Moving companies","Local and long-distance quote pages, licensing and review systems.","home-service-seo.html","See Home service SEO"],
 ["Handyman services","Minimum visit pricing, multi-task service lists and text follow-up.","home-service-seo.html","See Home service SEO"],
 ["Fence and deck builders","Material comparisons, setback permit notes and real project photos.","remodeling-seo.html","See Remodeling SEO"],
 ["Concrete and paving","Driveways, flatwork, stamped patios and commercial site-work quotes.","remodeling-seo.html","See Remodeling SEO"],
 ["Appliance repair","Brand and symptom pages plus same-day dispatch text replies.","hvac-seo.html","See HVAC SEO"],
 ["Junk removal and hauling","Load-size pricing ranges, cleanouts and photo quotes by text.","cleaning-seo.html","See Cleaning SEO"],
 ["Security and alarm installers","Residential and commercial camera, access control and low-voltage installs.","electrician-seo.html","See Electrician SEO"],
 ["Home inspection","Pre-listing, buyer and sewer scope pages plus local agent referrals.","real-estate-seo.html","See Real estate SEO"],
 ["Optometry and eye care","Family exams, optical shop pages and appointment booking visibility.","dental-seo.html","See Dental SEO"],
 ["Mental health and therapy","Calm intake pages, specialty focus and insurance clarity.","chiropractor-pt-seo.html","See Chiro and PT SEO"],
 ["Home health and hospice","Family trust pages, care coordination and clear 24/7 phone intake.","senior-care-seo.html","See Senior care SEO"],
 ["Wedding and event venues","Private-event capacity, catering menus and tour request follow-up.","restaurant-seo.html","See Restaurant SEO"],
 ["Photography and video","Portfolio structure, session types and local inquiry booking.","book.html?industry=photography","Book consultation"],
 ["Funeral homes and cemeteries","Compassionate pre-need planning pages and accurate Map Pack hours.","book.html?industry=funeral-home","Book consultation"],
 ["Self storage facilities","Unit-size availability, RV/boat lots and neighborhood Map Pack rank.","book.html?industry=self-storage","Book consultation"],
 ["Trucking and logistics","Fleet lane capabilities, drayage, warehousing and B2B shipper leads.","towing-seo.html","See Towing and Fleet SEO"],
 ["Manufacturing and industrial","Machine shops, fabricators and spec-driven B2B RFQ inquiries.","it-msp-seo.html","See B2B and MSP SEO"],
 ["Staffing and recruiting","Employer contract inquiries and local candidate search visibility.","it-msp-seo.html","See B2B and MSP SEO"],
 ["Nonprofits and churches","Community event visibility, service times and local supporter reach.","book.html?industry=nonprofit","Book consultation"],
 ["Architecture and interior design","Portfolio storytelling, project minimums and discovery-call booking.","remodeling-seo.html","See Remodeling SEO"]
];

const PAGE_JS=()=>{
 const tabs=[...document.querySelectorAll(".id-tab")];
 const cards=[...document.querySelectorAll(".id-card")];
 const niches=[...document.querySelectorAll(".id-niche")];
 const count=document.getElementById("id-count");
 const empty=document.getElementById("id-empty");
 const q=document.getElementById("id-q");
 if(!tabs.length||!cards.length)return;

 let active="all";
 const apply=()=>{
  const term=(q?q.value:"").trim().toLowerCase();
  let shownCards=0,shownNiches=0;
  for(const c of cards){
   const okTab=active==="all"||c.dataset.tab===active;
   const okText=!term||c.dataset.search.includes(term);
   const show=okTab&&okText;
   c.hidden=!show;
   if(show)shownCards++;
  }
  for(const n of niches){
   const okText=!term||n.dataset.search.includes(term);
   n.hidden=!okText;
   if(okText)shownNiches++;
  }
  if(empty)empty.hidden=shownCards>0;
  if(count){
   const label=tabs.find(t=>t.dataset.tab===active).dataset.label;
   count.textContent="Showing "+shownCards+" dedicated "+ (shownCards===1?"playbook":"playbooks")+" in "+label+(term?" matching \""+q.value.trim()+"\" ("+shownNiches+" mapped niches)":"");
  }
 };

 const select=(tab)=>{
  active=tab.dataset.tab;
  tabs.forEach(t=>{
   const on=t===tab;
   t.setAttribute("aria-selected",String(on));
   t.tabIndex=on?0:-1;
  });
  apply();
 };

 tabs.forEach((t,i)=>{
  t.addEventListener("click",()=>select(t));
  t.addEventListener("keydown",e=>{
   if(!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;
   e.preventDefault();
   const next=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
   tabs[next].focus();
   select(tabs[next]);
  });
 });
 if(q)q.addEventListener("input",apply);
 apply();
};

module.exports=({head,nav,foot,end,CTA,I,plans,SALE,usd,END_FONTS})=>{
 const plan=id=>plans.find(p=>p.id==id),s=plan("starter"),now=p=>usd(p.price-SALE);
 const low=now(s),high=now(plan("dominate"));

 const url="https://marcoseo.com/industries.html";
 const ld=JSON.stringify({
  "@context":"https://schema.org",
  "@type":"CollectionPage",
  name:"Local SEO by Industry | MarcoSEO",
  description:"Directory of 28 dedicated MarcoSEO local search and lead follow-up playbooks across 6 service sectors, plus 25 specialized niche mappings.",
  url,
  isPartOf:{"@type":"WebSite",name:"MarcoSEO",url:"https://marcoseo.com/"},
  mainEntity:{
   "@type":"ItemList",
   numberOfItems:PAGES.length,
   itemListElement:PAGES.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.name,url:"https://marcoseo.com/"+p.file}))
  }
 });

 const tabCounts=Object.fromEntries(TABS.map(t=>[t.id,t.id==="all"?PAGES.length:PAGES.filter(p=>p.tab===t.id).length]));

 const ANSWERS=[
  ["Do you only work with the 28 industries listed as full pages?",`No. Every local service business runs on the same foundation: clear service pages, accurate Google and Yelp profiles, honest reviews and fast lead follow-up. The 25 mapped niches below show how we adapt that structure for specialized trades.`],
  ["How many live clients do you have in these industries?",`Where a trade page says you would be our first client in that trade, that is true today. Every example screen on our trade pages is labeled as made up. On the consultation call, we look at your live Google Maps listing and website first.`],
  ["What do your plans cost across different industries?",`Every trade uses the same published plans: $${low} to $${high} a month, plus setup. You can review every feature on our <a href="index.html#pricing">home page pricing table</a>.`],
  ["What if my niche has strict licensing or ad rules?",`Contractors, medical clinics, attorneys, CPAs and childcare centers each face specific state licensing or federal review rules. We check your licensing and primary sources before publishing a page.`]];

 return head("Local SEO by Industry Directory | MarcoSEO","Browse all 6 service sectors, 28 dedicated MarcoSEO local SEO playbooks and 25 specialized niche guides. Filter by sector or search your trade.","Local SEO by Industry | MarcoSEO",
  `<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("industries")+`
<main id="main" class="industries">
  <section class="id-hero">
    <div class="wrap id-hero__in">
      <div class="id-hero__copy">
        <h1>Local SEO playbooks by industry.</h1>
        <p>Find the exact search strategy, free checklist and missed-call follow-up guide built for your trade across all 6 local service sectors.</p>
        <div class="id-hero__acts">
          <a class="btn btn--primary btn--big" href="book.html">${CTA}</a>
          <a class="btn btn--quiet btn--big" href="index.html#free-check">Run free search check</a>
        </div>
      </div>
      <div class="id-stats" aria-label="Directory summary">
        <div class="id-stat"><b>6</b><span>Industry sectors covered end to end</span></div>
        <div class="id-stat"><b>${PAGES.length}</b><span>Dedicated trade and hub playbooks</span></div>
        <div class="id-stat"><b>${NICHES.length}</b><span>Specialized niches mapped directly</span></div>
        <div class="id-stat"><b>$${low}</b><span>Starting monthly plan (${SALE?"Christmas Sale":"regular"})</span></div>
      </div>
    </div>
  </section>

  <section class="id-dir ruled" id="directory" aria-labelledby="id-dir-h">
    <div class="wrap">
      <h2 id="id-dir-h" class="rise"><span>Filter dedicated trade playbooks</span></h2>
      <p class="lead">Pick a sector tab or type your business type to jump straight to your trade guide.</p>
      <div class="id-controls">
        <div class="id-tabs" role="tablist" aria-label="Industry sectors">
          ${TABS.map((t,i)=>`<button type="button" class="id-tab" role="tab" id="tab-${t.id}" data-tab="${t.id}" data-label="${t.label}" aria-selected="${i===0?"true":"false"}" tabindex="${i===0?0:-1}">${t.label} <small>${tabCounts[t.id]}</small></button>`).join("\n          ")}
        </div>
        <div class="id-search">
          <label for="id-q" class="vh">Search industries and niches</label>
          ${I("search")}
          <input id="id-q" type="search" placeholder="Search trade or niche, e.g. plumber">
        </div>
      </div>
      <p class="id-count" id="id-count" aria-live="polite">Showing ${PAGES.length} dedicated playbooks in All</p>
      <div class="id-grid" id="id-grid">
        ${PAGES.map(p=>`<article class="id-card" data-tab="${p.tab}" data-search="${(p.name+" "+p.sector+" "+p.desc).toLowerCase()}">
          <div class="id-card__top">
            <span class="id-badge${p.badge==="Live"?" id-badge--live":""}">${p.sector}</span>
          </div>
          <h3><a href="${p.file}">${p.name}</a></h3>
          <p>${p.desc}</p>
          <div class="id-card__foot">
            <a class="id-card__link" href="${p.file}">Read playbook</a>
          </div>
        </article>`).join("\n        ")}
      </div>
      <div class="id-empty" id="id-empty" hidden>
        <p><b>No dedicated playbook matched that search.</b></p>
        <p>Check the 25 specialized niches mapped below, or <a href="book.html">book a free consultation</a> and we will review your exact trade live.</p>
      </div>
    </div>
  </section>

  <section class="id-map ruled" aria-labelledby="id-map-h">
    <div class="wrap">
      <h2 id="id-map-h" class="rise"><span>All 6 service sectors at a glance</span></h2>
      <p class="lead">Every sector below links directly to its live MarcoSEO trade pages.</p>
      <div class="id-sectors">
        ${SECTORS.map(sec=>`<article class="id-sec">
          <span>${sec.links.length} ${sec.links.length===1?"playbook":"playbooks"}</span>
          <h3>${sec.name}</h3>
          <p>${sec.summary}</p>
          <ul>${sec.links.map(([label,href])=>`<li><a href="${href}">${label}</a></li>`).join("")}</ul>
        </article>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="id-spec ruled" id="niches" aria-labelledby="id-spec-h">
    <div class="wrap">
      <h2 id="id-spec-h" class="rise"><span>25 specialized niches mapped to the closest playbook</span></h2>
      <p class="lead">Do not see a dedicated page for your exact sub-trade? Each niche below maps straight to the closest operating structure or a direct consultation.</p>
      <div class="id-niches">
        ${NICHES.map(([name,why,href,cta])=>`<div class="id-niche" data-search="${(name+" "+why).toLowerCase()}">
          <div><b>${name}</b><small>${why}</small></div>
          <a href="${href}">${cta}</a>
        </div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="id-ask ruled" aria-labelledby="id-ask-h">
    <div class="wrap">
      <h2 id="id-ask-h" class="rise"><span>Straight answers about industry playbooks</span></h2>
      <dl>${ANSWERS.map(([q,a])=>`<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl>
    </div>
  </section>
`+end()+foot("industries").replace("</body>",`<script>(${PAGE_JS.toString()})()</script>\n</body>`)};
