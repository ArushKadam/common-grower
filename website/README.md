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

## The moving parts

Everything that moves is made in `main.js` and `style.css`. There are no
pictures or videos to load and no outside libraries.

- On the home page the opening screen shrinks as you scroll and lands inside a
  search result.
- The leads board at the top works by itself. Visitors can stop it with "Pause
  motion" at the bottom of the page.
- People who ask their device for less motion get a still version. So do very
  short screens.

## Client reviews

The reviews section has empty spots and shows only in the preview on your own
computer. To show it on the live site, replace the text in each spot with a real
review, then delete `hidden data-preview-only` from that section.

## Good to know

- The screens (search, AI chat, map, texts, leads board, the roofer's website)
  are made-up examples. They say "Your Business" and show no real client or result.
- The logo files are in `assets/img/`.
