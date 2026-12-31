# Source files

The pages in `website/` are made from the files in this folder.

- `build.js`: all the words, pages and example screens
- `auto-detailing-seo.js`, `4-auto-detailing-seo.css`: the auto detailing SEO page
- `hvac-seo.js`, `5-hvac-seo.css`: the HVAC SEO page, with its month dial and calculator
- `coating-hood.js`, `9-coating-hood.css`: the half coated hood at the top of the ceramic coating page. Where its photos came from: `coating-photo/README.md`
- `ppf-and-coating.js`, `6-ppf-and-coating.css`: the PPF and ceramic coating pages. The wrapped car at the top is a real photo; how it is made is in its own folder, `ppf-photo`
- `guides.js`, `7-guides.css`: the guides, one question each
- `guide-art.js`: the guides' cover photos and the diagrams inside them. `guide-photos/`: where each photo is from and how to add one. `guide-page.js`: the side list and the two calculators
- `1-base.css`, `2-screens.css`, `3-motion-and-phones.css`: joined into `website/style.css`
- `8-booking.css`: the booking card. Its questions and answers are `QUESTIONS`, `HELP` and `GOAL` in `build.js`.
  To try it without making real bookings, run `node .claude/booking-preview.js` and open http://localhost:4197/book.html
- `menu-and-forms.js`, `motion.js`: joined into `website/main.js`

Edit here, not in `website/`, then run `node source/build.js` from the project folder. It
rewrites the pages, `style.css` and `main.js`. Pictures, `website/README.md` and
`copy/brand-kit.md` are edited by hand.

The pages ask for `style.css?v=...` and `main.js?v=...`. The build changes those letters whenever the
file changes, so visitors get the new file right after an update.

## Saved versions

- `booking-four-designs`: the one-question booking with all four designs to pick from (one card, job ticket, after hours, text thread)
- `pricing-page-v1`: Pricing on its own page (pricing.html, with the free audit report and the guarantee card), before the plans moved onto Home
- `book-button-v1`: Home with the black Book button as the main action and the "Scroll to try a free search" bar, before the free search moved to the first screen
- `search-hero-v1`: Home with "Can customers find you online?", the free search and the workspace (dashboard) on the first screen, before the map and "From found to booked."
- `calendar-v1`: the two-step booking calendar that sent bookings through the email app, before booking on the page
- `booking-form-v1`: the booking form without a calendar, just before the two-step calendar was added
- `strideup-v1`: the first StrideUp site (the name before MarcoSEO), with the orange scroll pill under the workspace
- `common-grower-v1`: the last version named Common Grower, with the C and leaf logo
- `cursor-v1`: the free check as a search window, with a pointer that clicks through the example
- `remove-elements`: the booking page added, the "top spot" question removed, "bookings" in the opening line
- `tangerine-v1`: the Tangerine look, with booking buttons that scroll down Home
- `dark-v2`: the dark blue site just before the Tangerine look, with its source files
- `dark-v1`: the dark blue site, with the opening page that shrinks into the search
- `cream-v1`: the cream and amber site that came before it

## Trying something new

Work on a branch. Site changes pushed to `main` go live on their own.

## Booking emails and the Google Calendar

`google-calendar-booking.gs` is a small script that runs in the arush@marcoseo.com Google Workspace account. With it,
every booking goes into the Google Calendar with its own Google Meet link, the visitor gets a "You're booked" email
(no Google calendar invite), MarcoSEO gets an email, and times already busy in the calendar are hidden on the site.

The emails come from the Google account the script runs in. Run it in the arush@marcoseo.com Workspace account:
marcoseo.com's DNS in Vercel has Google's MX, SPF, DKIM and DMARC records.

The script needs the Gmail API service. Without it, emails go out through MailApp, and on this account Google drops those
when they are addressed outside marcoseo.com: they show in Sent but never arrive, with no bounce (tested 2026-12-28).
In Project Settings tick "Show appsscript.json", then in that file add the service
`{ "userSymbol": "Gmail", "serviceId": "gmail", "version": "v1" }` and these permissions, which let it send but not read mail:
`"oauthScopes": ["https://www.googleapis.com/auth/gmail.send", "https://www.googleapis.com/auth/script.send_mail", "https://www.googleapis.com/auth/calendar"]`.
Run testEmails once and click Allow BEFORE deploying a version with this, or bookings stop working until it is allowed.

Setting it up, once (signed in to Google as arush@marcoseo.com):

1. Open script.google.com and click New project. Name it "MarcoSEO bookings".
2. Delete what is in the editor, paste all of `google-calendar-booking.gs`, and save.
3. On the left, next to Services, click +, pick Google Calendar API, and click Add.
4. Click Deploy, New deployment, the gear, Web app. Set "Execute as" to Me and "Who has access" to Anyone. Click Deploy.
5. Click Authorize access and Allow. Google may say the app is not verified: click Advanced, then Go to MarcoSEO bookings.
6. Copy the Web app URL (it ends in `/exec`) and put it in `BOOK_URL` in `build.js`, then rebuild.

After changing the script later: Deploy, Manage deployments, the pencil, Version: New version, Deploy. The URL stays the same.
The days and times at the top of the script must match `BOOKING` at the top of `menu-and-forms.js`.
