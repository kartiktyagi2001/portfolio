# Work page designs, saved for later

Made for `/work` in December 2026. The letter and the thread were picked, these three weren't.

- **planet** (the favourite, reuse this one): the pixel man walks around a small purple planet as you scroll, stopping at a pixel icon for each item. Best for a short list that deserves one screen each, such as books or life outside work. `planet.tsx`
- **trail**: he hops down a vertical purple line, the item he's on lights up. `trail.tsx`
- **headlines**: big titles only, click one and the arc draws under it while he explains. `headlines.tsx`

To run them, copy this folder to `src/app/work/trials` and open `/work/trials` (keys 1 to 3 switch). They read their text from `experienceItems[0].moments` in `src/components/items.tsx`, and share `shared.tsx`. The animations are in the `css` string in `trials.tsx`. Delete the copy before deploying.
