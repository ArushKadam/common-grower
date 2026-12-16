# Common Grower website

Three pages: index.html, services.html and answers.html. Plain HTML, CSS and JavaScript. No
build step.

## Replace before publishing

These are placeholders, not real details:

- **Email:** `hello@commongrower.example`, in `index.html` (two places) and at
  the top of `main.js`. Booking requests go to the address in `main.js`.
- **Phone:** (555) 555-0100, in `index.html`.
- **Service area and hours:** in the contact section of `index.html`.
- **`og:image` and `og:url`:** need the full live address, on all three pages.

## Where a booking request goes

The form does not send anything by itself and nothing is stored. It opens the
visitor's own email app with the request filled in, and they press send. Until
the placeholder email is replaced, requests will not reach anyone.

If you get a booking link, point the "Book a free consultation" buttons at it instead.

## The free check

The visitor types a service and a town and gets three ready-made searches to
open on Google, Yelp and ChatGPT. Nothing is sent to you or stored. It does not
score anyone; the visitor looks for their own name. If they then press "Book a
free consultation", the message box is filled in for them.

## The trip down the dandelion

All three pages travel from above the clouds to the soil. `journey.js` draws the
stalk, leaves, seeds and clouds behind the words, using the pictures in
`assets/trip/`. The words, links and forms are normal page content in
`index.html`, `services.html` and `answers.html`, so you can edit them there.

- Smooth scrolling uses a small library called Lenis, loaded from the web. If
  it does not load, the page still scrolls normally.
- People who ask their device for less motion get a still version. Everyone
  else can use "Pause motion" at the bottom of the page.

## Client reviews

The reviews section has empty spots and shows only in the preview on your own
computer. To show it on the live site, replace the text in each spot with a real
review, then delete `hidden data-preview-only` from that section.

## Good to know

- The screens on the Services page (search, AI chat, map, texts, dashboard) are
  made-up examples. They say "Your Business" and show no real client or result.
- The logo files are in `assets/img/`.
