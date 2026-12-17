# Common Grower: brand kit

Everything on the site derives from this file. Facts marked "from the owner"
are real. Anything marked PLACEHOLDER must be replaced before publishing.

## 1. Name, description, slogan

- **Name:** Common Grower (from the owner)
- **File-name form:** `common-grower`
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

Dark studio look on every page, from the owner's brief (reference:
viewport.theresonance.studio).

| Role | Value | Use |
|---|---|---|
| Background | `#06080C` | every page |
| Card | `#0D1117` | cards, plans, the form, our own screens |
| Raised | `#151B24` | boxes inside cards |
| Hairline | `rgba(255,255,255,.08)` | borders and dividers, 1px |
| Text | `#F9FAFB` | headlines |
| Muted | `#9CA3AF` | body copy |
| Accent | `#60A5FA`, hover `#7BB5FC` | main buttons and small highlights, with `#06080C` text on top |
| Glow | `rgba(59,130,246,.22)` and up | light behind the workspace and inside card stages |
| Warning | `#FCA58F` | form errors and the low scores in the Visibility report only |

- **Geist** (400 to 700) for everything: headlines at 500 with tight tracking (-0.04em),
  card titles at 600. Free under the SIL Open Font License, from Google Fonts
- Tried and turned down: an all-dark green, Dark Sunset, Earthy Green and Fresh Greens
  palettes, and Sansita for headlines
- **The version before this one** (cream, amber, Geist Serif) is kept in assets/light-version/
- **Example screens** keep their own fonts: Arial and Roboto for Google, SF Pro Text or
  Inter for iMessage

## 5. Goal and call to action

- **Goal:** book a free consultation (from the owner)
- **Main button:** Book a free consultation
- **How it works for now:** the button goes to a short form at the bottom of the
  page that emails the request. Swap in a booking link if one is provided.

## 6. Pages and sections

Updated from the owner's second brief. Clean and quick to scan: each page opens
with one big headline, one short line and one button. No small labels, badges
or extra notes there. Paragraphs are one or two short lines.

**Home (index.html):** an opening page lit from behind (headline, one line, one button, the
workspace). Scrolling shrinks it until it lands in the Oakridge business card on the dark
Google page ("They search. You show up."), full width. Then large cards with blue-lit stages
(AEO wide; profiles and 24/7 follow-up side by side) and a row of three smaller cards (content, reviews, dashboard). Then the Free check, About,
"Questions, answered.", the booking form and the Footer.

**Services:** no separate page (the owner removed it). "Services" in the menu scrolls
to the service cards on Home (#services), also from other pages.

**Closing section (Pricing and Answers):** "Start with a free consultation.", a second
line, one blue button and one small line, over a soft blue glow.

**Pricing (pricing.html):** "Start free. Grow from there." Then the Free
Visibility Audit with an example report, the three plans side by side, the 90-day
guarantee with the map, and the closing section. From the owner:
Starter $997 a month + $500 setup; Growth $2,497 a month + $1,000 setup, waived
with a 6-month commitment (marked most popular); Dominate $4,997 a month + $2,000
setup, ad spend extra, with the top 3 on Google Maps in 90 days guarantee. The
owner's old prices and "new" marks are left off the page. The car-only items were
made general at the owner's request, so the plans fit any local service business.

**Answers (answers.html, "FAQ" in the top menu):** the top has the words on the left (45%)
and a Google-style browser window on the right (55%). Then "Questions, answered.": eleven short questions in one column, all closed until clicked, on
Google, AI search, reviews and working with us. Honest, no promises of
rankings. Ends with the closing section.

**Reviews:** none. The owner removed the section with empty spots. Add one only when
there are real client reviews. Never invent reviews.

## 7. Contact details and hours

- **Email:** hello@commongrower.example (PLACEHOLDER)
- **Phone:** (555) 555-0100 (PLACEHOLDER)
- **Booking link:** none yet, the form is used instead (PLACEHOLDER)
- **Service area:** Your service area here (PLACEHOLDER)
- **Hours:** Your hours here (PLACEHOLDER)
- **Social links:** none given, left out

## 8. Media plan

- **All pages:** every screen is built in code, with no real logos. They all show
  one made-up roofer, Oakridge Roofing Co., 4.9 (142 Google reviews), chosen by
  the owner. The footer says screens are examples.
- **Oakridge website banner (Home and Answers):** website/assets/img/oakridge.jpg
  (oakridge-tall.jpg for phones). A 3D house made by Claude in code, no credits:
  shingle roof, brick and siding, green lawn, blue sky, fading to pale blue and
  cream on the left. Originals in assets/images/. The words are real text on top.
- **AEO card:** ChatGPT-style dark window with a plain stand-in icon. The answer
  streams in word by word in about 1.85 seconds each time it comes into view.
  **Profiles card:** Google Maps-style street map of a made-up town, with blue buttons. Each
  time it comes into view (about 1.3 seconds): the pin drops with one ripple, the Google
  Verified badge and five stars light up, then Google Business and Yelp Profile check off
  and the blue "Updated today" dot pulses once.
  **Workspace (top of Home):** charcoal panels, 1px hairlines, blue for the booking
  and the visibility line. Left: logo, recent leads, links. Middle:
  the conversation with Nathan Miller, ending in the booking. Right: three numbers, a
  0 to 90 day chart and recent bookings for Oakridge Roofing Co. Small laptops and tablets drop the
  left pane, phones show only the conversation. Every name and number is made up.
  **Live dashboard card and Visibility report (Pricing):** the same look as the
  workspace, with a blue tint on the one row or status that matters. The dashboard is a list of five
  jobs; with two leads not shown, the values add up to $14,200. All names are made up.
  **Three cards on Home (content, reviews, dashboard):** screens fit fully inside
  blue-lit stages. A content editor with a roof banner (roof-banner.jpg, cropped
  from the 3D house), an SEO score and a five-point checklist, a dark iPhone thread with Sam (blue
  thumbs-up reaction, Google G on the review link at the owner's request), and the dashboard list.
  **Search page:** Oakridge first, a made-up competitor (Summit Ridge Roofing)
  below it (on wider screens), a made-up phone number (512) 555-0194 and
  a made-up customer quote. Shorter screens show fewer rows so it ends cleanly.
  **Audit report on Pricing:** Oakridge against three made-up roofers (Summit Ridge
  Roofing, Apex Roof & Gutter, Valley Home Exteriors). Its own row is the only one in the warning color.
  **24/7 card:** dark iPhone message thread with a made-up lead, Nathan Miller. Each time
  it comes into view (about 2.4 seconds): his question, three typing dots, the blue reply,
  Delivered, his yes, then the blue Booked pill.
- **Not in use:** the six dandelion pictures from the earlier design, kept in
  assets/images/.
- **Not in use:** the marigold video, kept in assets/videos/. The owner did not
  like it.
- **Logo:** a C with a leaf. On the site the leaf is blue. The files in assets/logo/ still have the
  marigold leaf.
- **Not in use:** an all-dark green version of the site, kept in assets/dark-version/.
  The owner tried it and went back to light.
- **Later:** the owner will add their own photos to media/.
- **Not in use:** four AI-generated photos, kept in assets/images/ (originals)
  and assets/web-photos/ (web sizes). Never present those people as clients or
  staff.

## 9. Design notes

- **Menu:** a floating dark glass pill (#0D1117 at 80%, blurred) on every page. It tightens
  a little after 60px.
- **Opening to search:** a deep blue fills the space behind the page while it shrinks, then
  fades to near-black as the search page appears.
- **Google search section:** plays each time it comes into view: types "roofer near me", presses
  search, loads, and shows Oakridge first. Under 0.9 seconds. "You show up." lights up with the
  results. The business card on the right stays whole throughout. Finished results show at once for people who ask for less motion.

- **Motion:** short (0.4 to 0.65 seconds), small and once only. Headline, then the
  screen 0.15 seconds later; search results 80 milliseconds apart; chat bubbles in order
  with the booked pill last; thin lines draw left to right; headings slide up from a
  mask; buttons lift 2px. All off for people who ask for less motion.

- **Signature element:** the opening page that shrinks and lands inside a search result. After
  that, product screens on deep blue stages do the explaining. The owner asked for the look of viewport.theresonance.studio. Our own words,
  layout details and screens; nothing copied from that site.
