# PALAROCTA008: Center & Resize Palaro CTA Button + Pause Hero Autoplay on Hover

## Summary

Update the `.palaro-cta` button placement and sizing on the first hero carousel slide (`assets/palaro-banner.png`) so it is horizontally centered and prominently sized across all viewports, and add pause-on-hover behavior to the hero banner (`.hero`) so carousel autoplay pauses while hovering and resumes on pointer leave.

## Changes

- Center `.palaro-cta` horizontally in `styles.css` (`left: 50%; transform: translate(-50%, -50%)`) with `top: 66%` on desktop, `top: 64%` at `<= 900px`, and `top: 60%` at `<= 700px` so it sits cleanly below the "PALARONG PAMBANSA 2027" headline and above `.hero-carousel__controls`.
- Increase `.palaro-cta` visibility with `font-size: clamp(13px, 1.75vw, 24px)`, `padding: clamp(10px, 1.35vw, 20px) clamp(24px, 3.4vw, 52px)`, and `max-width: calc(100% - 32px)`.
- Update `.palaro-cta:hover` to `transform: translate(-50%, calc(-50% - 2px))` so the hover lift preserves horizontal centering.
- Add `heroBanner` (`heroCarousel.closest(".hero") || heroCarousel`) and `heroHovered` state in `app.js`, pausing autoplay on `pointerenter` (`stopHeroAutoplay()`) and resuming on `pointerleave` (`scheduleHeroAutoplay()`), while respecting `heroFocused` and `document.hidden`.
- Document the updated placement, sizing, and pause-on-hover specification in `docs/PALAROCTA008-palaro-cta-center-size-spec.md` without modifying `docs/PALAROCTA007-palaro-cta-button-spec.md`.

## Validation

- `node --check app.js`
- `git diff --check`
- `git status -s` confirmed `docs/PALAROCTA007-palaro-cta-button-spec.md` is unmodified and only `styles.css`, `app.js`, and the new `PALAROCTA008` docs are changed/added.
