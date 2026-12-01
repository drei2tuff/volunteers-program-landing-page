# WHYVOL008: Update Why Volunteer Cards, Autoplay & Chevron Controls

## Summary

Replace the 3 photo slides in the **Why Volunteer?** section (`#why-volunteer`) `.impact-slider` carousel with 4 coded SVG illustration cards (`01`–`04`) that directly answer *"Why Volunteer?"*, align the active card to the left of the viewport, add a `4000ms` autoplay controller, and upgrade the slider navigation buttons with frosted-glass chevron icons.

## Changes

- **HTML (`index.html`):**
  - Updated `.why-volunteer__visual-index` total counter from `03` to `04` and updated carousel/button `aria-label` attributes for the 4 reasons.
  - Replaced the 3 photo slides (9 DOM items) with 4 coded illustration cards duplicated across 3 sets (`12` total `.impact-slider__slide` items) for seamless infinite looping, each with a top-left icon badge, vector SVG illustration, `01`–`04` label, and the four core volunteer statements.
  - Replaced `&larr;` / `&rarr;` text entities in `.impact-slider__arrow--previous` and `.impact-slider__arrow--next` with inline rounded SVG chevron icons.
- **CSS (`styles.css`):**
  - Replaced `.impact-slider__image` with `.impact-slider__illustration`, `.impact-slider__badge`, `.impact-slider__art`, and four theme modifiers (`--lavender`, `--yellow`, `--peach`, `--mint`), plus responsive `aspect-ratio` rules across breakpoints.
  - Styled `.impact-slider__card` as an equal-height flex column with a flat, shadowless white card body and centered `01`–`04` `<figcaption>`.
  - Updated `.impact-slider__arrow` with frosted-glass styling (`backdrop-filter: blur(8px)`, `rgba(255, 255, 255, .72)`) and `18px` SVG sizing.
- **JavaScript (`app.js`):**
  - Parameterized `IMPACT_CARD_COUNT = 4` across `impactIndex`, `updateImpactStatus()`, and `moveImpactSlider()`, reading accessible status announcements from `<figcaption>`.
  - Updated `getImpactOffset()` to left-align the active card (`-impactSlides[index].offsetLeft`) and tuned `updateImpactCardStates()` opacity/scale/tilt (`1` active, `0.65` `next1`, `0.42` `next2`, `0.25` others).
  - Disabled the `impactCards` hover scale/`boxShadow` GSAP handler to keep cards flat.
  - Added a `4000ms` autoplay controller (`startImpactAutoplay`, `stopImpactAutoplay`, `resetImpactAutoplay`) that pauses on hover, focus, drag, offscreen scroll, and hidden tabs, resets on manual navigation, and respects `prefers-reduced-motion`.
  - Updated `impactArrows` GSAP hover/focus states (`setArrowState`) to transition smoothly from the frosted resting state.
- **Docs (`docs/why-volunteer-cards-spec.md`):**
  - Documented the specification and final implementation details under `WHYVOL008`.

## Validation

- `node --check app.js` (passed)
- `git diff --check` (passed)
