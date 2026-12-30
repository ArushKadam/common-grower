# The wrapped car on ppf-marketing.html

A real photo of a real car. The film is added to it, so the shape, the reflections and the shop floor are all real.

- `outlines.mjs`: where every panel is in the photo, traced by hand, and where a partial front stops
- `make-pictures.mjs`: cleans the photo and makes the pictures in `website/assets/car/`
- `website/assets/car/film.js`: lays the film over the photo in the browser

Without WebGL, or with reduced motion or data saving on, visitors get still pictures of the same three packages.

## The photo

"24 Porsche Taycan GTS" by HJUdall, Wikimedia Commons, taken 2025-03-20
https://commons.wikimedia.org/wiki/File:24_Porsche_Taycan_GTS.jpg
License: CC0 1.0, public domain. Free for business use and for changes, no credit needed. Checked 2026-12-30.
https://creativecommons.org/publicdomain/zero/1.0/

Changed: badges, lettering, a windscreen sticker and a reflected tag removed, red brakes made grey, wall and part of the floor faded into the page, film added.
CC0 covers the photo, not the car maker's name or logo. Keep both off the page.

## Changing it

Download the full size photo (4128 x 3096) and put `sharp` in a folder outside the site (`npm i sharp`), then:

    node source/ppf-photo/make-pictures.mjs <photo.jpg> <that folder>
