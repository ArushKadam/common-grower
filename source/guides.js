// The words and layout of the guides: pages that answer one question. build.js passes in the shared parts of the site.
// To add a guide, add an entry to the list. build.js makes the page. Add it to sitemap.xml and llms.txt by hand.
// Diagrams and cover photos are in guide-art.js. A new guide needs a cover photo: guide-photos/README.md says how to add one.
// Sources for each guide are kept in keywords/owner-questions/sources.md in the main folder.
const out=(url,words)=>`<a href="${url}" target="_blank" rel="noopener">${words}<span class="vh"> (opens in a new tab)</span></a>`;
const CS=words=>out("https://help.openai.com/en/articles/9237897-chatgpt-search",words);
const CH=words=>out("https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt",words);
const CB=words=>out("https://openai.com/business/businesses-in-chatgpt/",words);
const GA=words=>out("https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=en",words);
const G=(id,words)=>out("https://support.google.com/business/answer/"+id+"?hl=en",words);
const S=words=>out("https://support.google.com/business/gethelp?symptom=review_missing",words),RP=words=>out("https://support.google.com/contributionpolicy/answer/7400114?hl=en",words),AH=words=>out("https://ahrefs.com/blog/seo-pricing/",words),SE=words=>out("https://seranking.com/blog/seo-pricing/",words),GO=words=>out("https://developers.google.com/search/docs/fundamentals/do-i-need-seo",words);
const GS=words=>out("https://developers.google.com/search/docs/fundamentals/seo-starter-guide",words);
const RC=words=>out("https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl",words);
const AR=words=>out("https://ahrefs.com/blog/how-long-does-it-take-to-rank/",words);
// Prices always come from the plans in build.js, so a guide changes when they do. keep: the made-up profit per job in the cost example
const list=({plans,SALE:sale,usd})=>{const now=p=>usd(p.price-sale),all=plans.map(p=>p.price-sale),lowN=Math.min(...all),low=usd(lowN),high=usd(Math.max(...all)),keep=300;return [{
 // Main search: "why is my business not showing up on google". Also: "why is my business not on google maps"
 file:"not-on-google-maps",spot:1,card:"Search your business name, see what comes up, and find out which problem you have.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",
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
<p>Google ${G("7107242","chooses how you verify")}, and you cannot change the method. If it asks for a video, ${G("14271705","film it in one take, for at least 30 seconds")}. Show a street sign or landmark, your tools or sign, and something only the owner can open, such as the van. The review can take up to 5 business days. Our guide has <a href="google-business-profile-video-verification.html">a shot list for the verification video</a>.</p>`],
  ["new","Give a new profile up to 30 days",`<p>A new or newly verified profile can take ${G("2911778","up to 30 days")} to show up steadily. Changes to a profile you already have can take ${G("145585","up to 3 days")}.</p>
<p>Write down the date you verified or edited it. If you are still inside that time, wait. Do not make a second profile.</p>`],
  ["suspended","Look for a suspension notice",`<p>If Google suspends your profile, ${G("145585","other people cannot see it")}. The notice goes to the Google Account that manages the profile, so check that inbox. If an old employee or agency set it up, the notice may have gone to them.</p>
<p>Fix the cause before you appeal. Compare your name, address and type of business with ${G("3038177","Google's rules")}. Extra words in the name, such as a service or a town that is not part of it, break them.</p>
<p>Then gather papers that show the same name and address, such as a license or a utility bill. ${G("4569145","You can only send an appeal once")}, so attach everything first. If Google says no, you may be able to ask for one more review. Do not make a new profile while you wait. Our guide covers <a href="google-business-profile-suspended.html">how to get a suspended profile back</a>, step by step.</p>`],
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
 file:"seo-cost-small-business",spot:7,card:"What SEO companies charge, what we charge, and how many jobs it has to bring in.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",by:"Surveys and prices checked on",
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
<p>Ask us the same five. If a company will not answer in plain words, keep looking. See <a href="how-to-choose-an-seo-company.html">how to choose an SEO company</a>.</p>`],
  ["earn","Work out what it has to earn",`<p>Take the monthly price and divide it by what you keep from one job, after parts and labor. That is how many extra jobs a month it takes to break even.</p>
<p>For example, say you keep $${usd(keep)} from a job. A plan at $${low} a month needs ${Math.ceil(lowN/keep)} extra jobs a month. At $500 a month, you need ${Math.ceil(500/keep)}. Setup is on top of that.</p>
<p>SEO often takes months, so plan to pay for a while before those jobs come.</p>`]],
 stop:["When not to pay for SEO yet",`<p>Google says a small local business can ${GO("probably do much of the work")} itself. Start there if money is tight. Fill in your Google profile, ask every customer for an honest review, and give each main service its own page. Our guide to <a href="not-on-google-maps.html">showing up on Google Maps</a> covers the first checks.</p>
<p>Wait if you need calls this week, if you are already booked out, or if calls go unanswered now. More calls will not help until someone picks up.</p>`],
 faq:[
  ["Do I have to pay Google for SEO?",`No. ${GO("It costs nothing")} to appear in the regular results, and Google does not take money to rank a site there. You pay for the work, not the spot. Ads are separate.`],
  ["Can I pay once instead of every month?",`Sometimes. In ${SE("SE Ranking's survey")}, one-time projects most commonly cost $500 to $2,000. That can suit a clear job, such as fixing five pages. Writing new pages and asking for reviews is work that goes on.`],
  ["Does a higher price mean better results?","Not by itself, and neither survey shows that it does. Look at what gets done each month and whether calls go up."]]
},{
 // Main search: "google business profile suspended"
 file:"google-business-profile-suspended",spot:3,card:"Find the reason, fix it, gather proof and send one appeal.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",
 title:"Google Business Profile Suspended? How to Get It Back | MarcoSEO",
 desc:"Find the reason in Google's appeals tool, fix it, gather proof and send one appeal. What to check first, what to write and what not to do while you wait.",
 h1:"My Google Business Profile was suspended. How do I get it back?",
 answer:"To get a suspended Google Business Profile back, find the reason in Google's appeals tool, fix what broke the rules, then send one appeal with proof that your business is real. Google says a decision can take up to 5 business days. Do not delete the profile or make a new one.",
 table:{h:"Look in the appeals tool first",lead:`Open Google's ${out("https://support.google.com/business/?p=manage_appeals","appeals tool")} and sign in with the Google Account that manages the profile. It shows ${G("4569145","the reason, the rule and whether you can appeal")}.`,
  heads:["What you find","What to do first"],
  rows:[["One profile is suspended, with a reason",'<a href="#cause">Fix the cause</a>, then <a href="#proof">gather proof</a> and <a href="#send">send the appeal</a>'],
   ["Your whole account is restricted",'<a href="#account">Appeal the account first</a>'],
   ["The profile is not there",'You may be signed in to the wrong account. Try the one that set the profile up. That may belong to an old employee or agency'],
   ["You appealed and Google said no",'<a href="#denied">Ask for one more review</a>']]},
 steps:[
  ["cause","Fix the cause before you appeal",`<p>Compare your profile with ${G("3038177","Google's rules")}. These are the ones to check first.</p>
<table class="gd-table"><thead><tr><th scope="col">What to check</th><th scope="col">What Google allows</th></tr></thead><tbody>
<tr><th scope="row">Your name</th><td>The real name on your sign, website and invoices. No added services, towns, slogans or phone numbers</td></tr>
<tr><th scope="row">Your address, if customers come to you</th><td>A real place with a permanent sign, staffed during your hours</td></tr>
<tr><th scope="row">Your address, if you go to them</th><td>Hide it, even if it is your home, and list the area you serve</td></tr>
<tr><th scope="row">A mailbox or virtual office</th><td>Not allowed. Google says a P.O. box address ${G("13762416","will be suspended")}</td></tr>
<tr><th scope="row">More than one profile</th><td>One for each business. Do not make one for each service</td></tr>
<tr><th scope="row">The kind of business</th><td>You must meet customers in person. Online-only businesses and companies that sell leads do not qualify</td></tr>
</tbody></table>
<p>If Google still lets you edit the profile, change only what is wrong. If it does not, say in your appeal what is wrong and what you will change it to.</p>`],
  ["proof","Gather proof that matches the profile",`<p>Proof is optional, but Google says it ${G("4569145","can help your appeal")}. It lists these:</p>
<ul>
<li>your business registration</li>
<li>your business license</li>
<li>a tax certificate</li>
<li>a utility bill for the business: power, phone, water or internet</li>
</ul>
<p>The name and address on each paper must match the profile. Check this before you send anything. If your license says "Rivera Plumbing" and your profile says "Rivera Plumbing Fresno", fix the profile, not the license.</p>`],
  ["send","Send one appeal, then wait",`<p>You can only ${G("4569145","send an appeal once")}, so attach every paper before you press Submit. Keep the note short and plain. Here is a made-up example:</p>
<blockquote class="gd-note"><p>We are a plumbing company in Fresno. We go to customers and do not serve them at our address. Our profile showed our home address and had "Fresno" added to the name. We have removed both. Our license and phone bill are attached, with the same name and address.</p></blockquote>
<p>Google says a decision can take ${G("13597551","up to 5 business days")}, and asks you not to send more than one appeal for the same problem. The answer comes by email. You can also check the appeals tool.</p>`],
  ["account","If your account is restricted, start there",`<p>When Google restricts an account, it ${G("13762416","suspends every profile in it")}. You have to ${G("4569145","appeal the account first")}, on the ${out("https://myaccount.google.com/restrictions","restrictions page of your Google Account")}. Once that is lifted, appeal the profile.</p>
<p>A problem with another Google product on the same account can also suspend your profile. Fix that first too.</p>`],
  ["denied","If Google says no, ask for one more review",`<p>After a denial, you may be able to ${out("https://support.google.com/business/contact/local_appeals","ask for an additional review")}. Use it to send proof you did not send before. Read the reason again first. If something still breaks a rule, fix that before you send it.</p>`],
  ["wait","What not to do while you wait",`<ul>
<li><b>Do not make a new profile.</b> Google ${G("4569145","tells you not to")}. Get the old one back instead.</li>
<li><b>Do not delete the old one.</b> Google ${G("13762416","may reject an appeal")} if anyone with access deletes the profile first. Tell your managers.</li>
<li><b>Do not send papers that do not match.</b> Get the right ones, even if it takes a few more days.</li>
</ul>
<p>Customers cannot see a suspended profile, so make sure they can still reach you. Check that your phone number is right on your website and Yelp, and call past customers who may need you.</p>`]],
 stop:["You do not need to pay for this",`<p>The appeal is free and you can send it yourself. You also have the papers Google wants, and we do not. Be careful with anyone who promises to get your profile back. Google makes that decision.</p>
<p>Once it is back, help can make sense if you want more calls from it. Every MarcoSEO plan includes work on your Google profile, and <a href="index.html#pricing">our prices are on our home page</a>. If your profile is missing but not suspended, see <a href="not-on-google-maps.html">why a business does not show up on Google Maps</a>.</p>`],
 faq:[
  ["Why was my profile suspended when I did nothing wrong?","The appeals tool should show the reason. It may not be something you did this week. Google also uses reports from other people, and a problem with your Google Account can suspend the profile too."],
  ["Will I lose my reviews?",`You might lose some. Google says reviews are ${G("10313341","sometimes removed after a profile comes back")}, and to contact its support team if that happens. Check them when the profile returns. Our guide covers <a href="google-reviews-not-showing.html">what to do about missing reviews</a>.`],
  ["Can I still show up on Google while I am suspended?","Your profile will not show, but your website is separate and can still come up in the regular results."]]
},{
 // Main search: "google business profile video verification"
 file:"google-business-profile-video-verification",spot:2,card:"What to film, with a shot list for businesses that go to customers, and what to do if Google says no.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",
 title:"Google Won't Verify My Business: Video Verification Help | MarcoSEO",
 desc:"What to film for Google's verification video, with a shot list for businesses that go to customers, and what to do when Google says no.",
 h1:"Why won't Google verify my business, and how does video verification work?",
 answer:"Google may not have enough proof of where your business is, that it is real and that you run it. For video verification, you film all three on your phone, in one take of at least 30 seconds. If Google says no, open Review issues, see what was missing and film again.",
 table:{h:"Start with what you see",lead:"Sign in to the Google Account that manages your profile, then open the profile.",
  heads:["What you see","What to do first"],
  rows:[["You are asked for a video",'<a href="#before">Get ready</a>, then <a href="#film">follow the shot list</a>'],
   ['A "Review issues" button','<a href="#rejected">Find out what was missing</a>'],
   ["You are waiting for a code",'<a href="#code">Check what can stop a code</a>'],
   ['"Get verified" has come back','<a href="#again">Verify again</a>'],
   ["You sent everything and heard nothing",'<a href="#wait">Check how long it has been</a>']]},
 steps:[
  ["before","Before you film",`<p>You have to ${G("14271705","record the video live from your profile, on a phone")}. You cannot send one you made earlier. Check these first:</p>
<ul>
<li><b>Your name:</b> the name on your sign, van or papers must match your profile.</li>
<li><b>Your address:</b> if customers do not come to you, take the address off your profile.</li>
<li><b>Your signal:</b> you cannot record offline, so check your connection where you will film.</li>
<li><b>Your route:</b> walk it once. The video has to be one take, with no cuts, and ${G("14271705","at least 30 seconds long")}.</li>
</ul>
<p>Keep other people's faces out of it. Do not show bank, tax or ID numbers.</p>`],
  ["film","What to film",`<p>Google wants ${G("14271705","three things")}, and they depend on how you work.</p>
<h3>If you go to customers</h3>
<table class="gd-table"><thead><tr><th scope="col">What Google wants to see</th><th scope="col">What to show</th></tr></thead><tbody>
<tr><th scope="row">1. Where you are</th><td>A street sign, a landmark or your building number. If you work from home, signs and landmarks near your home are fine</td></tr>
<tr><th scope="row">2. That the business is real</th><td>Your tools, equipment, business cards or a shirt with your name on it</td></tr>
<tr><th scope="row">3. That you run it</th><td>Open the van with your key, with your name showing on it, or do some of the work. You can also show a permit, invoice or utility bill with your business name</td></tr>
</tbody></table>
<h3>If customers come to you</h3>
<table class="gd-table"><thead><tr><th scope="col">What Google wants to see</th><th scope="col">What to show</th></tr></thead><tbody>
<tr><th scope="row">1. Where you are</th><td>The street sign, your building number and the businesses next door</td></tr>
<tr><th scope="row">2. That the business is real</th><td>Your permanent sign, with the same name as your profile</td></tr>
<tr><th scope="row">3. That you run it</th><td>Something only staff can do, such as opening the register, the kitchen or the storage room</td></tr>
</tbody></table>
<h3>An example</h3>
<p>Here is a made-up example for a plumber who works from home. Start at the street sign on the corner. Walk to the van and show the name on the side. Open it with your key and show the tools. Finish on an invoice with the business name, with the customer's details covered.</p>
<p>To begin, open your profile on your phone and tap Get verified, then Business video. Watch the video before you upload it. You can record it again if something is missing.</p>`],
  ["rejected","If Google says no to your video",`<p>Tap ${G("14271705","Review issues")} on your profile. Google gives the reasons there. Its own examples are a business name that cannot be seen on the storefront, no nearby area shown, and no proof that you run the business.</p>
<p>Then film a new video. Show everything from the first one again, plus what was missing. Do not send only the missing part.</p>`],
  ["code","If you are waiting for a code",`<p>Google ${G("7107242","chooses the ways you can verify")}. If you see more than one, you can try another.</p>
<ul>
<li><b>Phone:</b> a person has to answer. A phone menu ("press 1 for sales") cannot take the code.</li>
<li><b>Mail:</b> ${G("7107242","most codes arrive within 14 days")}, and a code stops working after 30 days. Do not change your name, address or category while you wait, and do not ask for a second code. Either one cancels the first.</li>
</ul>
<p>Do not give the code to anyone. Google says it will never ask you for it.</p>`],
  ["again","If Google asks you to verify again",`<p>When "Get verified" comes back, ${G("7107242","Google could not fully verify you")}. Go through the steps again, and try another method if you see one.</p>
<p>It can also happen after you change your business details. Make sure the new details are right, then verify again.</p>`],
  ["wait","If you have heard nothing",`<p>Google says a review takes ${G("7107242","up to 5 business days")}, and on rare occasions longer. Once you are verified, you get an email.</p>
<p>If that time has passed, open your profile and look for a new button or message. Try any other method it offers. If none works, ${out("https://support.google.com/business/gethelp?symptom=no_way_to_verify_is_offered","contact Google's support team")}. Google asks you to try the methods you have first.</p>`]],
 stop:["When you do not need help, and when it will not work",`<p>Adding and verifying a business is ${G("2911778","free")}, and you can do it yourself. The video has to be filmed where you work, so we cannot do that part for you.</p>
<p>An online-only business ${G("14271705","cannot be verified")}, however good the video is. You have to serve customers in person.</p>
<p>Once you are verified, help can make sense if you want more calls from your profile. <a href="index.html#pricing">Our plans and prices are on our home page</a>. If your profile says suspended, that is a different problem. See <a href="google-business-profile-suspended.html">how to get a suspended profile back</a>.</p>`],
 faq:[
  ["What if my van has no name on it?",`Show something else. Google also accepts ${G("14271705","a permit, invoice or utility bill")} that matches the name on your profile. You can also film your tools and yourself doing the work.`],
  ["Do I have to show my home address?",`Not on your profile. If customers do not come to you, Google says to leave the address off. In the video, you can film ${G("14271705","signs and landmarks near your home")}.`],
  ["Can I delete the video afterward?",`Yes. Google lets you ${G("14271705","delete it at any time")} in your profile's advanced settings. If you do not, Google says it will delete it later.`],
  ["How soon will I show up after I am verified?",`It can take ${G("2911778","up to 30 days")} to show up steadily. If you are still missing after that, see <a href="not-on-google-maps.html">why a business does not show up on Google Maps</a>.`]]
},{
 // Main search: "how to remove bad reviews from google my business". Also: "how to delete negative google reviews"
 file:"remove-google-review",spot:4,card:"Which reviews Google will take down, how to report one, and what to do about the ones that stay.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",by:"Checked against Google's help pages and US rules on",
 title:"Can I Remove a Bad or Fake Google Review? | MarcoSEO",
 desc:"Google removes reviews that break its rules, not reviews that are only negative. See which ones qualify, how to report and appeal, and how to answer the rest.",
 h1:"Can I remove a bad or fake Google review?",
 answer:"You cannot delete a Google review yourself, but you can report it. Google removes reviews that break its rules, such as fake ones, paid ones or ones from a competitor. It does not remove a review because it is negative or you disagree with it. For those, a calm public reply is your best move.",
 table:{h:"Will Google remove it?",lead:`Compare the review with ${RP("Google's review rules")}. Breaking a rule makes it eligible. Google still decides.`,
  heads:["The review","Can it be removed?"],
  rows:[["A real customer was unhappy",'No, if it is respectful. <a href="#reply">Reply to it</a>'],
   ["You disagree with what happened",'Not for that reason. Google stays out of disputes. <a href="#reply">Reply to it</a>'],
   ["The person was never a customer",'Yes. A review has to come from a real experience. <a href="#report">Report it</a>'],
   ["It is from a competitor, or someone who works or worked for you",'Yes. Google calls this a conflict of interest. <a href="#report">Report it</a>'],
   ["It has threats, hate, swearing used to attack you, or private information",'Yes. <a href="#report">Report it</a>'],
   ["It accuses you of a crime with no proof",'It can be. <a href="#report">Report it</a>'],
   ["Someone wants money to take it down",'<a href="#extortion">Do not pay. Report the scam</a>']]},
 steps:[
  ["report","How to report a review",`<ol>
<li>Open Google's ${out("https://support.google.com/business/workflow/9945796","Reviews Management Tool")} and sign in with the account that manages your profile.</li>
<li>Pick your business, then choose to report a new review.</li>
<li>Find the review and press Report.</li>
<li>Pick the reason that fits the rule it breaks. Do not pick one because it sounds worse.</li>
</ol>
<p>Google says this ${G("4596773","typically takes several days")}. Use the same tool to see if a decision is pending.</p>
<p>Before you report a review as fake, check your records for the name, the date and the job. A real customer may be using a different name.</p>`],
  ["appeal","If Google says no",`<p>You can ${G("4596773","appeal once")} for each review. Open the same tool, check the status of the review and choose the appeal. You can include up to 10 reviews in one appeal. Google sends the answer by email.</p>
<p>Name the rule the review breaks and give the facts that show it. For example: "We have no customer with this name and no job at this address. The same account reviewed three of our competitors that day." Only write what you can show.</p>`],
  ["extortion","If someone asks for money",`<p>In this scam, a business gets a sudden run of 1-star and 2-star reviews. Then someone asks for money to remove them. Google says ${G("16404809","do not pay and do not reply")}. Paying does not mean the reviews will go.</p>
<p>Save these first, then use the report form linked on that page:</p>
<ul>
<li>screenshots of every message, with the date, the time and who sent it</li>
<li>a link to each review</li>
<li>when the reviews started and when you were first asked for money</li>
</ul>`],
  ["reply","How to answer a review that stays",`<p>Your reply is public, and the reviewer ${G("3474050","is told about it")}. They can still change their review after they read it. Write for the next customer who reads it.</p>
<p>Keep it short. Say what you are sorry about, say what you will do, and give a way to reach you. Leave out their address, what they paid and anything else private. Here is a made-up example:</p>
<blockquote class="gd-note"><p>Hi Dana, I am sorry we arrived late on Tuesday and did not call first. That is not how we want to work. Please call me at the shop and I will make this right. Chris, owner</p></blockquote>
<p>If you do not think they were a customer, say so politely: "We cannot find a job under your name. Please call us so we can look into it."</p>`],
  ["avoid","What not to do",`<ul>
<li><b>Do not offer anything for a change.</b> Google bans ${RP("payment, discounts and free work")} in return for changing or removing a review.</li>
<li><b>Do not threaten the customer.</b> A US rule bans ${out("https://www.ecfr.gov/current/title-16/chapter-I/subchapter-D/part-465/section-465.7","groundless legal threats and intimidation")} to get a review taken down. If you think a review is against the law, talk to a lawyer first.</li>
<li><b>Do not post good reviews yourself</b> or ask staff or family to. Those break the same rules, and Google can hide your other reviews for a time. See <a href="google-reviews-not-showing.html">why Google reviews go missing</a>.</li>
<li><b>Do not ask only your happy customers.</b> Google bans that too. Ask everyone.</li>
</ul>`]],
 stop:["You do not need to pay for this",`<p>Reporting and appealing are free, and you can do both yourself. Be careful with anyone who promises to remove bad reviews for a fee. They cannot make Google take down a review that follows the rules.</p>
<p>What does help is honest reviews from the rest of your customers, so one bad one is not all people see. Growth, one of our plans, asks for them after each job. <a href="index.html#pricing">See what each plan costs</a>.</p>`],
 faq:[
  ["Can I turn off reviews on my Google profile?","We found no setting for it in Google's help pages on reviews. You can report reviews, appeal and reply."],
  ["What if the review has stars but no words?",`You can report any review. It still has to break a rule, and with no words that is harder to show. If you are sure it is not a customer, ${RP("Google's rule on real experience")} covers ratings too.`],
  ["Can the customer take it down?",`Yes. The person who wrote a review can ${out("https://support.google.com/maps/answer/6230175?hl=en","change it or delete it")}. Fix the problem first. You can then tell them it is fixed, but do not offer anything in return.`]]
},{
 // Main search: "google reviews not showing up"
 file:"google-reviews-not-showing",spot:5,card:"Find out if a review is late, removed or never posted, and which ones you can get back.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",
 title:"Google Reviews Not Showing Up or Missing? What to Do | MarcoSEO",
 desc:"A new review can take a few days. Others are removed for breaking a rule, or after a merge or suspension. Find your case and see which reviews can come back.",
 h1:"Why are my Google reviews missing or not showing up?",
 answer:"A new Google review may still be waiting for a check, which can take a few days. If a review was showing and is now gone, Google usually removed it for breaking a rule, and those do not come back. Reviews can also go missing after you merge profiles or get a suspended profile back.",
 table:{h:"Find your case",lead:"Start with what changed. One late review and twenty lost reviews are different problems.",
  heads:["What you see","What to do first"],
  rows:[["A customer left a review and you cannot see it",'<a href="#new">Wait a few days, then check with them</a>'],
   ["Reviews you had are gone",'<a href="#gone">Check if they broke a rule</a>'],
   ["Many went at once, or nobody can leave one",'<a href="#limits">Look for an email from Google</a>'],
   ["They went after you merged two profiles",'<a href="#merge">Give it a few days</a>'],
   ["They went after a suspension",'<a href="#merge">Contact Google</a>'],
   ["The review shows but your stars did not change",'<a href="#stars">Wait up to 2 weeks</a>']]},
 steps:[
  ["new","If a new review is not showing",`<p>Google checks reviews before they show, and this can ${G("10313341","take a few days")}. If it has been longer, ask the customer to look at three things:</p>
<ul>
<li><b>Did it post?</b> They need to be ${G("3474122","signed in to a Google Account")} to leave a review.</li>
<li><b>Is their app up to date?</b> Google says older phones and software can cause trouble. Updating Google Maps may fix it.</li>
<li><b>Is it on the right profile?</b> If you have two profiles for one business, it may be on the other one.</li>
</ul>
<p>Check your side too. If your profile is not verified, reviews ${G("13597551","might not show")}. Here is <a href="google-business-profile-video-verification.html">how verification works</a>.</p>`],
  ["gone","If reviews you had are gone",`<p>Google says missing reviews were ${G("10313341","usually removed for breaking a rule")}, such as spam. It does not put those back. These are the kinds to look for:</p>
<ul>
<li>reviews you gave a discount, a gift or money for</li>
<li>reviews from staff, family or anyone with a stake in the business</li>
<li>reviews from people who were never customers</li>
</ul>
<p>Google's spam check also ${G("4596773","removes real reviews by mistake")} at times. If you are sure a review was real and followed the rules, ${S("contact Google")}. Send the customer's name, the date and what they had done.</p>
<p>The customer may also have ${out("https://support.google.com/maps/answer/6230175?hl=en","deleted it")}. You can ask them.</p>`],
  ["limits","If many went at once, or nobody can post",`<p>Look for an email from Google. When it decides a business broke its rule on fake reviews, it can ${G("14114287","limit the profile")}. For a set time, you may get no new reviews, or the ones you have may be hidden. Google may also show customers a warning. The email comes to the owner, and you can appeal from that page.</p>
<p>It is not always about you. Google sometimes ${G("10313341","turns reviews off for a time")} to protect a business or a type of business. Schools for ages 6 to 18 cannot have reviews at all. If your category says you are a school and you are not, change the category.</p>`],
  ["merge","If it happened after a merge or a suspension",`<p><b>After a merge:</b> reviews from both profiles can take ${G("10313341","a few days")} to show. They are combined, but ${G("12756178","your replies may be lost")}.</p>
<p><b>After a suspension:</b> Google says reviews are sometimes removed when a profile comes back. If that happens, ${S("contact Google's support team")}. If you are still suspended, start with <a href="google-business-profile-suspended.html">how to get the profile back</a>.</p>`],
  ["stars","If your stars did not change",`<p>Your star score is the average of all your ratings on Google. After a new review, it can take ${G("4801187","up to 2 weeks")} to update. If you have many reviews, one new one may not move it at all.</p>`],
  ["keep","How to keep the reviews you get",`<ul>
<li>Ask every customer, not only the happy ones.</li>
<li>Do not give anything in return.</li>
<li>Send the link after the job. Do not press them to write it in front of you.</li>
<li>Do not tell them what to write.</li>
</ul>
<p>All four come from ${RP("Google's review rules")}. It also helps to save a copy of each review when it comes in. If one goes missing, you will have the name, the date and the words.</p>`]],
 stop:["You do not need to pay to get reviews back",`<p>Contacting Google is free. Nobody can bring back a review that Google removed for breaking a rule, so be careful with anyone who says they can. Do not buy reviews to fill the gap. That is what gets profiles limited.</p>
<p>If you want steady, honest reviews without having to remember to ask, that is part of our Growth plan. <a href="index.html#pricing">See what each plan costs</a>.</p>`],
 faq:[
  ["Can the customer post the review again?","If it never posted, yes. They can try again after they update the app. If Google removed it for breaking a rule, posting the same words again does not fix the problem."],
  ["Can a competitor get my reviews removed?",`Anyone can report a review, but Google only removes the ones that ${G("4596773","break its rules")}. A report alone is not enough.`],
  ["Can I hide a bad review the same way?",'No. You can report it if it breaks a rule. See <a href="remove-google-review.html">which reviews Google will remove</a>.']]
},{
 // Main searches: "how to rank in chatgpt", "how to show up in chatgpt"
 file:"rank-in-chatgpt",spot:6,card:"Claim your business in ChatGPT, let it read your website, and test what it says about you.",published:"2026-12-30",checked:"2026-12-30",checkedWords:"December 30, 2026",by:"Checked against OpenAI's and Google's help pages on",
 title:"How to Show Up in ChatGPT as a Local Business | MarcoSEO",
 desc:"Claim your business in ChatGPT, let its search tool read your website, and say clearly what you do and where. What helps, what does not, and how to test it.",
 h1:"How do I get my business to show up in ChatGPT and other AI answers?",
 answer:"Claim your business in ChatGPT, make sure its search tool can read your website, and say clearly on your site what you do and where. For Google's AI answers, your pages need to be on Google and your Business Profile filled in. None of this guarantees a mention. OpenAI and Google both decide what they show.",
 table:{h:"Find what to fix first",lead:"Ask ChatGPT who to call for your service in your town. Then ask about your business by name. Start with the row that matches.",
  heads:["What you see","What to do first"],
  rows:[["It knows nothing about you",'<a href="#read">Check it can read your website</a>'],
   ["Your hours, phone or website are wrong",'<a href="#claim">Claim your business in ChatGPT</a>'],
   ["It knows you, but suggests others",'<a href="#clear">Make your services and towns clear</a>'],
   ["You are missing from Google's AI answers",'<a href="#google">Check your pages are on Google</a>'],
   ["You are not sure what it says",'<a href="#test">Run the same test each month</a>']]},
 steps:[
  ["claim","Claim your business in ChatGPT",`<p>In November 2026, OpenAI ${out("https://openai.com/index/introducing-businesses-chatgpt/","opened business profiles in ChatGPT")}. They are still in beta. You do not need to buy ads to claim yours.</p>
<ol>
<li>Sign in to ChatGPT on a computer and open <b>Business Hub</b> in the sidebar.</li>
<li>Search for your business by the name customers use. Check that the address and website match.</li>
<li>Pick one of the ${CH("ways to verify it offers you")}. It may be your business phone, email or website.</li>
<li>Once you are approved, correct your details.</li>
</ol>
<p>Do this yourself, and never share the code it sends you. Not every business can claim one yet. OpenAI says it is starting with ${CB("eligible businesses that have a website")}.</p>
<p>Claiming helps ChatGPT get your details right. OpenAI says it ${CB("does not guarantee higher placement or sales")}.</p>`],
  ["read","Let ChatGPT read your website",`<p>ChatGPT's search uses a tool called OAI-SearchBot to find websites. If your site blocks it, your site ${out("https://developers.openai.com/api/docs/bots","will not be shown in its search answers")}, though a plain link to it can still appear.</p>
<p>To check, type your web address followed by <b>/robots.txt</b> into your browser. Look for <b>OAI-SearchBot</b>, or a star, which means every tool. If <b>Disallow: /</b> is under either one, ask whoever runs your site about it. Ask if your web host or security service blocks it too. ${CS("OpenAI lists both checks")}.</p>
<p>You may also see GPTBot. That one collects pages to train AI. Blocking it does not take you out of ChatGPT search. See <a href="robots-txt-ai-crawlers.html">which AI crawlers to allow or block in robots.txt</a> for exact rules.</p>`],
  ["clear","Say what you do and where",`<p>When ChatGPT searches, it looks at ${CS("how closely a page matches the question and how recent it is")}. A page that says "quality service you can trust" does not match much. Put these in plain words on your site:</p>
<ul>
<li>each service you sell, with its own section or page</li>
<li>the towns you work in</li>
<li>your prices, or what changes the price</li>
<li>your hours, phone number and how to book</li>
</ul>
<p>Here is a made-up example. "We fix leaking roofs in Fremont and Hayward. Most repairs take one day" answers a real question. "Your trusted roofing experts" does not.</p>
<p>Keep your name, phone number and hours the same everywhere you are listed. We cannot tell you which lists ChatGPT uses for local businesses. OpenAI says it ${CS("sometimes uses other search companies")}, and the marketing reports we found do not agree on the rest.</p>`],
  ["google","Show up in Google's AI answers",`<p>Google's AI answers use the same systems as normal Google search, so ${GA("Google says SEO still matters")}. Your page must be on Google before it can be used. Two more things to check:</p>
<ul>
<li><b>Your Business Profile.</b> Google says it can help you show in AI answers. If yours is missing, see <a href="not-on-google-maps.html">why you are not on Google Maps</a>.</li>
<li><b>Search Console.</b> This is Google's free tool for website owners. Your site has to be included in its setting for AI features.</li>
</ul>`],
  ["test","Test it the same way each month",`<p>One answer does not tell you much. ChatGPT can use ${CS("your location and what it remembers about you")}, so your answer may not match your customer's.</p>
<ol>
<li>Write down five questions a customer would ask, with your service and town in each one. Leave out your business name.</li>
<li>Sign out of ChatGPT, or turn its memory off.</li>
<li>Ask each question in a new chat.</li>
<li>Write down the date, who it named and which websites it linked to.</li>
<li>Do it again next month with the same questions.</li>
</ol>
<p>The websites it links to are your best clue. If it keeps using a list that you are not on, see if you can join it. If you claimed your business, Business Hub can also show ${CH("mentions and website clicks")}.</p>`]],
 stop:["You do not need to pay for tricks",`<p>Claiming your business, checking your site and testing are free. Be careful with anyone who promises you a spot in ChatGPT. OpenAI says ${CS("placement is not guaranteed")}.</p>
<p>Google also says you can ${GA("skip a few things people sell")}. It ignores llms.txt files, needs no special code for AI, and says chasing fake mentions is less helpful than it seems. We explain <a href="do-i-need-llms-txt.html">when an llms.txt file helps and when to skip it</a>, and we keep one on our own site for tools that read it.</p>
<p>You may hear this work called AEO. Google calls it SEO, and most of it is the same work. It is part of our Growth plan. <a href="index.html#pricing">See what each plan costs</a>. If your website does not say what you do and where, fix that before you pay anyone for AEO.</p>`],
 faq:[
  ["Can I pay to be in ChatGPT's answers?",`Not in the answers themselves. OpenAI sells ads, but says they are ${out("https://openai.com/index/introducing-businesses-chatgpt/","labeled and kept apart from its answers")}.`],
  ["Does ChatGPT use Google?",`OpenAI says ChatGPT ${CS("sometimes uses other search companies")}. That page links to the privacy policies of Microsoft, which runs Bing, and Shopify. It does not name Google. So do not count on a good Google spot carrying over, and check that your website is on Bing too.`],
  ["How long does it take?","Nobody can give you an honest date. Fixing wrong details can be quick once your business is claimed. Being suggested for a service is up to ChatGPT, so test it each month instead of guessing."],
  ["What if ChatGPT says something wrong about my business?",`Look at the websites it linked to and correct the wrong one. Then claim your business so you can ${CB("update your details")} in ChatGPT.`]]
},{
 // Main search: "how to choose an seo company". Also: "how to choose an seo agency", "local seo scams", "are seo companies a scam"
 file:"how-to-choose-an-seo-company",spot:8,card:"Seven questions to ask, the warning signs Google lists, and how we answer the same questions.",
   published:"2027-01-02",checked:"2027-01-02",checkedWords:"January 2, 2027",by:"Checked against Google's hiring guide on",
   title:"How to Choose an SEO Company Without Getting Scammed | MarcoSEO",
   desc:"Seven questions to ask before you hire an SEO company, the warning signs Google lists, and how MarcoSEO answers the same questions.",
   h1:"How do I choose an SEO company without getting scammed?",
   answer:"Choose an SEO company that tells you in writing what it will do each month, shows you every change, and leaves your website and Google profile in your name. Call its past clients before you pay. Walk away if it guarantees first place on Google, because nobody can. A small local business can also do much of this work itself.",
   table:{h:"Where are you right now?",lead:"Start with the line that sounds like you.",
    heads:["What is happening","Where to start"],
    rows:[["A company emailed or called you first",'<a href="#flags">Check it for warning signs</a>'],
     ["You are comparing two or three companies",'<a href="#questions">Ask each one the same seven questions</a>'],
     ["You are about to sign",'<a href="#protect">Keep your accounts in your name</a>'],
     ["You already paid and something feels wrong",'<a href="#burned">Take back control, then report it</a>'],
     ["You are not sure you need anyone",'<a href="#gd-stop">See what you can do yourself</a>']]},
   steps:[
    ["flags","Walk away if you hear any of these",`<p>SEO is the work that helps people find you on Google. Google has ${GO("its own guide to hiring someone for it")}. These are warning signs from that guide:</p>
<ul>
<li><b>"We guarantee you first place."</b> Google says no one can guarantee that.</li>
<li><b>"We have a special relationship with Google."</b> Google says to beware of this one, and of anyone selling a "priority submit".</li>
<li><b>"We saw that your site is not listed."</b> Google says to be wary of SEO emails that come out of the blue. It gets them too.</li>
<li><b>"We cannot tell you how we do it."</b> If a company tricks Google for you, your site can be removed from Google. You are responsible for what it does.</li>
<li><b>"You have to link to us."</b> Google says you should never have to.</li>
</ul>`],
    ["questions","Ask every company these seven questions",`<p>The first five come from ${GO("Google's list")}. We added the last two, because they decide what happens when you leave.</p>
<table class="gd-table"><thead><tr><th scope="col">Ask this</th><th scope="col">What a good answer sounds like</th></tr></thead><tbody>
<tr><th scope="row">1. Can I see past work and call a client?</th><td>Names you can call. Ask those clients if the work helped and if the company was easy to deal with.</td></tr>
<tr><th scope="row">2. Do you follow Google's rules?</th><td>Yes, and they can show you the Google page behind their advice.</td></tr>
<tr><th scope="row">3. What results do you expect, by when, and how will you measure them?</th><td>A rough range, and a count of calls or jobs. Visits alone do not pay you.</td></tr>
<tr><th scope="row">4. Do you know my trade and my city?</th><td>They ask about your jobs, your customers and who you lose work to.</td></tr>
<tr><th scope="row">5. Will you show me every change, and why?</th><td>Yes, in words you can follow.</td></tr>
<tr><th scope="row">6. What do I keep if I leave?</th><td>Your website, domain, Google profile and the work you paid for.</td></tr>
<tr><th scope="row">7. How do I cancel, and what does it cost?</th><td>A clear number of days and a clear amount, written in the contract.</td></tr>
</tbody></table>
<p>If a company offers to check your site first, give it ${GO("read access only")} to Search Console. That is Google's free tool that shows how people find your site.</p>`],
    ["ours","How we answer the same questions",`<p>We sell SEO, so read this with the same doubt.</p>
<ul>
<li><b>Past work:</b> we are a new company. We do not have client references to share yet. If that matters most to you, choose someone who does. If you still like us, check our work on this site and read the contract slowly.</li>
<li><b>Google's rules:</b> we follow them, and our guides link to the page behind each fact so you can check.</li>
<li><b>Results:</b> SEO often takes months, and ${GO("nobody can guarantee a spot on Google")}. Starter has a simple monthly dashboard of calls, reviews and rankings. Growth and Dominate have a live one.</li>
<li><b>What you keep:</b> your website, your domain, your Google profile and the work you have paid for.</li>
<li><b>Leaving:</b> you can leave any time with 30 days' notice. Growth's setup fee is waived if you choose 6 months, so if you leave sooner you pay back part of that fee.</li>
<li><b>Price:</b> $${low} to $${high} a month, plus setup. Dominate also needs money for ads. Our <a href="seo-cost-small-business.html">guide to SEO prices</a> shows what each plan includes.</li>
</ul>
<p>One more thing to question us on. Our Dominate plan has a guarantee: if you are not in the top 3 on Google Maps in 90 days, the next month is free. That is a promise about your bill, not about Google. Ask which searches and which area count, and get the answer in writing.</p>`],
    ["protect","Keep your accounts in your own name",`<p>Do this before anyone starts work:</p>
<ul>
<li><b>Google profile:</b> stay the owner, and ${G("3403100","add the company as a manager")}. A manager cannot remove you or delete the profile.</li>
<li><b>Domain and website:</b> register both with your own email and your own card.</li>
<li><b>Contract:</b> read how long it runs, how to cancel and who owns the work before you pay.</li>
</ul>`],
    ["burned","If a company already took your money",`<p>First, make sure you can sign in to your Google profile, website and domain. Remove the company from each one. Save your contract, emails and receipts.</p>
<p>Then report it if you were deceived. In the United States, ${GO("Google points owners to the FTC")}, the agency that handles complaints about dishonest business practices. You can file online or call 1-877-FTC-HELP.</p>`]],
   stop:["When you do not need to hire anyone",`<p>Google says a small local business can ${GO("probably do much of the work")} itself. Your Google profile, your photos and your reviews cost nothing but time. Start with <a href="not-on-google-maps.html">the first checks for Google Maps</a> or run <a href="diy-website-seo-audit.html">our DIY website SEO audit</a>.</p>
<p>Pay someone when you have done those and still want more calls, or when you do not have the hours. If you want to put the seven questions to us, <a href="book.html">book a free call</a>.</p>`],
   faq:[
    ["Are all SEO companies a scam?",`No. ${GO("Google says")} many provide useful services, and that some have given the industry a bad name. The seven questions help you tell which kind you are talking to.`],
    ["Should I sign a 6-month or year-long contract?","Only if you know what it costs to leave early. SEO often takes months, so some companies ask for time. Get the cancel terms in writing first."],
    ["Can a company promise to get me into ChatGPT?",`No. OpenAI says ${CS("placement is not guaranteed")}. A company can make your website easier for AI tools to read, but it cannot promise you a mention.`],
    ["Will I lose my spot on Google if I change companies?","Nobody can promise either way. You are in a much better place if the website, domain and Google profile are yours, because the pages and reviews stay with you."]]
},{
 // Main search: "do i need llms.txt". Also: "llms.txt small business", "what is llms.txt"
 file:"do-i-need-llms-txt",spot:10,card:"What llms.txt actually does, which tools read it, and when a plain copy-paste file makes sense.",published:"2027-01-02",checked:"2027-01-02",checkedWords:"January 2, 2027",by:"Checked against official docs on",
 title:"Do I Need an llms.txt File for My Business? | MarcoSEO",
 desc:"Google Search skips llms.txt, while documentation and coding tools read it. See when to skip it, when to add one, and build a file in one step.",
 h1:"Do I need an llms.txt file on my small business website?",
 answer:"Most local service businesses do not need an llms.txt file to show up in Google or ChatGPT. Google Search ignores it completely. An llms.txt file is only a plain Markdown directory saved at your domain root. Add one if software buyers or developer tools inspect your site, or fix your core service pages first.",
 table:{h:"Decide whether to build one or skip it",lead:"Match your website to the row that fits before adding new files to your server.",
  heads:["Your website today","What to do next"],
  rows:[["Your site is new or has thin service pages",'<a href="#search">Fix your main pages before touching AI files</a>'],
   ["You want ChatGPT and Claude to cite your prices",'<a href="#who">See which tools read llms.txt and which do not</a>'],
   ["You sell software, B2B services, or API tools",'<a href="#how">See what goes inside a valid llms.txt file</a>'],
   ["An agency quoted extra for AI files and chunking",'<a href="#pitch">Check what Google and OpenAI say about that pitch</a>'],
   ["Your core site is solid and you want one ready",'<a href="#build">Build your llms.txt file in one step</a>']]},
 steps:[
  ["search","What Google and OpenAI actually look at first",`<p>Google Search ignores <b>llms.txt</b>. In ${GA("Google's AI optimization guide")}, Google says you do not need AI text files, Markdown copies, or special chunking. AI Overviews and AI Mode do not read them.</p>
<p>Instead, Google's AI features read the same live HTML index as regular search. If your plumbing or roofing page hides prices in a PDF or uses vague slogans, a Markdown index on the side will not help.</p>
<p>Clean headings, clear town names and plain answers on your main pages do the work first.</p>`],
  ["who","Which crawlers read llms.txt vs normal web pages",`<p>Live consumer answer engines and developer tools read different parts of your website. The ${out("https://llmstxt.org/","llms.txt v2.1 proposal")} notes that thousands of sites publish the file, documentation hosts generate it automatically, and Chrome Lighthouse checks for one under agentic browsing checks.</p>
<p>Consumer search bots work differently. OpenAI's ${out("https://developers.openai.com/api/docs/bots","OAI-SearchBot")} and Anthropic's ${out("https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler","Claude-SearchBot")} crawl your standard web pages and follow <a href="robots-txt-ai-crawlers.html">your robots.txt rules</a>. Publishing an llms.txt file never overrides a blocked website. If your real question is how to get named, see <a href="rank-in-chatgpt.html">how to show up in ChatGPT</a>.</p>`],
  ["how","What sits inside a valid llms.txt v2.1 file",`<p>Keep the file brief, honest and free of keyword stuffing. According to ${out("https://llmstxt.org/","the official specification")}, an llms.txt file uses clean Markdown in a strict top-to-bottom order:</p>
<ul>
<li><b>One H1 heading:</b> your exact business name at the top.</li>
<li><b>One blockquote summary:</b> one or two plain sentences stating what you sell and where you work.</li>
<li><b>Short context notes:</b> plain bullet facts with no sales fluff, if a tool needs extra context.</li>
<li><b>Section headings and links:</b> standard H2 headings followed by clean Markdown links and a one-line note on each linked page.</li>
</ul>
<p>A local shop needs maybe five to ten links here, not a dump of every tag and archive URL on the site.</p>`],
  ["pitch","How to spot an overpriced AI file pitch",`<p>Be careful with any proposal that charges ongoing monthly fees just to maintain an llms.txt file or break pages into artificial blocks. ${GA("Google confirms")} there is no requirement to split content into tiny pieces or add special AI markup to earn citations.</p>
<p>OpenAI also confirms that ${CS("placement in ChatGPT answers is not guaranteed")}. An llms.txt file is a static text file that takes one short edit when you add major pages. It is not a substitute for real service copy or earned local reviews.</p>`],
  ["build","Build your llms.txt file in one step",`<p>Your core pages come first. Once they read cleanly, follow ${out("https://llmstxt.org/","the llms.txt layout")} in the form below.</p>
<p>Upload that plain text file as <b>/llms.txt</b> at the root folder of your site. Anyone opening <code>https://yourdomain.com/llms.txt</code> should see plain text with no login.</p>`]],
 stop:["When to pay someone vs skip it altogether",`<p>Skip paying anyone just to write an llms.txt file. Adding one static file is quick maintenance work you can handle yourself once your website is solid.</p>
<p>Spend your budget only when your main site fails to explain what you sell, loads slowly on phones, or lacks clean structure for buyers. Look at <a href="aeo-services.html">what real answer engine work covers</a> or <a href="book.html">book a free call</a> if you want a straight look at your pages.</p>`],
 faq:[
  ["Can having an llms.txt file hurt my Google rankings?",`No. Google states in its ${GA("AI optimization documentation")} that publishing an llms.txt file for other tools is completely fine and does not harm Google Search performance.`],
  ["Should I also generate an llms-full.txt file?","For a small local website with fewer than thirty pages, no. One concise llms.txt index is easier to keep accurate when prices or hours change."],
  ["Where do I upload the file on my website?","Save it in the top public web folder so it loads at yourdomain.com/llms.txt. On managed hosts, ask your developer or hosting support to place one plain UTF-8 text file in the root directory."],
  ["Does MarcoSEO use an llms.txt file?","Yes. We publish our own at marcoseo.com/llms.txt as a clean directory for developer tools while focusing client work on real service pages, Google Business Profiles and structured HTML."]]
},{
 // Main search: "schema markup for small business". Also: "what schema does a local business need", "json-ld small business"
 file:"schema-markup-small-business",spot:11,card:"Which JSON-LD blocks are worth adding, which rich results were dropped, and a generator you can copy.",published:"2027-01-02",checked:"2027-01-02",checkedWords:"January 2, 2027",by:"Checked against Google's structured data docs on",
 title:"What Schema Markup Does a Small Business Need? | MarcoSEO",
 desc:"Skip bloated plugin code. Learn which JSON-LD schema a local business needs, why FAQ rich results are gone, and generate valid markup.",
 h1:"What schema markup does a small business website actually need?",
 answer:"Most small businesses need only LocalBusiness markup for their name, address and hours, plus BlogPosting on guides. Service markup on service pages is optional, because Google has no rich result for it. Google removed FAQ rich results in May 2026, gives no stars for reviews of yourself on your own site, and needs no special schema for AI answers.",
 table:{h:"Match each page type to the right schema",lead:"Put markup only where it mirrors visible text on the screen. Leave unused blocks off.",
  heads:["Page on your site","Recommended schema"],
  rows:[["Homepage and Contact page",'<a href="#core">LocalBusiness JSON-LD matching visible details</a>'],
   ["Individual service and pricing pages",'<a href="#service">Service markup paired with plain prices and towns</a>'],
   ["Pages with an FAQ accordion",'<a href="#dropped">Check why FAQ rich results were dropped</a>'],
   ["Customer testimonial blocks",'<a href="#reviews">See Google rules on review star snippets</a>'],
   ["Site running duplicate SEO plugins",'<a href="#test">Generate clean JSON-LD and test the output</a>']]},
 steps:[
  ["what","What JSON-LD does, and what it never replaces",`<p>Structured data gives search engines a tidy summary of facts already on the page. In its ${out("https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=en","structured data introduction")}, Google recommends JSON-LD format. Google also cites Nestlé's measurement showing rich results earned an 82% higher click-through rate than plain results.</p>
<p>Every property in your code must match what a visitor reads on that page. Google warns owners not to create blank pages for markup or describe hidden facts.</p>
<p>Keep expectations grounded too. In its ${GA("AI optimization guide")}, Google states structured data is not required for AI Overviews and needs no special AI markup.</p>`],
  ["core","The one LocalBusiness block every shop needs",`<p>Your homepage or contact page only needs one clean <b>LocalBusiness</b> block (or a more specific subtype such as <code>Plumber</code> or <code>Dentist</code> when it fits). ${out("https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=en","Google's LocalBusiness documentation")} requires your business <code>name</code> and a valid <code>PostalAddress</code> <code>address</code>, alongside recommended fields like <code>telephone</code>, <code>url</code> and opening hours.</p>
<p>If customers come to your storefront, include your street address and hours exactly as they appear on your footer and Google Business Profile. If you drive out to customers from home and keep your street private, never invent a suite number. Google asks for an address and says to fill in as much of it as you can, so give your city and state, add the areas you serve, and test the result.</p>`],
  ["service","Pair Service schema with clear prices and towns",`<p>This one is optional. Service is not on ${out("https://developers.google.com/search/docs/appearance/structured-data/search-gallery","Google's list of rich result features")}, so do not expect it to change how your result looks. On pages that sell one trade job, a lightweight <b>Service</b> JSON-LD block reinforces the service name, your business as <code>provider</code>, and your <code>areaServed</code>. Keep every claim inside it anchored in real prose on the page, matching our <a href="web-design.html">clean HTML and schema setup</a>.</p>
<p>Skip cramming fifty neighboring zip codes into JSON-LD unless those towns genuinely appear in helpful copy for the visitor. Repeating hidden town lists in script tags breaks ${out("https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=en","Google's visible-content rule")}.</p>`],
  ["dropped","What changed: FAQ rich results and self-serving reviews",`<p>Many small business sites still run schema patterns that Google stopped rewarding. According to ${out("https://developers.google.com/search/docs/appearance/structured-data/faqpage?hl=en","Google's FAQPage changelog")}, the FAQ rich result feature is no longer shown in Google Search results as announced in May 2026.</p>
<p>${out("https://developers.google.com/search/docs/appearance/structured-data/review-snippet?hl=en","Google's review snippet rules")} also say a business cannot earn stars for reviews about itself on its own site. Reviews copied from other websites are not allowed in the markup either.</p>`],
  ["reviews","When customer review markup actually applies",`<p>You can show real customer quotes as plain text, after checking the rules of the site they came from. Do not force aggregate star ratings into LocalBusiness schema.</p>
<p>Google states in its ${out("https://developers.google.com/search/docs/appearance/structured-data/review-snippet?hl=en","review snippet guide")} that when a business controls the reviews about itself, its pages cannot show stars for them. That includes reviews shown through a widget from another site.</p>`],
  ["test","Generate clean LocalBusiness code and test it",`<p>Before editing your theme, turn off duplicate schema modules if two plugins print competing blocks for the same page. Build one clean snippet below, copy it into your homepage head section, and verify it through ${out("https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=en","Google's Rich Results Test and Search Console reports")} after publishing.</p>
<p>Paste your code or page address into Google's tester right after you deploy so templating updates do not silently drop a brace or comma.</p>`]],
 stop:["When clean HTML beats another schema plugin",`<p>Skip paying monthly plugin fees just to print static JSON-LD. Once LocalBusiness and Service blocks match your live copy, they stay accurate until your hours, address or services change.</p>
<p>Does your WordPress theme clash with your SEO plugin, or are you rebuilding trade pages? See <a href="web-design.html">what sits inside a MarcoSEO web build</a> or <a href="book.html">book a quick site review</a>.</p>`],
 faq:[
  ["Is JSON-LD better than Microdata or RDFa?",`Yes. In its ${out("https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data?hl=en","structured data guide")}, Google specifically recommends JSON-LD because it sits cleanly in one script tag without wrapping visible HTML layout elements.`],
  ["Does adding schema markup directly boost my Google ranking?",`Google does not promise that. It describes structured data as a way to become eligible for rich results, which can look better in search. Do not buy schema services sold as a ranking boost.`],
  ["Can I put LocalBusiness schema on every single page?","Put full LocalBusiness details primarily on your homepage and contact page, and use Service or BlogPosting on interior pages with Organization as the provider so every page stays focused."],
  ["What if I have multiple office locations?","Give each physical office its own location page and its own LocalBusiness block with that office's unique street address, phone and hours, matching Google's department and multi-location pattern."]]
},{
 // Main search: "robots.txt ai crawlers". Also: "should i block gptbot", "robots.txt for chatgpt"
 file:"robots-txt-ai-crawlers",spot:12,card:"Separate AI search bots from training scrapers so ChatGPT and Google find you without giving away everything.",published:"2027-01-02",checked:"2027-01-02",checkedWords:"January 2, 2027",by:"Checked against official crawler docs on",
 title:"Which AI Crawlers Should robots.txt Allow or Block? | MarcoSEO",
 desc:"Allow AI search bots like OAI-SearchBot and Claude-SearchBot while choosing whether to block GPTBot, ClaudeBot and Google-Extended. Includes Bing 2027 rules.",
 h1:"Which AI crawlers should my robots.txt allow or block?",
 answer:"Allow AI search bots such as OAI-SearchBot, Claude-SearchBot and PerplexityBot in your robots.txt file if you want ChatGPT, Claude or Perplexity to be able to cite your pages. Block training bots such as GPTBot, ClaudeBot and Google-Extended if you want your writing kept out of future model training.",
 table:{h:"Pick the crawler rule set that fits your goal",lead:"Search companies now split live answer retrieval from model training into separate crawler names.",
  heads:["Your business goal","Rule to apply"],
  rows:[["Stay visible in ChatGPT, Claude and Perplexity search",'<a href="#split">Allow search bots and decide separately on training</a>'],
   ["Block AI training without hurting Google or Bing Search",'<a href="#google-bing">Check Google-Extended and Bing 2027 controls</a>'],
   ["Keep private portals or drafts out of Google altogether",'<a href="#hide">Use noindex or a password, not robots.txt alone</a>'],
   ["Confirm your host is not blocking search bots by mistake",'<a href="#check">Check your live robots.txt and firewall settings</a>'],
   ["Generate a ready-to-paste robots.txt file",'<a href="#maker">Build your custom robots.txt policy</a>']]},
 steps:[
  ["split","The split between search bots and training bots",`<p>One blanket block can hide your shop from buyers asking AI for local quotes. OpenAI separates ${out("https://developers.openai.com/api/docs/bots","its published crawlers")}: <b>OAI-SearchBot</b> indexes for ChatGPT search links, <b>GPTBot</b> trains models, and <b>ChatGPT-User</b> runs user-initiated fetches.</p>
<p>Anthropic documents the same split across ${out("https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler","its three web crawlers")}. <b>Claude-SearchBot</b> indexes for search, <b>ClaudeBot</b> collects training data, and <b>Claude-User</b> fetches on demand.</p>
<p>Meanwhile, ${out("https://docs.perplexity.ai/docs/resources/perplexity-crawlers","Perplexity's crawler docs")} confirm <b>PerplexityBot</b> surfaces search links and is not used to train foundation models. A separate user-fetch bot handles live clicks. An <a href="do-i-need-llms-txt.html">llms.txt file</a> is a different thing, and it does not allow or block any bot.</p>`],
  ["google-bing","Google and Bing's 2027 training preference changes",`<p>On Google, <b>Googlebot</b> powers standard Search and AI Overviews. ${out("https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers?hl=en","Google-Extended")} is a separate <code>robots.txt</code> token to control Gemini training without blocking Google Search. Google also plans to support <code>user-agent: __usage_ai-training</code> in early 2027.</p>
<p>Microsoft announced an update in its ${out("https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding","October 2026 Bing crawler post")}. Starting February 1, 2027, Bing replaces <code>NoArchive</code> and <code>NoCache</code> training controls with dedicated AI Training and AI Grounding preferences. Sites have until March 1, 2027 to update older tags.</p>`],
  ["hide","Why robots.txt never hides a private page by itself",`<p>Never rely on <code>robots.txt</code> to hide client invoices, draft offers or private portals. ${out("https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=en","Google's robots.txt guide")} warns that disallow rules block crawling, not indexing. If another page links to that URL, it can still show in search without a snippet.</p>
<p>To keep a page off search completely, allow crawling with a <code>noindex</code> tag or protect the folder with a password.</p>`],
  ["check","Check your live file and firewall before blaming SEO",`<p>Open your browser and add <b>/robots.txt</b> to your domain. Watch for <code>User-agent: *</code> with <code>Disallow: /</code>, or a direct block on <b>OAI-SearchBot</b>.</p>
<p>Your host or security service can block bots even when your text file allows them. ${CS("OpenAI says")} they also need to let its search bot's IP addresses through. After you change robots.txt, ${out("https://developers.openai.com/api/docs/bots","give OpenAI about 24 hours")} to catch up. See <a href="rank-in-chatgpt.html">our guide to showing up in ChatGPT</a> for the next steps.</p>`],
  ["maker","Build your robots.txt rules by goal",`<p>Pick the policy matching how you want search and AI tools to treat your site, following ${out("https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=en","Google's syntax rules")}. Copy the result and save it at the root of your site as <b>robots.txt</b>.</p>`]],
 stop:["When one plain text file is enough",`<p>Most local service businesses want buyers on ChatGPT, Claude, Perplexity and Google to find their services, phone number and service area. Allowing the search crawlers while choosing your comfort level on training bots takes one plain text edit and costs nothing.</p>
<p>If your hosting platform locks root files, or your firewall drops crawler traffic without warning, ask us to check it inside <a href="aeo-services.html">our AEO setup</a> or <a href="website-maintenance.html">monthly website maintenance</a>.</p>`],
 faq:[
  ["Does blocking GPTBot or ClaudeBot hurt my Google ranking?",`No. Googlebot runs separately from OpenAI and Anthropic crawlers. Blocking GPTBot or ClaudeBot stops model training fetches from those companies without touching your Google Search visibility.`],
  ["What happens if a customer clicks or pastes my link into ChatGPT or Claude?",`That visit is made for a person, and the companies treat it differently. ${out("https://developers.openai.com/api/docs/bots","OpenAI")} says robots.txt rules may not apply to ChatGPT-User. ${out("https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler","Anthropic")} says its bots, Claude-User included, follow robots.txt. ${out("https://docs.perplexity.ai/docs/resources/perplexity-crawlers","Perplexity")} says Perplexity-User generally ignores it.`],
  ["How long after updating robots.txt do crawlers re-check?",`According to ${out("https://developers.openai.com/api/docs/bots","OpenAI's bot documentation")}, it takes approximately 24 hours for OpenAI systems to adjust to a robots.txt update once cached.`],
  ["Can I use Crawl-delay in robots.txt for Googlebot?",`No. Google ignores Crawl-delay directives, though ${out("https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler","Anthropic")} states its bots respect Crawl-delay settings if crawler traffic needs slowing down.`]]
},{
 // Main search: "how long does seo take to work". Also: "how long does it take to rank on google", "how long does local seo take"
 file:"how-long-does-seo-take",spot:9,card:"What can show in days, what takes months, and when to worry that it is not working.",
 published:"2027-01-02",checked:"2027-01-02",checkedWords:"January 2, 2027",by:"Checked against Google's guides and an Ahrefs study on",
 title:"How Long Does SEO Take to Work? | MarcoSEO",
 desc:"What can change in days, why new pages often take months, what to do in months 1 to 3, and how to tell if the SEO you pay for is working.",
 h1:"How long does SEO take to work?",
 answer:"SEO often takes months. Google says some changes to a website show in a few hours and others take several months. Fixes to your Google Business Profile can show sooner, often within days. A new website in a busy city takes longest. Nobody can give you an exact date, because Google and your competitors both have a say.",
 table:{h:"What did you change?",lead:"Each kind of work has its own wait.",
  heads:["What you did","How long to wait"],
  rows:[["Edited your Google profile",'<a href="#profile">Often days</a>'],
   ["Made a new Google profile",'<a href="#profile">Up to 30 days</a>'],
   ["Fixed a page you already had",'<a href="#pages">A few weeks before you judge it</a>'],
   ["Added a page or a whole website",'<a href="#new">Often months, and some never reach the first page</a>'],
   ["Started paying for SEO",'<a href="#months">What to do in months 1, 2 and 3</a>'],
   ["Paid for months and seen nothing",'<a href="#worry">What to ask for now</a>']]},
 steps:[
  ["profile","Your Google profile can move in days",`<p>This is the listing with your hours, photos and reviews. Google says it reviews most edits ${G("3038311","within about 10 minutes, but some take up to 30 days")}. An approved change can take ${G("145585","up to 3 days")} to show.</p>
<p>A new or newly verified profile can take ${G("2911778","up to 30 days")} to show up steadily. Start here, because it is free and it is the shortest wait. If you still cannot find yourself after that, see <a href="not-on-google-maps.html">why a business does not show up on Google Maps</a>.</p>`],
  ["pages","Give a page you fixed a few weeks",`<p>Google has to visit the page again before your change counts. It says that visit can take ${RC("anywhere from a few days to a few weeks")}.</p>
<p>Then wait. Google suggests ${GS("a few weeks")} before you decide if a change helped. It also says that some changes never make a difference you can see. Write down what you changed and the date, so you know what you are judging.</p>`],
  ["new","New pages often take months",`<p>Ahrefs, a company that sells SEO tools, followed 2 million new English pages for a year. Only ${AR("about 6 in 100")} reached Google's top 10.</p>
<p>That sounds worse than it is for a local shop. The study counted pages from all over the web, and it did not look at local businesses alone. But it shows two things worth knowing:</p>
<ul>
<li><b>Common searches take longer.</b> In the study, pages took longer to reach the top 10 for searches that many people make. So "ceramic coating" plus your town is a better first goal than "car detailing".</li>
<li><b>Waiting alone is not a plan.</b> Ahrefs suggests updating a page that is not in the top 10 after about six months, because its chances are low after that if nothing changes.</li>
</ul>`],
  ["months","What to do in months 1, 2 and 3",`<p>This is a sensible order for a local business, whether you do it or pay someone. It is a plan for the work. It does not say when customers will call.</p>
<ul>
<li><b>Month 1:</b> fix your Google profile. Set up Search Console, Google's free tool that shows which searches you appear for. Start on the page for the job you most want more of.</li>
<li><b>Month 2:</b> finish a page for each main service, and link them to each other. Ask every customer for an honest review.</li>
<li><b>Month 3:</b> open Search Console and see which searches you now show up for. Improve the pages that are close to the first page before you write new ones.</li>
</ul>
<p>If your work is seasonal, count back from your busy months. An AC page that goes up in June may not show until the rush is over. Our <a href="hvac-seo.html">HVAC page</a> shows when people search for each repair.</p>`],
  ["worry","How to tell if it is working",`<p>You can look for signs before the calls come. These are our own rules of thumb, not Google's:</p>
<ul>
<li><b>After one month,</b> you should be able to see finished work. Ask for a list of what changed.</li>
<li><b>After three months,</b> Search Console should show you appearing for more searches, even if few people click yet.</li>
<li><b>After six months,</b> if searches, clicks and calls are all flat, ask what will change next. If the answer is only "give it more time", think about leaving.</li>
</ul>
<p>If you never see a list of work, do not wait six months. Our guide has <a href="how-to-choose-an-seo-company.html">seven questions to ask an SEO company</a>.</p>`]],
 stop:["When SEO is the wrong choice right now",`<p>If you need calls this week, SEO will not bring them in time. Ads can start sooner, and they stop when you stop paying.</p>
<p>If you have a few spare hours a month, do month 1 yourself first. Google says a small local business can ${GO("probably do much of the work")}. If you would rather hand it over, <a href="index.html#pricing">see what each of our plans includes</a>. They start at $${low} a month plus setup.</p>`],
 faq:[
  ["Can SEO work in two weeks?",`A fix to your Google profile or a broken page can. A first-page spot for a busy search is a different thing, and ${GO("nobody can guarantee one")}. Be careful with anyone who sells it with a date.`],
  ["Does buying Google Ads make SEO faster?",`No. Google says ${GO("advertising has no effect")} on where you show up in the regular results.`],
  ["Can I ask Google to hurry?",`You can ask it to visit a page, using the ${RC("URL Inspection tool")} in Search Console. Google says that asking again and again will not speed it up.`],
  ["Does SEO stop working when I stop paying?","Your pages and reviews stay if you own them. Competitors keep working, though, so your place can slip over time. Check what you keep before you cancel."]]
},{
 // Main search: "how to run an seo audit on your own website". Also: "diy website seo audit", "sample website seo audit"
 file:"diy-website-seo-audit",spot:13,card:"Run a free six-part website audit yourself: indexing, canonical tags, mobile speed, broken links and booking forms.",published:"2027-01-02",checked:"2027-01-02",checkedWords:"January 2, 2027",by:"Checked against Google Search docs and Core Web Vitals on",
 title:"How to Do a DIY Website SEO Audit | MarcoSEO",
 desc:"Audit your own small business website without paid tools: check Google indexing, canonical links, Core Web Vitals speed, phone layout and quote forms.",
 h1:"How do I do a DIY website SEO audit?",
 answer:"A DIY website SEO audit is six free checks you can run in a browser. See that your pages show on Google, look for robots.txt and noindex blocks, check canonical tags and your XML sitemap, test Core Web Vitals speed, read your pages on a phone, and test every quote form and tap-to-call link.",
 table:{h:"Start with the symptom your site shows today",lead:"Skip paid spreadsheets of tiny warnings. Pick the row that reflects what is broken today.",
  heads:["What you see","Where to start"],
  rows:[["Pages do not show when searching site:yourdomain.com",'<a href="#index">Check Search Console, robots.txt and noindex tags</a>'],
   ["Both www and non-www or duplicate pages show on Google",'<a href="#canon">Check canonical tags and XML sitemap dates</a>'],
   ["Pages feel slow or jump around on a phone screen",'<a href="#speed">Test Core Web Vitals speed targets</a>'],
   ["Visitors land on the page yet almost nobody calls",'<a href="#cta">Inspect phone layout, headings and forms</a>'],
   ["You want a step-by-step pass across your homepage",'<a href="#scorecard">Walk through the audit scorecard</a>']]},
 steps:[
  ["index","Confirm Google can crawl and index your main pages",`<p>Open a signed-out browser tab and search <b>site:yourdomain.com</b>. A missing page does not prove a problem, because ${out("https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site","Google says this search may not list every page")} it has. Paste that page's address into the URL Inspection tool in Search Console, Google's free tool for site owners. Also check the page source for a stray <code>noindex</code> rule.</p>
<p>Next, visit <b>/robots.txt</b> on your domain. Make sure no rule blocks Googlebot or AI search bots by mistake. Look at <a href="robots-txt-ai-crawlers.html">our robots.txt crawler guide</a> if you are unsure what each line blocks.</p>`],
  ["canon","Check canonical links and XML sitemap dates",`<p>Open View Source on your homepage and check for one <code>rel="canonical"</code> tag pointing to your exact preferred <code>https://</code> address. ${out("https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls?hl=en","Google's duplicate URL guide")} recommends absolute URLs so Search knows which version to index.</p>
<p>Open <b>/sitemap.xml</b> next. According to ${out("https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=en","Google's sitemap guide")}, Google reads <code>&lt;lastmod&gt;</code> when dates accurately match real updates and ignores <code>&lt;priority&gt;</code> and <code>&lt;changefreq&gt;</code>. Remove dead error URLs from that list right away.</p>`],
  ["speed","Measure real Core Web Vitals on phones",`<p>Run your homepage and biggest service page through PageSpeed Insights. Focus on the real user numbers listed in ${out("https://web.dev/articles/vitals","Core Web Vitals")}: Largest Contentful Paint at <b>2.5 seconds or less</b>, Interaction to Next Paint at <b>200 milliseconds or less</b>, and Cumulative Layout Shift at <b>0.1 or less</b>.</p>
<p>A small site may not have enough visitors for real user numbers. Then ${out("https://developers.google.com/speed/docs/insights/v5/about","PageSpeed Insights shows only its test run")}, so treat that as a rough guide. Two common things to check are uncompressed camera photos and late-loading cookie bars or popups.</p>`],
  ["cta","Test every phone number, headline and form yourself",`<p>Read your site on a real phone over cellular data. Confirm your main heading and title match what you actually sell and where you drive, following ${out("https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=en","Google's title and link basics")}.</p>
<p>Tap every phone link to make sure it opens your dialer cleanly. Submit a real test request through your quote or booking form so you know notifications still reach your inbox. Consistent <a href="website-maintenance.html">monthly form and uptime checks</a> catch dead leads early.</p>`],
  ["scorecard","Walk through the 8-point audit scorecard",`<p>Use this hands-on checklist grounded in ${out("https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=en","Google's starter principles")} on your homepage and highest-value service page. Toggle each item as you work through each section.</p>`]],
 stop:["When a self-audit finishes the job vs when to call",`<p>Passing all eight means the basics on your own site are in order. It does not mean customers find you, or that every lead gets an answer.</p>
<p>These checks do not look at your Google Business Profile, your reviews, where you show on the map next to competitors, or the calls you miss. <a href="book.html">Book a free call</a> and we will look at those with you. If your pages need rebuilding, see <a href="website-redesign.html">how a redesign can keep your search traffic</a>.</p>`],
 faq:[
  ["Do third-party SEO health scores decide my Google rank?",`No. Automated tool grades track generic software checks picked by that tool company, not Google's ranking formula.`],
  ["How regularly should I check my website myself?","Run a live phone number and booking form test monthly, and run this full check after any theme update, plugin install or domain change."],
  ["What fix brings back lost calls quickest?","Fix a broken contact form or a wrong tap-to-call number first, because people can reach you as soon as it works. A mistake in robots.txt is quick to fix too, but Google needs time to visit again."],
  ["Does MarcoSEO audit my site before I buy a plan?",'We start with a free 30-minute consultation about how your business shows up on Google, Yelp and AI search, and what to fix first. <a href="book.html">Pick a time</a>.']]
}];};
// guides.html: every guide in one list. spot is its place in the list, card is its one line there
const hub=(all,{head,nav,foot,end,END_FONTS},art)=>{
 for(const g of all)if(!g.card||!g.spot)throw Error(g.file+" needs a spot and a card for the Guides page");
 const url="https://marcoseo.com/guides.html",desc="Plain answers for local business owners: showing up on Google Maps, verification, suspended profiles, bad reviews, ChatGPT and what SEO costs.",sorted=[...all].sort((a,b)=>a.spot-b.spot);
 const ld=JSON.stringify({"@context":"https://schema.org","@type":"CollectionPage",name:"Guides for local business owners",description:desc,url,mainEntity:{"@type":"ItemList",itemListElement:sorted.map((g,i)=>({"@type":"ListItem",position:i+1,name:g.h1,url:"https://marcoseo.com/"+g.file+".html"}))}});
 return {file:"guides",html:head("Guides for Local Business Owners | MarcoSEO",desc,"Guides for local business owners",`<script type="application/ld+json">${ld}</script>\n`+END_FONTS)+nav("guides")+`
<main id="main" class="guides">
  <article>
    <header class="gd-top">
      <h1>Guides for local business owners</h1>
      <p class="gd-answer">Each guide answers one question, with steps you can do yourself. We link to our sources and show the date we checked them.</p>
    </header>
    <ul class="gd-list">
${sorted.map((g,i)=>`      <li class="on-${art.ground(g.file)}">
        ${art.cover(g.file,!i)}
        <div class="gd-words">
          <h2><a href="${g.file}.html">${g.h1}</a></h2>
          <p>${g.card}</p>
          <p class="gd-by">Checked <time datetime="${g.checked}">${g.checkedWords}</time></p>
        </div>
      </li>`).join("\n")}
    </ul>
    <p class="gd-more">Looking for a quick answer? See our <a href="answers.html">short answers about Google, AI search and reviews</a>.</p>
  </article>
`+end()+foot("guides")}};
module.exports=kit=>{const all=list(kit),art=require("./guide-art.js")(kit);art.check(all);const order=[...all].sort((a,b)=>a.spot-b.spot);
 return [...all.map(g=>page(g,kit,art,order[(order.indexOf(g)+1)%order.length])),hub(all,kit,art)]};
// follows your place in the side list, plays the cover once, and runs the two small calculators
const SCRIPT="<script>"+require("fs").readFileSync(require("path").join(__dirname,"guide-page.js"),"utf8").replace(/\r\n/g,"\n")+"</script>\n";
const page=(g,{head,nav,foot,end,ask,END_FONTS},art,next)=>{
 const url="https://marcoseo.com/"+g.file+".html",plain=t=>t.replace(/<[^>]+>/g,"");
 const org={"@type":"Organization",name:"MarcoSEO",url:"https://marcoseo.com/"};
 const ld=JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"BlogPosting",headline:g.h1,description:g.desc,url,mainEntityOfPage:url,image:"https://marcoseo.com/assets/guides/"+g.file+"-share.jpg",datePublished:g.published,dateModified:g.checked,author:org,publisher:org},
  {"@type":"FAQPage",mainEntity:g.faq.map(([n,a])=>({"@type":"Question",name:n,acceptedAnswer:{"@type":"Answer",text:plain(a)}}))}]});
 const t=g.table;
 return {file:g.file,html:head(g.title,g.desc,g.h1,`<script type="application/ld+json">${ld}</script>\n`+END_FONTS,`guides/${g.file}-share.jpg`)+nav("guide")+`
<main id="main" class="guide">
  <article>
    <header class="gd-plate on-${art.ground(g.file)}">
      <div class="gd-words">
        <p class="gd-up"><a href="guides.html">All guides</a></p>
        <h1>${g.h1}</h1>
        <p class="gd-by">By MarcoSEO. ${g.by||"Checked against Google's help pages on"} <time datetime="${g.checked}">${g.checkedWords}</time>.</p>
      </div>
      ${art.cover(g.file,true)}
    </header>
    <p class="gd-answer" data-answer>${g.answer}</p>
    <div class="gd-body">
    <nav class="gd-toc" aria-label="In this guide">
      <ol>${[["gd-start",t.h],...g.steps,["gd-stop",g.stop[0]],["gd-faq","Questions people ask next"]].map(([id,h])=>`<li><a href="#${id}">${h}</a></li>`).join("")}</ol>
    </nav>
    <div class="gd-main">
    <section id="gd-start" aria-labelledby="gd-start-h">
      <h2 id="gd-start-h">${t.h}</h2>
      <p>${t.lead}</p>
      <table class="gd-table gd-first">
        <thead><tr>${t.heads.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead>
        <tbody>${t.rows.map(([a,b])=>`<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join("")}</tbody>
      </table>
    </section>
${g.steps.map(([id,h,b])=>`    <section id="${id}" aria-labelledby="${id}-h">
      <h2 id="${id}-h">${h}</h2>
${art.draw(g.file,id,b)}
    </section>`).join("\n")}
    <section id="gd-stop" class="gd-stop" aria-labelledby="gd-stop-h">
      <h2 id="gd-stop-h">${g.stop[0]}</h2>
${g.stop[1]}
    </section>
    <section id="gd-faq" aria-labelledby="gd-faq-h">
      <h2 id="gd-faq-h">Questions people ask next</h2>
      <div class="asks">
${g.faq.map(x=>"        "+ask(x)).join("\n")}
      </div>
    </section>
    </div>
    </div>
  </article>
  <aside class="gd-next on-${art.ground(next.file)}" aria-label="Next guide">
    <div class="gd-words">
      <p class="gd-by">Next guide</p>
      <p class="gd-title"><a href="${next.file}.html">${next.h1}</a></p>
      <p>${next.card}</p>
    </div>
    ${art.cover(next.file,false,false)}
  </aside>
`+end()+foot("guide").replace('<i id="page-ready"',SCRIPT+'<i id="page-ready"')}};
