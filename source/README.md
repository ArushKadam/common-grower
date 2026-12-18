# Source files

The pages in `website/` are made from the files in this folder.

- `build.js`: all the words, pages and example screens
- `1-base.css`, `2-screens.css`, `3-motion-and-phones.css`: joined into `website/style.css`
- `menu-and-forms.js`, `motion.js`: joined into `website/main.js`

Edit here, not in `website/`, then run `node source/build.js` from the project folder. It
rewrites the four pages, `style.css` and `main.js`. Pictures, `website/README.md` and
`copy/brand-kit.md` are edited by hand.

The pages ask for `style.css?v=...` and `main.js?v=...`. The build changes those letters whenever the
file changes, so visitors get the new file right after an update.

## Saved versions

- `calendar-v1`: the two-step booking calendar that sent bookings through the email app, before booking on the page
- `booking-form-v1`: the booking form without a calendar, just before the two-step calendar was added
- `strideup-v1`: the first StrideUp site, with the orange scroll pill under the workspace
- `common-grower-v1`: the last version named Common Grower, with the C and leaf logo
- `cursor-v1`: the free check as a search window, with a pointer that clicks through the example
- `remove-elements`: the booking page added, the "top spot" question removed, "bookings" in the opening line
- `tangerine-v1`: the Tangerine look, with booking buttons that scroll down Home
- `dark-v2`: the dark blue site just before the Tangerine look, with its source files
- `dark-v1`: the dark blue site, with the opening page that shrinks into the search
- `cream-v1`: the cream and amber site that came before it

## Trying something new

Work on a branch. Site changes pushed to `main` go live on their own.
