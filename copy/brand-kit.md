# MarcoSEO: brand kit

Everything on the site derives from this file. Facts marked "from the owner"
are real. Anything marked PLACEHOLDER must be replaced before publishing.

## 1. Name, description, slogan

- **Name:** MarcoSEO (from the owner, 2026-12-18), matching the domain marcoseo.com. It was
  StrideUp before (2026-12-17) and Common Grower before that; the GitHub repository
  still uses the Common Grower name.
- **File-name form:** `marcoseo`
- **One line:** A digital marketing agency that helps local service businesses
  get found on Google, Yelp and AI search, then turns that into booked jobs.
- **Slogan (proposed):** From found to booked.

## 2. Positioning and audience

- **Who it's for:** owners of small local service businesses who want to get
  their name out there and want someone steady to show them the next step.
- **What they worry about:** being invisible online, missing calls while on a
  job, paying for marketing they can't see working.
- **Position:** one calm guide for the whole path, from showing up in a search
  to a job on the calendar, with every step visible in one live dashboard.

## 3. Personality and voice

- **Adjectives:** calm, expert, patient, plain-spoken, practical, warm, honest
- Talk to one owner, as "you". Short sentences. Everyday words.
- Explain marketing terms in terms of calls, reviews and jobs.
- Name the next step. No pressure, no countdowns, no big promises.
- No invented numbers, rankings, results, clients or testimonials.
- No em dashes in site copy. Avoid the words listed in the CLAUDE.md copy gate.

## 4. Palette and fonts

"Tangerine": cool grey and graphite with one strong hit of tangerine, on every page. The owner
picked it from 20 style tiles. Solid colors only: no gradients, no glows, no heavy shadows.

| Role | Value | Use |
|---|---|---|
| Page | `#E9EBED` | every page and the menu bar |
| Panel | `#FAFBFB` | cards, plans, the form, our own screens |
| Raised | `#F0F2F3` | boxes inside cards |
| Stage | `#DADEE2` | behind the example screens |
| Line | `#CDD2D6` | borders and dividers |
| Text and buttons | `#1B1E22`, hover `#3A4047` | headlines, main buttons with white text, our chat bubbles |
| Muted | `#51575E` | body copy |
| Tangerine | `#FF9254` | means "this comes next": the arrow in the scroll button (hover `#FF7A30`), the search section, the next box or button in the Free check, the closing section. Also the Most popular plan and the Booked pill. Always with graphite text on top |
| Leaf | `#E06A24` | the second chart line and the lines under links. Never for small text |
| Warning | `#B3341B` | form errors and the low scores in the Visibility report only |

- **Geist** (400 to 700) for everything: headlines at 500 with tight tracking (-0.04em),
  card titles at 600. Free under the SIL Open Font License, from Google Fonts
- Tried and turned down: an all-dark green, Dark Sunset, Earthy Green and Fresh Greens
  palettes, and Sansita for headlines
- **Versions before this one:** dark blue (Git tag `dark-v2`), and cream and amber with Geist Serif
  (tag `cream-v1`, also in archive/old-websites/light-cream-version/)
- **Example screens** keep their own fonts: Arial and Roboto for Google, SF Pro Text or
  Inter for iMessage

## 5. Goal and call to action

- **Goal:** book a free consultation (from the owner)
- **Main button:** Book a free consultation
- **How it works for now:** every button opens the booking page (book.html), a short form that
  emails the request. A calendar can replace the form there later.

## 6. Pages and sections

Updated from the owner's second brief. Clean and quick to scan: each page opens
with one big headline, one short line and one button. No small labels, badges
or extra notes there. Paragraphs are one or two short lines.

**Home (index.html):** an opening page (headline, one line, one button, the whole workspace, three short
points with checkmarks, then a small white search bar with a tangerine arrow, "Scroll to try a free search", that goes to the Free check).
Scrolling shrinks the page until it lands in the Oakridge business card on the Google page ("They search. You show
up."), on solid tangerine. Then large cards with plain grey stages
(AEO wide; profiles and 24/7 follow-up side by side) and a row of three smaller cards (content, reviews, dashboard). Then the Free check, About,
"Questions, answered.", the booking form and the Footer.

**Services:** no separate page (the owner removed it). "Services" in the menu scrolls
to the service cards on Home (#services), also from other pages.

**Booking (book.html):** the title, one short line, the contact details and the form. It opens with a
quick fade while the menu bar stays still. No scrolling to get there (the owner's choice).
The Services, Free check and About links open with the same fade, also the owner's choice.

**Free check (Home):** a browser window with one long search bar. The first empty box is tangerine with a
blinking cursor. While it is in view, an example plays: a pointer clicks each box, the sample words type themselves,
then it presses the button, the three sample searches open underneath, and it passes over each one without clicking. It repeats until a visitor clicks (the owner missed it when it played once). For the
visitor, tangerine moves to the town, then to the button, which is graphite until both boxes are filled. The owner picked this from 15 styles.

**Closing section (Pricing and Answers):** "Start with a free consultation.", a second
line, one graphite button and one small line, on solid tangerine.

**Pricing (on Home, above the questions; pricing.html sends visitors there):**
"Simple plans. Start free." The three plans side by side, each with a few key points
and "See full feature list" for the rest; one plan at a time on phones. From the owner
(changed 2026-12-18): Starter $2,000 a month + $500 setup; Growth $3,000 a month +
$1,000 setup, waived with a 6-month commitment (marked most popular); Dominate $5,000
a month + $2,000 setup, ad spend extra, with the top 3 on Google Maps in 90 days
guarantee. Earlier prices were $997, $2,497 and $4,997.

**Christmas Sale (from the owner, 2026-12-18):** $500 off every plan, so $1,500,
$2,500 and $4,500 a month, with the regular price struck through and a "-$500 off"
tag. Heading "Christmas Pricing — $500 Off Every Plan", an orange "🎄 Christmas Sale —
$500 Off" badge (the owner's exact words, dashes kept), string lights, snow on the
cards and snowfall behind them. No end date given. `SALE` in `source/build.js` set to
0 turns all of it off. The car-only items were
made general at the owner's request, so the plans fit any local service business.

**Answers (answers.html, "FAQ" in the top menu):** the top has the words on the left (45%)
and a Google-style browser window on the right (55%). Then "Questions, answered.": ten short questions in one column, all closed until clicked, on
Google, AI search, reviews and working with us. Honest, no promises of
rankings. Ends with the closing section.

**Reviews:** none. The owner removed the section with empty spots. Add one only when
there are real client reviews. Never invent reviews.

## 7. Contact details and hours

- **Email:** team.strideup@gmail.com (from the owner, 2026-12-17)
- **Phone:** 925-413-1735 (from the owner, 2026-12-17)
- **Booking link:** none yet, the form is used instead (PLACEHOLDER)
- **Service area:** not shown on the site (owner's choice)
- **Hours:** not shown on the site (owner's choice)
- **Social links:** none given, left out

## 8. Media plan

- **All pages:** every screen is built in code, with no real logos. They all show
  one made-up roofer, Oakridge Roofing Co., 4.9 (142 Google reviews), chosen by
  the owner. The footer says screens are examples.
- **Oakridge website banner (Home and Answers):** website/assets/img/oakridge.jpg
  (oakridge-tall.jpg for phones). A 3D house made by Claude in code, no credits:
  shingle roof, brick and siding, green lawn, blue sky, fading to pale blue and
  cream on the left. Originals in assets/images/. The words are real text on top.
- **AEO card:** ChatGPT-style light window with a plain stand-in icon. The answer
  streams in word by word in about 1.85 seconds each time it comes into view.
  **Profiles card:** Google Maps-style street map of a made-up town, with a graphite Call button. Each
  time it comes into view (about 1.3 seconds): the pin drops with one ripple, the Google
  Verified badge and five stars light up, then Google Business and Yelp Profile check off
  and the "Updated today" dot pulses once.
  **Workspace (top of Home):** white panels, thin grey lines, graphite for the booking
  and the visibility line, orange for booked jobs. Left: logo, recent leads, links. Middle:
  the conversation with Nathan Miller, ending in the booking. Right: three numbers, a
  0 to 90 day chart and recent bookings for Oakridge Roofing Co. Small laptops and tablets drop the
  left pane, phones show only the conversation. Every name and number is made up.
  **Live dashboard card and Visibility report (Pricing):** the same look as the
  workspace, with a light tangerine tint on the one row or status that matters. The dashboard is a list of five
  jobs; with two leads not shown, the values add up to $14,200. All names are made up.
  **Three cards on Home (content, reviews, dashboard):** screens fit fully inside
  grey stages. A content editor with a roof banner (roof-banner.jpg, cropped
  from the 3D house), an SEO score and a five-point checklist, a light iPhone thread with Sam (graphite
  thumbs-up reaction, Google G on the review link at the owner's request), and the dashboard list.
  **Search page:** Oakridge first, a made-up competitor (Summit Ridge Roofing)
  below it (on wider screens), a made-up phone number (512) 555-0194 and
  a made-up customer quote. Shorter screens show fewer rows so it ends cleanly.
  **Audit report on Pricing:** Oakridge against three made-up roofers (Summit Ridge
  Roofing, Apex Roof & Gutter, Valley Home Exteriors). Its own row is the only one in the warning color.
  **24/7 card:** light iPhone message thread with a made-up lead, Nathan Miller. Each time
  it comes into view (about 2.4 seconds): his question, three typing dots, the graphite reply,
  Delivered, his yes, then the tangerine Booked pill.
- **Not in use:** the six dandelion pictures from the earlier design, kept in
  archive/unused-media/dandelion-design/.
- **Not in use:** the marigold video, kept in archive/unused-media/marigold-video/. The owner did not
  like it.
- **Logo:** Arrow M (picked by the owner, 2026-12-18): a near-black M (`#1B1E22`) whose right leg rises into a
  tangerine arrowhead (`#FF6829`), then "MarcoSEO" in Inter Semibold. Drawn from grid shapes, not traced; files,
  app icons and the trademark search sheet are in assets/logo/marcoseo/, the six directions in
  archive/old-logos/marcoseo-logo-options/. The StrideUp step-and-arrow logo is kept in archive/old-logos/strideup/;
  the C with a leaf before it is in archive/old-logos/common-grower/.
- **Not in use:** an all-dark green version of the site, kept in archive/old-websites/dark-green-version/.
  The owner tried it and went back to light.
- **Later:** the owner will add their own photos to media/.
- **Not in use:** four AI-generated photos, kept in archive/unused-media/ai-photos/originals/
  and web-sizes/ beside it. Never present those people as clients or
  staff.

## 9. Design notes

- **Menu:** a plain full-width bar in the page color, always at the top, with a solid Menu button on
  phones. It gets a little slimmer after 60px.
- **Scroll button:** a small search bar, so it looks like the Free check it leads to. An orange pill stood here first; that pill replaced the full-width tangerine block, which cut off the workspace (the owner's request).
  The workspace is always whole, with the three points and the button under it. The headline and the line under it
  always take two rows each (the owner's choice).
- **Opening to search:** the grey behind the page turns tangerine softly while the page shrinks, and stays as
  the color of the search section.
- **Google search section:** plays each time it comes into view: types "roofer near me", presses
  search, loads, and shows Oakridge first. Under 0.9 seconds. "You show up." lights up with the
  results. The business card on the right stays whole throughout. Finished results show at once for people who ask for less motion.

- **Motion:** short (0.4 to 0.65 seconds), small and once only. Headline, then the
  screen 0.15 seconds later; search results 80 milliseconds apart; chat bubbles in order
  with the booked pill last; thin lines draw left to right; headings slide up from a
  mask; buttons lift 2px. All off for people who ask for less motion.

- **Signature element:** the opening page that shrinks and lands inside a search result. After
  that, product screens on plain grey stages do the explaining. The owner first asked for the look of viewport.theresonance.studio. Our own words,
  layout details and screens; nothing copied from that site.
