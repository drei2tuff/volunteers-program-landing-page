# Welcome Carousel — Why Volunteer Slider Parity Spec

**SLUG:** `WELCOMECAROUSEL009`  
**Status:** Implemented  
**Reference:** Why Volunteer section slider (`.impact-slider` & `.why-volunteer__visual-heading`)  
**Page:** Bayanihang QC landing page  
**Target section:** Welcome section — `.welcome-carousel`  
**Target files:** `index.html`, `styles.css`, `app.js`

---

## Goal

1. Align the Welcome section carousel (`.welcome-carousel`) with the Why Volunteer section slider (`.impact-slider`) so both share the same card height, left-aligned active slide, progressive right-hand card depth, hover lift/glow, floating `DRAG` cursor, and SVG chevron arrows.
2. Move the carousel counter into a top header bar (`Volunteer Moments` + `01 — 03`) and place `"Drag to explore"` in the bottom footer alongside the chevron controls.
3. Add ScrollTrigger-gated `4000ms` autoplay with pause on hover, focus, drag, and hidden tab.

---

## Scope

- **Modified:**
  - `index.html`: Added `.welcome-carousel__heading` above the viewport, added `.welcome-carousel__cursor` inside `.welcome-carousel__viewport.relative`, removed `<figcaption>` descriptions from `.welcome-carousel__card` slides, replaced the bottom counter with `.welcome-carousel__hint` (`Drag to explore`), and replaced `&larr;` / `&rarr;` with inline chevron SVGs.
  - `styles.css`: Matched `.welcome__content`, `.welcome__copy`, and `.welcome__gallery` grid/width/bleed-out layout to `.why-volunteer__layout` across breakpoints; added `.welcome-carousel__heading`, `.welcome-carousel__index`, `.welcome-carousel__cursor`, and `.welcome-carousel__hint`; commented out `.welcome-carousel__card` `box-shadow`; matched card height (`aspect-ratio: .73` desktop, `.82` tablet/`1001–1343px`, `.95` mobile, `.88` short viewports) and `.welcome-carousel__arrow` styles to `.impact-slider*`.
  - `app.js`: Updated `getWelcomeOffset()` to left-align the active slide, updated `setWelcomeCardStates()` for right-side depth, added card hover GSAP lift (`scale: 1.035`, with `boxShadow` commented out), floating `DRAG` cursor tracking, shared `bindCarouselArrowStates()`, and `4000ms` ScrollTrigger-gated autoplay.
- **Unchanged:** Slide count (`01`–`03`), duplicate loop-buffer slides, image assets (`assets/a3e50.png`, `assets/af4fd.png`, `assets/089d3.png`), `45px` drag threshold, keyboard `ArrowLeft` / `ArrowRight` support, and `prefers-reduced-motion` safety.

---

## Layout, Counter & Controls

### Top Header & Bottom Footer (`index.html`)

- **Top header (`.welcome-carousel__heading`)**: Displays `Volunteer Moments` on the left and `<span>01</span><i></i><span>03</span>` (`.welcome-carousel__index`) on the right with a `34px × 1px` `#f8782e` divider line. Hidden on `<= 700px` mobile viewports.
- **Bottom footer (`.welcome-carousel__footer`)**: Displays `Drag to explore` (`.welcome-carousel__hint`) on the left and the `.welcome-carousel__arrow` chevron buttons on the right.

```html
<div class="welcome-carousel" role="region" aria-label="Bayanihang QC volunteer photos">
  <div class="welcome-carousel__heading">
    <span>Volunteer Moments</span>
    <span class="welcome-carousel__index"><span>01</span><i></i><span>03</span></span>
  </div>
  <div class="welcome-carousel__viewport relative" tabindex="0" aria-label="Drag or use the arrow buttons to browse photos">
    <div class="welcome-carousel__track">
      <!-- 9 slides (3 leading clones, 3 active, 3 trailing clones) -->
    </div>
    <span class="welcome-carousel__cursor" aria-hidden="true">DRAG</span>
  </div>
  <div class="welcome-carousel__footer">
    <p class="sr-only welcome-carousel__status" aria-live="polite"></p>
    <span class="welcome-carousel__hint" aria-hidden="true">Drag to explore</span>
    <div class="welcome-carousel__controls">
      <button class="welcome-carousel__arrow welcome-carousel__arrow--previous" type="button" aria-label="Previous volunteer photo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button class="welcome-carousel__arrow welcome-carousel__arrow--next" type="button" aria-label="Next volunteer photo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
  </div>
</div>
```

---

## Card Height, Width & Styling (`styles.css`)

- `.welcome__content`, `.welcome__copy`, and `.welcome__gallery` match `.why-volunteer__layout`, `.why-volunteer__copy`, and `.why-volunteer__visual` (`grid-template-columns: minmax(0, .32fr) minmax(0, 1.70fr)`, `320px` gap at `>= 1344px`, `340px` at `max-height: 650px`, and rightward `translateX` bleed).
- `.welcome-carousel__card` has no `<figcaption>` and its `box-shadow` is commented out, matching the shadowless card treatment in `.impact-slider__card`.
- `.welcome-carousel__card img` uses taller portrait aspect ratios (`.73` desktop, `.82` tablet/`1001–1343px`, `.95` mobile, `.88` short viewports) so image-only cards match the full height of `#why-volunteer` cards.
- `.welcome-carousel__arrow` uses `44px × 44px` (`38px × 38px` on `<= 700px`), `rgba(255, 255, 255, .72)` frosted background with `backdrop-filter: blur(8px)`, and `18px × 18px` chevron SVGs.

---

## Responsiveness

| Breakpoint | Layout / `.welcome-carousel__heading` | Image `aspect-ratio` | `DRAG` cursor | Arrow size |
| :--- | :--- | :--- | :--- | :--- |
| `<= 700px` (Mobile) | 1 col, `78%` slide basis, heading hidden | `0.95` | Hidden | `38px × 38px` |
| `701px – 1000px` (Tablet) | 1 col, `44%` slide basis, heading visible | `0.82` | Visible (`84px`) | `44px × 44px` |
| `1001px – 1343px` | `.85fr / 1.15fr` grid, no bleed, heading visible | `0.82` | Visible (`84px`) | `44px × 44px` |
| `>= 1344px` (Desktop) | `320px` gap, `460px` copy, rightward bleed, heading visible | `0.73` | Visible (`84px`) | `44px × 44px` |
| `max-height: 650px` (`>= 701px`) | `10px` heading bottom margin (`340px` gap at `>= 1344px`) | `0.88` | Visible (`84px`) | `44px × 44px` |

---

## Interactive Behavior (`app.js`)

### Left-Aligned Offset & Card Depth

```js
function getWelcomeOffset(index) {
  return -welcomeSlides[index].offsetLeft;
}

function setWelcomeCardStates(animate = false) {
  welcomeSlides.forEach((slide, index) => {
    const active = index === welcomeIndex;
    const next1 = index === welcomeIndex + 1;
    const next2 = index === welcomeIndex + 2;
    const options = {
      scale: active ? 1 : next1 ? .96 : .92,
      rotationY: active ? 0 : next1 ? -3 : next2 ? -5 : 0,
      opacity: active ? 1 : next1 ? .65 : next2 ? .42 : .25,
      duration: animate && !reduceMotion ? .48 : 0,
      ease: "power3.out",
      overwrite: "auto",
    };
    if (animate && !reduceMotion) gsap.to(slide, options);
    else gsap.set(slide, options);
  });
}
```

### Hover Effects, Floating `DRAG` Cursor & Autoplay

- **Card hover**: When `!reduceMotion`, `pointerenter` animates `.welcome-carousel__card` to `scale: 1.035` and `pointerleave` restores `scale: 1` (`boxShadow` is commented out).
- **Floating `DRAG` cursor**: Tracks `pointermove` inside `.welcome-carousel__viewport` when `event.pointerType === "mouse" && finePointer` and fades out on `pointerleave`.
- **Chevron arrows**: Shared `bindCarouselArrowStates()` animates hover/focus states (`scale: 1.06`, `#064a9b` fill, `#fff` icon) for both `.welcome-carousel__arrow` and `.impact-slider__arrow`.
- **Autoplay (`4000ms`) & Scroll Reveal**: Controlled via `ScrollTrigger` on `.welcome` (`enterWelcome()` / `leaveWelcome()`); plays a staggered GSAP intro timeline on first entry (copy, `.welcome-carousel__heading`, staggered `.welcome-carousel__slide` cards, and `.welcome-carousel__footer`), then starts `4000ms` autoplay and pauses on `pointerenter`, `focusin`, `pointerdown`, and `document.hidden`, resetting after manual navigation.

> [!NOTE]
> `finePointer` is declared once above `.welcome-carousel` and shared with `#why-volunteer` (`impactSlider`) to avoid duplicate media-query checks.

---

## Acceptance Criteria

- [x] `.welcome-carousel__heading` displays `Volunteer Moments` on the left and `01 — 03` counter on the right above the carousel.
- [x] Active slide starts flush-left (`-welcomeSlides[index].offsetLeft`) with cascading `next1` / `next2` depth states on the right.
- [x] Card height, width, and responsive breakpoints match `#why-volunteer` across desktop, tablet, mobile, and short-viewport breakpoints, with `<figcaption>` and card `box-shadow` removed.
- [x] Card hover lift (`scale: 1.035` without shadow), floating `DRAG` cursor, drag-to-slide (`45px` threshold), and SVG chevron arrows match `#why-volunteer`.
- [x] `Drag to explore` renders in `.welcome-carousel__footer` on the left of the chevron controls.
- [x] `4000ms` autoplay runs while `.welcome` is in view and pauses on hover, focus, drag, and hidden tab.
- [x] `prefers-reduced-motion: reduce` disables animations and autoplay while preserving manual navigation.
