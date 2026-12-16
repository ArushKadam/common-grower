# Common Grower website

Three pages: index.html, pricing.html and answers.html. Plain HTML, CSS and JavaScript. No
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

Everything that moves is made in `main.js` and `style.css`. There are no videos
and no outside libraries. The site uses San Francisco on Apple
devices and Inter everywhere else. The closing section on Pricing and Answers uses
Playfair Display and Karla. The Google screens use Arial and Roboto so they look real. The only picture is the house on the example roofer's
website (`assets/img/oakridge.jpg`, `oakridge-tall.jpg` for phones, and the
cropped `roof-banner.jpg` in the content card). It is a
3D model rendered for this site, not a photo of a real home.

- On the home page the opening screen shrinks as you scroll and lands inside a
  search result.
- Headings, lines, chat bubbles and cards arrive with short, small movements as you reach
  them. The timings are in the "Motion" block of `style.css`.
- "Services" in the menu scrolls to the services section on the home page, from any page.
- The leads board at the top works by itself. Visitors can stop it with "Pause
  motion" at the bottom of the page.
- People who ask their device for less motion get a still version. So do very
  short screens.

## Client reviews

The reviews section has empty spots and shows only in the preview on your own
computer. To show it on the live site, replace the text in each spot with a real
review, then delete `hidden data-preview-only` from that section.

## Pricing page

`pricing.html` holds the free audit, the three plans and the guarantee. Prices are
plain text in that file. Each plan's button opens the contact form with the plan's
name already typed in.

## Good to know

- The screens (search, AI chat, map, texts, leads board, the roofer's website)
  are made-up examples. They all use one made-up roofer, "Oakridge Roofing Co.",
  with a
  made-up rating, phone number and customer quote. The search page also shows a
  made-up competitor, Summit Ridge Roofing. The review text on the Review systems
  card shows Google's G icon; it is the one real company logo on the site. The footer tells visitors these are examples.
- The chat and map cards are drawn to look like ChatGPT and Google Maps. They do
  not use either company's logo, and the map shows a made-up town.
- The logo files are in `assets/img/`.
