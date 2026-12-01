# Why Volunteer Cards & Autoplay Slider Specification

**SLUG:** `WHYVOL008`  
**Status:** Implemented  
**Target Files:** `index.html`, `styles.css`, `app.js`

---

## Goal

Update the **Why Volunteer?** section (`#why-volunteer`) `.impact-slider` carousel from **3 photo slides** to **4 coded illustration cards** that directly answer *"Why Volunteer?"*, matching the 4-card visual design (pastel header, top-left icon badge, clean vector SVG illustration, and white text footer with `01`–`04` numbering), and add smooth **autoplay** with pause-on-interaction support.

---

## Scope & Changes Overview

1. **HTML (`index.html`, `#why-volunteer` section):**
   - Preserve the 2-column `.why-volunteer__layout`, `.why-volunteer__copy`, `.why-volunteer__visual-heading`, and `.impact-slider__footer` structure.
   - Update `.why-volunteer__visual-index` total counter from `03` to `04`.
   - Replace the 3 photo slides (9 total DOM `.impact-slider__slide` items) with the **4 coded cards** duplicated across 3 sets (`12` total DOM `.impact-slider__slide` items: indices `0–3` leading clone, `4–7` active set, `8–11` trailing clone) for seamless infinite looping.
   - Update `aria-label` on `.impact-slider` from `"Volunteer impact photos"` to `"Why volunteer reasons"` and arrow `aria-label`s to `"Previous reason"` / `"Next reason"`.

2. **CSS (`styles.css`, `.impact-slider` styles):**
   - Replace `.impact-slider__image` photo styling with `.impact-slider__illustration` (pastel header container with `aspect-ratio` matching the card proportions, centered main SVG, and top-left `.impact-slider__badge` icon chip).
   - Add per-card color theme modifiers (`--lavender`, `--yellow`, `--peach`, `--mint`) for the pastel header background, main SVG fill, and badge icon accent.
   - Remove the drop `box-shadow` from `.impact-slider__card` for a clean, flat card appearance.
   - Update `.impact-slider__card figcaption` to stack/align the `01`–`04` index label cleanly with the multi-line statement on a crisp white card body (`#ffffff`), keeping consistent card height across all 4 slides.

3. **JavaScript (`app.js`, `#why-volunteer` / `.impact-slider` controller):**
   - Parameterize `IMPACT_CARD_COUNT = 4` (replacing hardcoded `3` in `impactIndex`, `updateImpactStatus()`, and `moveImpactSlider()`).
   - Read accessible status announcements from the card's `<figcaption>` text (since cards now use inline SVGs rather than `<img alt>`).
   - Disable the `impactCards` hover scale/glow `boxShadow` GSAP handler to keep cards flat.
   - Add an **autoplay controller** that advances the slider (`moveImpactSlider(1)`) on a steady interval (`4000ms`) using the existing GSAP slide & 3D tilt transition.
   - Pause/resume autoplay cleanly on section visibility (`enterStory` / `leaveStory`), hover/focus (`pointerenter` / `pointerleave`, `focusin` / `focusout`), pointer drag, and `document.visibilitychange`; reset the timer on manual arrow/keyboard/drag navigation; and disable autoplay when `prefers-reduced-motion: reduce` is enabled.

---

## Card Content & Visual Tokens

| Card | Index | Theme Modifier | Header Tint | Top-Left Badge & Main SVG | Card Statement (`<figcaption>`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `01` | `--lavender` | `#EAE4FF` | Raised hand (blue badge `#3B5BDB`, lavender SVG `#9D6BFF`) | Promote social awareness and civic engagement through volunteerism and Bayanihan |
| 2 | `02` | `--yellow` | `#FFEFA8` | Megaphone (amber badge `#E67700`, orange SVG `#D96B14`) | Empower citizens to participate in community decision-making and development |
| 3 | `03` | `--peach` | `#FFDCD5` | 3-person group (coral badge `#E03131`, orange SVG `#EC7D24`) | Bring together volunteers from different backgrounds, ages, and sectors |
| 4 | `04` | `--mint` | `#CFF5DF` | Handshake (green badge `#12944B`, green SVG `#0B9E4B`) | Foster meaningful collaboration between the QC LGU and QCitizens |

---

## Detailed Behavior

### 1. Card Structure (Per `.impact-slider__card`)
```html
<figure class="impact-slider__slide">
  <div class="impact-slider__card impact-slider__card--lavender">
    <div class="impact-slider__illustration" aria-hidden="true">
      <span class="impact-slider__badge"><!-- small outline SVG icon --></span>
      <!-- centered vector SVG illustration -->
    </div>
    <figcaption>
      <span>01</span>
      Promote social awareness and civic engagement through volunteerism and Bayanihan
    </figcaption>
  </div>
</figure>
```
- Leading (`0–3`) and trailing (`8–11`) clone slides retain `aria-hidden="true"`.
- Equal-height flex layout on `.impact-slider__card` (`height: 100%`, `display: flex`, `flex-direction: column`) ensures all 4 cards align evenly regardless of caption line wrapping.

### 2. Infinite Loop & Counter Math (`app.js`)
- `const IMPACT_CARD_COUNT = 4;`
- Initial `impactIndex = IMPACT_CARD_COUNT;` (`4`, pointing to Card `01` in the middle set).
- `getImpactOffset(index)` left-aligns the active card (`-impactSlides[index].offsetLeft`) so the active card sits on the left of the viewport with upcoming cards trailing to the right.
- `updateImpactCardStates()` highlights the leftmost active card (`scale: 1`, `opacity: 1`, `rotationY: 0`) and steps down the trailing cards (`next1`: `scale: 0.96`, `opacity: 0.65`, `rotationY: -3`; `next2`: `scale: 0.92`, `opacity: 0.42`, `rotationY: -5`; others: `opacity: 0.25`).
- `moveImpactSlider(direction)`:
  - If `destination < IMPACT_CARD_COUNT` (`< 4`): animate to `IMPACT_CARD_COUNT - 1` (`3`), then silently jump to `IMPACT_CARD_COUNT * 2 - 1` (`7`).
  - If `destination > IMPACT_CARD_COUNT * 2 - 1` (`> 7`): animate to `IMPACT_CARD_COUNT * 2` (`8`), then silently jump to `IMPACT_CARD_COUNT` (`4`).
- `updateImpactStatus()`:
  - `cardIndex = ((impactIndex - IMPACT_CARD_COUNT) % IMPACT_CARD_COUNT + IMPACT_CARD_COUNT) % IMPACT_CARD_COUNT`
  - Updates `.why-volunteer__visual-index span` to `0${cardIndex + 1}` (`01`–`04`).
  - Announces `"Reason ${cardIndex + 1} of 4: ${captionText}"` in `.impact-slider__status`.

### 3. Autoplay Behavior (`app.js`)
- **Interval:** `4000ms` between automatic transitions (`moveImpactSlider(1)`), reusing the existing `.78s` `power3.inOut` GSAP track slide + active/adjacent card scale & `rotationY` transition.
- **Lifecycle & Pause Conditions:**
  - Starts/resumes when `#why-volunteer` enters the viewport (`enterStory()`) and `reduceMotion` is `false`.
  - Pauses when `#why-volunteer` leaves the viewport (`leaveStory()`), when the tab is hidden (`visibilitychange`), while dragging (`pointerdown` → `finishImpactDrag`), or while hovering/focusing inside `.impact-slider`.
  - Resets the `4000ms` countdown whenever the user manually clicks Next/Previous, presses `ArrowLeft`/`ArrowRight`, or completes a swipe/drag so autoplay never fights user input.

---

## Verification Plan

1. **Visual & Responsive Check:** Inspect `#why-volunteer` on desktop (`>= 1344px`), tablet (`1001px–1343px`), and mobile (`<= 1000px`) to confirm all 4 cards have crisp SVGs, balanced pastel headers, readable `01`–`04` captions, and equal card heights.
2. **Carousel & Loop Check:** Click Next/Previous, drag, and use `ArrowLeft`/`ArrowRight` across all 4 cards (`01` → `04` → `01` and `01` → `04`) to verify seamless infinite looping and accurate `01 — 04` counter updates.
3. **Autoplay Check:** Confirm cards auto-advance smoothly every ~4s when `#why-volunteer` is visible, pause on hover/focus/drag/offscreen, and respect `prefers-reduced-motion: reduce`.
