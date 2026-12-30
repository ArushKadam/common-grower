# MarcoSEO website

Three pages: index.html, answers.html ("FAQ" in the menu) and book.html (where every
"Book a free consultation" button goes). Plain HTML, CSS and JavaScript. No
build step.

## Contact details

These are the owner's real details. To change one, change it everywhere listed:

- **Email:** `arush@marcoseo.com`, in `index.html` and `book.html` (two places each) and at
  the top of `main.js`. Booking requests go to the address in `main.js`.
- **Phone:** 925-413-1735, in `index.html` and `book.html`.
- **`og:image` and `og:url`:** set to https://marcoseo.com on all four pages (in
  `source/build.js`). Change them if the site moves to its own domain.

## Privacy policy

`privacy.html`, linked in the footer and on the booking form. The words are in `source/build.js`
(search for `PRIVACY`). Update them and the date at the end of the page whenever the form, the booking script or the
hosting changes, or if you add visitor tracking or ads.

## Microsoft Clarity

Clarity records visits and makes heatmaps, at https://clarity.microsoft.com. The project ID is `CLARITY` in
`source/build.js`. It starts only after a visitor says yes to "Can we record how you use this site?"
(the question is in `source/build.js`, and how it works is in `source/menu-and-forms.js`). Their answer is kept in
their browser, and "Cookie choices" in the footer lets them change it. It runs only on marcoseo.com. It is off on the page that moves or cancels a call, and stops when a
booking is confirmed. Each confirmed booking is sent to Clarity as an event named `booked`.

## Terms and conditions

`terms.html`, linked in the footer and on the booking form. The words are in `source/build.js`
(search for `TERMS`). It covers the website, the free check and the free call. Payment, refund and
cancellation rules belong in the signed client agreement. Update it if the plans, the guarantee or
the way people pay changes.

## Where it is published

https://marcoseo.com/ on Vercel (project `strideup`, root directory
`website`; `www.marcoseo.com` forwards to it, and https://strideup-olive.vercel.app/
is the same site). Every push to `main` publishes it again automatically.

The old copy at https://arushkadam.github.io/common-grower/ on GitHub Pages also
still updates on every push (`.github/workflows/pages.yml`). The Reschedule and
Cancel links in booking emails still point there, set by `SITE` in
`source/google-calendar-booking.gs`.

## Where a booking request goes

The form asks one question at a time: what they need, their goal, a time, their name and business, then their email.
"Book my call" sends the booking to the Google script (`source/google-calendar-booking.gs`). It goes into
the MarcoSEO Google Calendar, and the visitor, any guests and arush@marcoseo.com get an email. If the
script cannot be reached, Web3Forms emails the booking to MarcoSEO instead. The privacy policy
describes this, so update it if this changes.

Every booking button opens `book.html`. The same form also stays at the bottom of the home page.

## The free check

The visitor types a service and a town and gets three ready-made searches to
open on Google, Yelp and ChatGPT. Nothing is sent to you or stored. It does not
score anyone; the visitor looks for their own name. If they then press "Book a
free consultation", the message box is filled in for them.

## The moving parts

Everything that moves is made in `main.js` and `style.css`. There are no videos
and no outside libraries. Everything uses Geist, which
is free under the SIL Open Font License. It loads from Google Fonts, so it needs an internet
connection. The Google screens use
Arial and Roboto so they look real. The only picture is the house on the example roofer's
website (`assets/img/oakridge.jpg`, `oakridge-tall.jpg` for phones, and the cropped `roof-banner.jpg` in the content card). It is a
3D model rendered for this site, not a photo of a real home.

- On the home page the opening page shrinks as you scroll and lands in the roofer's
  business card on the Google page.
- Headings, lines, chat bubbles and cards arrive with short, small movements as you reach
  them. The timings are in the "Motion" block of `style.css`.
- "Services" in the menu scrolls to the services section on the home page, from any page.
- The Google search on the home page types itself each time it comes into view. It goes back to
  empty only once it is fully out of sight. The words and timings are in `main.js` (search for
  `WORDS`).
- The ChatGPT answer, the Google and Yelp map card and the 24/7 text messages play each time
  they come into view, the same way.
- The workspace at the top tells one short story as the page opens (about 2.5 seconds): the
  chart draws, Nathan replies, and the job is booked. Then it stays still.
- "Services", "Free check" and "About" open their section of Home with the same quick fade as booking, with no scrolling.
- Booking buttons open `book.html` with a quick fade while the menu bar stays still. Browsers that
  cannot do the fade simply change the page.
- People who ask their device for less motion get a still version.

## Pricing

The three plans are on Home, just above the questions (Pricing in the menu scrolls
there). Each card shows a few key points; "See full feature list" opens the rest.
On phones one plan shows at a time, picked with the pills on top. Prices and lists
are in `plans` in `source/build.js`. Each plan's button opens the booking page with
the plan's name already typed in. The old `pricing.html` address now sends visitors
to the plans on Home.

## Good to know

- The screens (search, AI chat, map, texts, workspace, the roofer's website)
  are made-up examples. They all use one made-up roofer, "Oakridge Roofing Co.",
  with a
  made-up rating, phone number and customer quote. The search page also shows a
  made-up competitor, Summit Ridge Roofing. The review text on the Review systems
  card shows Google's G icon; it is the one real company logo on the site. The footer tells visitors these are examples.
- The chat and map cards are drawn to look like ChatGPT and Google Maps. They do
  not use either company's logo, and the map shows a made-up town.
- The MarcoSEO logo (Arrow M) is drawn by `mark` in `source/build.js`; `assets/img/` has `logo-mark.svg`,
  `logo-mark-light.svg`, `apple-touch-icon.png` and `og.jpg`. Full-size files are in the project's
  `assets/logo/marcoseo/`.
