# The 3D car on ppf-marketing.html

- `car.js`: the car, the lights, the film and how it moves. `VIEWS` at the top sets where the film stops for each package
- `prepare-model.mjs`: makes the small `car.glb` and `shadow.webp` from the original model
- `prepare-light.mjs`: makes `studio.webp`, the photo studio the paint reflects
- `take-pictures.mjs`: takes the still pictures shown before the 3D car loads. Run it after any change to how the car looks

The page works without any of this running: visitors get the finished files in `website/assets/car/`.
Where the model comes from and its license: `website/assets/car/credits.txt`. Keep that link on the page, the license asks for it.

## Changing it

These tools are not part of the site, so put them in a folder outside it. Copy the files there, then:

    npm i three@0.188 three-mesh-bvh @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions meshoptimizer sharp esbuild playwright-core
    npx esbuild car.js --bundle --minify --format=esm --target=es2020 --legal-comments=eof --outfile=<site>/website/assets/car/car.js
    node take-pictures.mjs <site>/website

Only when the model itself changes (get `CarConcept.glb` from the link in `credits.txt`):

    node prepare-model.mjs CarConcept.glb <site>/website/assets/car model
    node prepare-model.mjs CarConcept.glb <site>/website/assets/car shadow

Only when the studio light changes (get the 1K HDR from the link in `credits.txt`):

    node prepare-light.mjs studio_small_09_1k.hdr <site>/website/assets/car
