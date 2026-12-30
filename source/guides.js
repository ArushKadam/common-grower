// The words and layout of the guides: pages that answer one question. build.js passes in the shared parts of the site.
// To add a guide, add an entry to the list. build.js makes the page. Add it to sitemap.xml and llms.txt by hand.
// Sources for each guide are kept in keywords/owner-questions/sources.md in the main folder.
const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const G=(id,words)=>out("https://support.google.com/business/answer/"+id+"?hl=en",words);
const AH=words=>out("https://ahrefs.com/blog/seo-pricing/",words),SE=words=>out("https://seranking.com/blog/seo-pricing/",words),GO=words=>out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo",words);
// Prices always come from the plans in build.js, so a guide changes when they do. keep: the made-up profit per job in the cost example
const list=({plans,SALE:sale,usd})=>{const now=p=>usd(p.price-sale),all=plans.map(p=>p.price-sale),lowN=Math.min(...all),low=usd(lowN),high=usd(Math.max(...all)),keep=300;return [{
 // Main search: "why is my business not showing up on google". Also: "why is my business not on google maps"
 file:"not-on-google-maps",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",
 title:"Why Your Business Is Not Showing Up on Google Maps | MarcoSEO",
 desc:"Search your business name first. What you see tells you if the problem is verification, a suspension, a duplicate, your ranking or your website.",
 h1:"Why isn't my business showing up on Google Maps or Search?",
 answer:"Your business may not have a verified Google profile. The profile may also be new, suspended, marked as a duplicate, or listed too low to notice. To tell which, search your exact business name and city on Google Maps. If you do not appear, fix the listing. If you do appear, work on your ranking.",
 table:{h:"Start with one search",lead:"Sign out of Google, or use a private window, so you see what a customer sees. Search your exact business name and your city. Then search what you do, such as \"plumber in Fresno\".",
  heads:["What you see","What to check"],
  rows:[["Your name brings up nothing",'<a href="#verified">Is it verified?</a> Then <a href="#new">is it new?</a> Then <a href="#suspended">is it suspended?</a> Then <a href="#duplicate">is it hidden as a duplicate?</a>'],
   ["Your business is there twice, or someone else runs it",'<a href="#duplicate">Sort out the duplicate or the owner</a>'],
   ["Your name works, but \"plumber in Fresno\" does not",'You are listed. <a href="#low">Work on your ranking</a>'],
   ["You are on Maps, but your website is not on Google",'<a href="#website">Check the website</a>. It is a separate problem']]},
 steps:[
  ["verified","Check that your profile is verified",`<p>Sign in to the Google Account you use for the business and search Google for "my business". If you see a button that says "Get verified", you are not finished. Google says ${G("145585","only verified businesses")} can show their details on Maps and Search.</p>
<p>If no profile comes up, ${G("2911778","add or claim one")}. It is free.</p>
<p>Google ${G("7107242","chooses how you verify")}, and you cannot change the method. If it asks for a video, ${G("14271705","film it in one take, for at least 30 seconds")}. Show a street sign or landmark, your tools or sign, and something only the owner can open, such as the van. The review can take up to 5 business days.</p>`],
  ["new","Give a new profile up to 30 days",`<p>A new or newly verified profile can take ${G("2911778","up to 30 days")} to show up steadily. Changes to a profile you already have can take ${G("145585","up to 3 days")}.</p>
<p>Write down the date you verified or edited it. If you are still inside that time, wait. Do not make a second profile.</p>`],
  ["suspended","Look for a suspension notice",`<p>If Google suspends your profile, ${G("145585","other people cannot see it")}. The notice goes to the Google Account that manages the profile, so check that inbox. If an old employee or agency set it up, the notice may have gone to them.</p>
<p>Fix the cause before you appeal. Compare your name, address and type of business with ${G("3038177","Google's rules")}. Extra words in the name, such as a service or a town that is not part of it, break them.</p>
<p>Then gather papers that show the same name and address, such as a license or a utility bill. ${G("4569145","You can only send an appeal once")}, so attach everything first. If Google says no, you may be able to ask for one more review. Do not make a new profile while you wait.</p>`],
  ["duplicate","Find out if there are two of you",`<p>Google allows one profile for each business. If it decides yours is a duplicate, ${G("12756178","it will not show on Search or Maps")}. This can happen after a move, or when someone makes a new profile because they lost the old login.</p>
<p>If someone else owns the verified one, ask for access through Google. They have 3 days to answer. After that you may be able to claim it, but Google does not always offer that.</p>
<p>If both are yours, find out which one has your reviews before you touch either. You can ask Google to merge two profiles for the same business.</p>`],
  ["low","If your name works, work on your ranking",`<p>You are on Google. You are just below other businesses for that search. Google says local results rest mainly on ${G("7091","relevance, distance and prominence")}. In plain words: how well you match the search, how close you are to the person searching, and how well known you are.</p>
<ul>
<li><b>Match:</b> choose the main category that fits most of your work. You can ${G("3039617","add up to 9 more")}, but only for work you do.</li>
<li><b>Distance:</b> a customer across town can see a different list than you do. You cannot change where they are standing.</li>
<li><b>Well known:</b> ask every customer for an honest review, and reply to the ones you get.</li>
</ul>
<p>If customers do not come to your address, ${G("9157481","Google says to remove it")} and list the places you serve instead. You can list up to 20.</p>`],
  ["website","If only your website is missing, check it on its own",`<p>Your profile and your website are two separate things. One can show up without the other.</p>
<p>Search Google for <b>site:</b> followed by your web address, with no space, such as site:example.com. If pages come up, Google has your site, so the problem is more likely how it ranks. If nothing comes up, ${out("https://support.google.com/webmasters/answer/7474347?hl=en","Google may not have it yet")}. For a new page that can take from a day or two to a few weeks.</p>
<p>If the site is older than that, ask whoever built it one question: "Is the site set to noindex, or blocked in robots.txt?" Either one can keep a site off Google.</p>`]],
 stop:["When you do not need to pay anyone",`<p>You can do every check on this page yourself, for free. If your profile is new or waiting for review, let Google finish before you pay anyone.</p>
<p>Help makes sense when you are listed, your details are right, and you still do not show up for the work you do. That takes steady work on your profile, reviews and website. It is what we do, and <a href="index.html#pricing">our prices are on our home page</a>. Be careful with anyone who promises you a spot. ${G("7091","Nobody can pay Google")} for a better place in the local results.</p>`],
 faq:[
  ["Why can I see my business on Google when customers can't?","You may be signed in to the account that manages it. A suspended profile is hidden from other people, but you can still find it in your account. Search again in a private window to see what customers see."],
  ["Can I pay Google to show up higher on Maps?","No, not in the regular results. You can buy ads, which are marked as ads and stop when you stop paying."],
  ["Should I make a new profile if the old one won't show up?","No. A second profile for the same business can be treated as a duplicate and hidden. Find the old login, or ask Google for access to the profile."]]
},{
 // Main search: "how much does seo cost for a small business". Also: "seo services cost", "local seo cost", "seo cost per month"
 file:"seo-cost-small-business",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",by:"Surveys and prices checked on",
 title:"How Much Does SEO Cost for a Small Business? | MarcoSEO",
 desc:"What SEO companies say they charge, what our own plans cost and include, and how many extra jobs a monthly price has to bring in to pay for itself.",
 h1:"How much does SEO cost for a small business?",
 answer:`SEO companies most commonly charge $500 to $1,000 a month, according to two surveys of the people who sell it. In the US and Canada, many charge more. Our own plans at MarcoSEO cost $${low} to $${high} a month plus setup, and cover more than SEO. Before you compare prices, compare what each one includes.`,
 table:{h:"What two surveys found",lead:"Both asked companies what they charge, not owners what they paid.",
  heads:["What they asked","What they found"],
  rows:[["Most common monthly price",`$500 to $1,000 in ${AH("Ahrefs' survey")} of 439 sellers, and in ${SE("SE Ranking's survey")} of 260`],
   ["How many charge less than $1,000","64% in the SE Ranking survey, where most of the agencies had fewer than 10 people"],
   ["How many charge $2,000 or less","About 69% in the Ahrefs survey"],
   ["US and Canada only","79% charge more than $1,000 in the Ahrefs survey. 22% charge more than $2,000 in the SE Ranking survey"]]},
 steps:[
  ["limits","Be careful with the word \"average\"",`<p>You may see that an SEO agency costs ${AH("$3,209 a month on average")}. To get that number, Ahrefs assumed that everyone charges the top of their price range. So it runs high.</p>
<p>The surveys have limits too. Ahrefs last updated its page in August 2024. SE Ranking says its own sample may be too small to be sure of. Use them to see if a quote is in the normal range, not to decide if it is fair.</p>`],
  ["ours","What we charge, and what you get",`<p>${sale?"These are our Christmas Sale prices. ":""}Each plan includes everything in the one above it.</p>
<table class="gd-table"><thead><tr><th scope="col">Plan</th><th scope="col">What is in it</th></tr></thead><tbody>${plans.map((p,i)=>`<tr><th scope="row">${p.name}<br>$${now(p)} a month<small>${p.fee}</small></th><td>${p.key.filter(x=>!/^Everything in/.test(x)).map(x=>x.replace("Show up when people ask ChatGPT","AEO, the work that helps ChatGPT understand and mention you").replace("Top 3 on Maps in 90 days, guaranteed","If you are not in the top 3 on Google Maps in 90 days, the next month is free")).join(". ")}.</td></tr>`).join("")}</tbody></table>
<p>We are not the cheapest. Part of the price is not SEO at all: even Starter texts back the calls you miss. If all you want is a few pages improved, a smaller job from someone else may suit you better.</p>
<p>The free month is a promise about your bill. It is not a promise about what Google will do, because ${GO("nobody can guarantee first place")}. <a href="index.html#pricing">See the full list for each plan</a>.</p>`],
  ["why","Why one quote is $500 and another is $3,000",`<p>They are often not for the same work. These things move the price:</p>
<ul>
<li><b>How much gets made:</b> two articles a month is less work than twelve.</li>
<li><b>How many pages you need:</b> one trade in one town is a smaller job than six services in ten towns.</li>
<li><b>What shape your site is in:</b> a site that has to be fixed first takes longer.</li>
<li><b>What else is included:</b> ads, reviews, call answering and booking are not SEO, but they can be in the same bill.</li>
</ul>`],
  ["ask","Ask these five questions about any quote",`<ul>
<li>What will you do each month? Ask for a number of pages, articles or fixes.</li>
<li>What is extra? Ask about setup, ads and changes to the website.</li>
<li>Who owns the website, the articles and the Google profile if we stop?</li>
<li>How long am I signed up for, and how do I cancel?</li>
<li>How will you measure it, and ${GO("will you share every change you make")}?</li>
</ul>
<p>Ask us the same five. If a company will not answer in plain words, keep looking.</p>`],
  ["earn","Work out what it has to earn",`<p>Take the monthly price and divide it by what you keep from one job, after parts and labor. That is how many extra jobs a month it takes to break even.</p>
<p>For example, say you keep $${usd(keep)} from a job. A plan at $${low} a month needs ${Math.ceil(lowN/keep)} extra jobs a month. At $500 a month, you need ${Math.ceil(500/keep)}. Setup is on top of that.</p>
<p>SEO often takes months, so plan to pay for a while before those jobs come.</p>`]],
 stop:["When not to pay for SEO yet",`<p>Google says a small local business can ${GO("probably do much of the work")} itself. Start there if money is tight. Fill in your Google profile, ask every customer for an honest review, and give each main service its own page. Our guide to <a href="not-on-google-maps.html">showing up on Google Maps</a> covers the first checks.</p>
<p>Wait if you need calls this week, if you are already booked out, or if calls go unanswered now. More calls will not help until someone picks up.</p>`],
 faq:[
  ["Do I have to pay Google for SEO?",`No. ${GO("It costs nothing")} to appear in the regular results, and Google does not take money to rank a site there. You pay for the work, not the spot. Ads are separate.`],
  ["Can I pay once instead of every month?",`Sometimes. In ${SE("SE Ranking's survey")}, one-time projects most commonly cost $500 to $2,000. That can suit a clear job, such as fixing five pages. Writing new pages and asking for reviews is work that goes on.`],
  ["Does a higher price mean better results?","Not by itself, and neither survey shows that it does. Look at what gets done each month and whether calls go up."]]
}];};
module.exports=({head,nav,foot,end,ask,plans,SALE,usd,END_FONTS})=>list({plans,SALE,usd}).map(g=>{
 const url="https://marcoseo.com/"+g.file+".html",plain=t=>t.replace(/<[^>]+>/g,"");
 const org={"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"};
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"BlogPosting",headline:g.h1,description:g.desc,url,mainEntityOfPage:url,image:"https://marcoseo.com/assets/img/og.jpg",datePublished:g.published,dateModified:g.checked,author:org,publisher:org},
  {"@type":"FAQPage",mainEntity:g.faq.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});
 const t=g.table;
 return {file:g.file,html:head(g.title,g.desc,g.h1,`<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("guide")+`
<main id="main" class="guide">
  <article>
    <header class="gd-top">
      <h1>${g.h1}</h1>
      <p class="gd-answer" data-answer>${g.answer}</p>
      <p class="gd-by">By MarcoSEO. ${g.by||"Checked against Google's help pages on"} <time datetime="${g.checked}">${g.checkedWords}</time>.</p>
    </header>
    <section aria-labelledby="gd-start">
      <h2 id="gd-start">${t.h}</h2>
      <p>${t.lead}</p>
      <table class="gd-table">
        <thead><tr>${t.heads.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead>
        <tbody>${t.rows.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody>
      </table>
    </section>
${g.steps.map(([id,h,b])=>`    <section id="${id}" aria-labelledby="${id}-h">
      <h2 id="${id}-h">${h}</h2>
${b}
    </section>`).join("\n")}
    <section aria-labelledby="gd-stop">
      <h2 id="gd-stop">${g.stop[0]}</h2>
${g.stop[1]}
    </section>
    <section aria-labelledby="gd-faq">
      <h2 id="gd-faq">Questions people ask next</h2>
      <div class="asks">
${g.faq.map(x=>"        "+ask(x)).join("\n")}
      </div>
    </section>
  </article>
`+end()+foot("guide")}});
