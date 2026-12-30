# The hood on the ceramic coating page

The top of `ceramic-coating-marketing.html` shows a car hood with water on it. The upper right half is shown as coated, the
lower left half as bare paint. Visitors hose it and blow it dry. All the water is cut from two real photos and moved around.
None of it is drawn or made by AI.

## The photos

Both are free from Unsplash. The Unsplash License (https://unsplash.com/license, read 2026-12-30) allows commercial use and
changes, and does not ask for credit.

1. The hood and the round beads: "Water droplets on a metallic gray car hood" by Vitalii Abakumov
   https://unsplash.com/photos/water-droplets-on-a-metallic-gray-car-hood-tbHzrVqZzbA
2. The flat water: "Vintage car's hood covered in glistening raindrops" by atelierbyvineeth
   https://unsplash.com/photos/vintage-cars-hood-covered-in-glistening-raindrops-jgx8u0F4F0A

We do not know what was on either car's paint. That is why the page calls it an example and not a product test. Keep that line.

## What was changed

- Photo 1 was cropped and toned a little darker. The beads were lifted off to make a dry hood.
- Photo 2 was mirrored so its light matches, softened, and lowered in contrast. Only its water is used, on the bare half.
- When water moves, each bead or patch keeps its own photo pixels. Beads that join take the look of a bigger bead from photo 1.

## Making the pictures again

Download both originals, and put `sharp` and `puppeteer-core` in any folder outside the project (`npm install sharp puppeteer-core`).

    node source/coating-photo/make-pictures.mjs <photo 1> <photo 2> <folder with sharp> <folder for check pictures>
    node source/coating-photo/make-dried.mjs http://localhost:4173 <the same folder> <path to chrome.exe>

The first makes `wet`, `dry` and `beads.js` in `website/assets/coating/`. The second needs the preview running, and makes
`dried`, the still that shows after "Blow it dry" when the moving water is off.
Then run `node source/build.js`.

- `website/assets/coating/water.js`: how the water moves
- `source/coating-hood.js`: the words, the buttons and what starts it
- `source/9-coating-hood.css`: how it looks
