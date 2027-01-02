# The guides' photos

Every cover on the Guides page is a real photo, and so are the four pictures in the video verification steps. None of them
is made by AI. All are free from Unsplash. The Unsplash License (https://unsplash.com/license, read 2026-12-30) allows
commercial use and changes, and does not ask for credit.

| Used for | Photographer | Photo |
|---|---|---|
| Not on Google Maps | Catherine Zaidova | https://unsplash.com/photos/l_bZ5BZKmJo |
| Video verification | mouad bouallayel | https://unsplash.com/photos/DwFvQ_WWx0c |
| Suspended profile | Bùi Hoàng Long | https://unsplash.com/photos/3wGP9A9V7ZY |
| Remove a review | Em Duallo | https://unsplash.com/photos/tQmu2rQUs3E |
| Missing reviews | Veronica Campoverde | https://unsplash.com/photos/W6NGECt_yE4 |
| ChatGPT | Gilles Lambert | https://unsplash.com/photos/pb_lF8VWaPU |
| SEO cost | Towfiqu barbhuiya | https://unsplash.com/photos/xkArbdUcUeE |
| Choose an SEO company | Amari Shutters | https://unsplash.com/photos/9h8Nhj8fy_E |
| How long SEO takes | Will Goodman | https://unsplash.com/photos/8Az4VGvI_rY |
| Do I need llms.txt | Unsplash archive | https://images.unsplash.com/photo-1568667256549-094345857637 |
| Schema markup | Unsplash archive | https://images.unsplash.com/photo-1450101499163-c8848c66ca85 |
| AI crawlers & robots.txt | Unsplash archive | https://images.unsplash.com/photo-1519973759984-cf5a6c557cd8 |
| Sample website SEO audit | Unsplash archive | https://images.unsplash.com/photo-1765867967050-30db3e7a3be8 |
| Video steps: street sign | Grayson neill | https://unsplash.com/photos/rNg1TyoCWsA |
| Video steps: van | Zhen Yao | https://unsplash.com/photos/e3X_0xDUE8E |
| Video steps: tools | Kevin Grieve | https://unsplash.com/photos/3CKZS3-o3XU |
| Video steps: invoice | Heather Green | https://unsplash.com/photos/DOkJvDeIGSM |

The people, shops and vans are strangers. Never write that they are clients or our team.

## What was changed

- Cropped, and given one color treatment so they look like one shoot: warm colors lean to tangerine, the rest drops to cool grey.
  So the shutter was blue, the seats were green with one red seat, and the eraser was red.
- Blurred: license plates, a car badge and the lettering on the parked van. A neighbor's sign beside the shop is cropped out.
- Nothing was added or painted in.

The seats are at a ballpark, and the single odd seat is a known one there. We use it only as a picture of one that stands out.

## Add a photo for a new guide

1. Find a photo with the Unsplash License. Skip the ones marked Unsplash+. Check for brands, plates and faces.
2. Add a line to `covers` in `make-pictures.mjs`, with the guide's file name, the photo's id and the crop.
3. Put `sharp` in any folder outside the project (`npm install sharp`), then run
   `node source/guide-photos/make-pictures.mjs <that folder>`. It prints each picture's size.
4. Add the guide to `COVERS` in `source/guide-art.js` with the height it printed, the plate color and the alt text.
5. Add the guide to `covers` in `share-pictures.mjs` and run it the same way. It makes the picture people see when the link is posted.
6. Add a row above, then run `node source/build.js`.
