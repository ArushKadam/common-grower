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

| Role | Hex | Use |
|---|---|---|
| Background | `#F3F2EC` | page canvas, with faint gold and pale blue glows |
| Light surface | `#FCFCFA` | light sections, forms |
| Text | `#10211B` | near-black green |
| Muted | `#5A665F` | secondary text |
| Night | `#0A130F` | dark sections and footer, cards on it use `#13221C` |
| Accent | `#F4B23C` | marigold, main buttons and booked jobs only, with Text color on top |
| Answers button | `#1A73E8` | the blue pill button at the top of Answers (from the owner) |
| Second accent | `#2F6B52` | leaf, glows and focus outlines |
| Line | `#DDDED5` | dividers |

- **Geist Serif** (weight 400 only, never faked bold): headlines, the Common Grower
  name, plan prices, the free check sentence, the closing section. Tracking about
  -0.028em when large, close to 0 when small
- **Geist** (400, 500, 600): body, menu, buttons, FAQ questions, our own dashboard screens
- The owner chose this pair after seeing it on markov.co. Both are free under the SIL
  Open Font License: Geist from Google Fonts, Geist Serif from the makers' official
  package (geist 1.10.0, on jsDelivr)
- Tried and turned down: Sansita for headlines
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

**Home (index.html):** headline above a three-pane workspace. Scrolling shrinks the
page until it lands inside a search result ("They search. You show up."). Then
a dark section with the other six services, and light again for the Free check,
About, Quick answers, the booking form and the Footer.

**Services:** no separate page (the owner removed it). "Services" in the menu scrolls
to the dark services section on Home (#services), also from other pages.

**Closing section (Pricing and Answers):** open cream area (#FAF8F5) with a soft amber
glow, "Start with a free consultation." in Geist Serif (#0E1F18), a second line in
#4A5D54, one amber pill button (#E5A93B) and one small line in Geist. From the owner.

**Pricing (pricing.html):** "Start free. Grow from there." Then the Free
Visibility Audit with an example report, the three plans side by side, the 90-day
guarantee with the map, and the closing section. From the owner:
Starter $997 a month + $500 setup; Growth $2,497 a month + $1,000 setup, waived
with a 6-month commitment (marked most popular); Dominate $4,997 a month + $2,000
setup, ad spend extra, with the top 3 on Google Maps in 90 days guarantee. The
owner's old prices and "new" marks are left off the page. The car-only items were
made general at the owner's request, so the plans fit any local service business.

**Answers (answers.html, "FAQ" in the top menu):** white page. The top has the words on the left (45%)
and a Google-style browser window on the right (55%). Then eleven short questions that open when clicked, on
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
  and oakridge-tall.jpg (phones). A 3D house made by Claude in code, no credits:
  shingle roof, brick and siding, green lawn, blue sky, fading to pale blue and
  cream on the left. Originals in assets/images/. The words are real text on top.
- **AEO card:** ChatGPT-style light window with a plain stand-in icon. The answer
  streams in word by word in about 1.85 seconds each time it comes into view.
  **Profiles card:** Google Maps-style street map of a made-up town, with blue buttons. Each
  time it comes into view (about 1.3 seconds): the pin drops with one ripple, the Google
  Verified badge and five stars light up, then Google Business and Yelp Profile check off
  and the amber "Updated today" dot pulses once.
  **Workspace (top of Home):** calm and editorial, cream panels (#FAF8F5, #F9F8F6),
  1px hairlines (#E6E3DC), forest green ink, amber only for the booking and the booked
  jobs line. Left: logo with a Geist Serif wordmark, recent leads, links. Middle:
  the conversation with Nathan Miller, ending in the booking. Right: three numbers, a
  0 to 90 day chart and recent bookings for Oakridge Roofing Co. Small laptops and tablets drop the
  left pane, phones show only the conversation. Every name and number is made up.
  **Live dashboard card and Visibility report (Pricing):** the same calm look as the
  workspace: white, 1px hairlines (#E6E3DC), #F9F8F6 panels, forest green ink, cream
  (#FAF5E8) for the one row or status that matters. The dashboard is a list of five
  jobs; with two leads not shown, the values add up to $14,200. All names are made up.
  **Three cards on Home (content, reviews, dashboard):** screens fit fully inside
  cards in #13221C. A content editor with a roof banner (roof-banner.jpg, cropped
  from the 3D house), an SEO score and a five-point checklist, a light iPhone thread with Sam (blue
  thumbs-up reaction, Google G on the review link at the owner's request), and the dashboard list.
  **Search page:** Oakridge first, a made-up competitor (Summit Ridge Roofing)
  below it, a made-up phone number (512) 555-0194 and
  a made-up customer quote. Shorter screens show fewer rows so it ends cleanly.
  **Audit report on Pricing:** Oakridge against three made-up roofers (Summit Ridge
  Roofing, Apex Roof & Gutter, Valley Home Exteriors). Its own row is the only one in terracotta.
  **24/7 card:** dark iPhone message thread with a made-up lead, Nathan Miller. Each time
  it comes into view (about 2.4 seconds): his question, three typing dots, the blue reply,
  Delivered, his yes, then the amber Booked pill.
- **Not in use:** the six dandelion pictures from the earlier design, kept in
  assets/images/.
- **Not in use:** the marigold video, kept in assets/videos/. The owner did not
  like it.
- **Logo:** a C with a marigold leaf, in assets/logo/ (PNG with the name, plus
  the mark alone as SVG for light and dark backgrounds).
- **Not in use:** an all-dark green version of the site, kept in assets/dark-version/.
  The owner tried it and went back to light.
- **Later:** the owner will add their own photos to media/.
- **Not in use:** four AI-generated photos, kept in assets/images/ (originals)
  and assets/web-photos/ (web sizes). Never present those people as clients or
  staff.

## 9. Design notes

- **Menu:** clear at the top; after 60px it becomes a compact dark glass pill
  (#0E1F18 at 90%) on every page.
- **Hero to dark section:** the light behind the opening page fades from cream through
  sage to the dark green, then the Google search plays each time it comes into view: types "roofer near me",
  presses search, loads, and shows Oakridge first. Under 0.9 seconds. The Oakridge business
  card stays whole throughout. Finished results show at once for people who ask for less motion.

- **Motion:** short (0.4 to 0.65 seconds), small and once only. Headline, then the
  screen 0.15 seconds later; search results 80 milliseconds apart; chat bubbles in order
  with the booked pill last; thin lines draw left to right; headings slide up from a
  mask; buttons and cards lift 2px. All off for people who ask for less motion.

- **Signature element:** the page that shrinks and lands inside a search
  result, which shows what the business does. The owner asked for a look like
  Screentune: floating menu, big centered headlines, light and near-dark
  sections, product screens doing the work. Our own words, colors and screens.
- **Feel:** clean, confident, unhurried.
- **Avoid:** neon tech gradients, robot or AI imagery, rocket and chart
  cliches, stock handshake photos, walls of identical cards, fake statistics.
