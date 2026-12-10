# WELCOMECAROUSEL009: Align Welcome Carousel with Why Volunteer Slider

## Summary

Update the Welcome section carousel (`.welcome-carousel`) to match the layout, card proportions, responsiveness, hover lift, floating `DRAG` cursor, top counter header, bottom `"Drag to explore"` hint, chevron controls, and `4000ms` autoplay behavior of the Why Volunteer section slider (`.impact-slider`).

## Changes

- **Markup (`index.html`)**:
  - Add `.welcome-carousel__heading` above `.welcome-carousel__viewport` with `"Volunteer Moments"` on the left and the `01 — 03` counter (`.welcome-carousel__index`) on the right.
  - Add `relative` positioning and `<span class="welcome-carousel__cursor" aria-hidden="true">DRAG</span>` inside `.welcome-carousel__viewport`.
  - Remove `<figcaption>` descriptions from all `.welcome-carousel__card` slides.
  - Replace the bottom counter with `<span class="welcome-carousel__hint" aria-hidden="true">Drag to explore</span>` and update `.welcome-carousel__arrow` buttons to inline chevron SVGs.
- **Styles (`styles.css`)**:
  - Match `.welcome__content`, `.welcome__copy`, and `.welcome__gallery` grid, gap, rightward bleed (`translateX`), and responsive breakpoints (`>= 1344px`, `1001px – 1343px`, `<= 1000px`, `<= 700px`, `max-height: 650px`) to `#why-volunteer`.
  - Style `.welcome-carousel__heading`, `.welcome-carousel__index`, `.welcome-carousel__cursor`, `.welcome-carousel__hint`, and `.welcome-carousel__arrow` to match `.impact-slider*`.
  - Comment out `.welcome-carousel__card` `box-shadow` and use taller portrait image aspect ratios (`.73` desktop, `.82` tablet/`1001–1343px`, `.95` mobile, `.88` short viewports) to match the `#why-volunteer` card height.
- **Behavior (`app.js`)**:
  - Left-align the active slide (`-welcomeSlides[index].offsetLeft`) and update `setWelcomeCardStates()` for progressive right-hand depth (`next1` / `next2`).
  - Add GSAP card hover lift (`scale: 1.035`, with `boxShadow` commented out), floating `DRAG` cursor tracking, shared `bindCarouselArrowStates()` hover/focus animations, staggered ScrollTrigger entrance reveal (`enterWelcome()`), and ScrollTrigger-gated `4000ms` autoplay (pausing on hover, focus, drag, and hidden tab).
- **Documentation**:
  - Add `docs/WELCOMECAROUSEL009-welcome-carousel-parity-spec.md`.

## Validation

- `node --check app.js`
- `git diff --check`
