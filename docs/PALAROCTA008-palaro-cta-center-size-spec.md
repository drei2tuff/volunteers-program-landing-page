# Palarong Pambansa 2027 CTA Button — Center Placement & Size + Pause On Hover Spec

**SLUG:** `PALAROCTA008`  
**Status:** Implemented  
**Supersedes (Placement & Size):** `PALAROCTA007` ([PALAROCTA007-palaro-cta-button-spec.md](./PALAROCTA007-palaro-cta-button-spec.md))  
**Page:** Bayanihang QC landing page  
**Target section:** Hero carousel — slide 1 (`assets/palaro-banner.png`) & `.hero` banner container  
**Target files:** `styles.css`, `app.js` *(no changes to `index.html` or `coming-soon.html`)*

---

## Goal

1. Update the placement and size of the existing `.palaro-cta` button on hero carousel slide 1 (`assets/palaro-banner.png`) so that it is horizontally centered in the section and noticeably larger for high visibility across all screen sizes.
2. Add **pause-on-hover** behavior to the hero banner (`.hero`) so carousel autoplay pauses while the user hovers over the banner and resumes when the pointer leaves.

---

## Scope

- **Modified:**
  - `styles.css`: Placement (`top`, `left`, `transform`, `max-width`) and size (`font-size`, `padding`) of `.palaro-cta`.
  - `app.js`: Hero carousel autoplay pause/resume on hover over the hero banner (`.hero`).
- **Unchanged from `PALAROCTA007`:** DOM structure, button markup/label in `index.html`, link destination (`coming-soon.html`), color palette (`#c8102e` background, `#fff` text), pill border-radius (`999px`), slide visibility behavior, focus ring, and `prefers-reduced-motion` behavior.

---

## Placement & Sizing

### Horizontal & Vertical Centering

- Horizontally centered with `left: 50%` and `transform: translate(-50%, -50%)`.
- Vertically positioned below the **"PALARONG PAMBANSA 2027"** headline on `assets/palaro-banner.png` and above `.hero-carousel__controls` so neither text nor controls are overlapped.
- `max-width: calc(100% - 32px)` prevents edge clipping on narrow viewports.

### Typography & Padding

- **Font size:** `clamp(13px, 1.75vw, 24px)` — scales proportionally with the 16:9 hero banner while keeping the label prominent on both mobile (`>= 13px`) and large desktop (`24px`).
- **Padding:** `clamp(10px, 1.35vw, 20px) clamp(24px, 3.4vw, 52px)`.

### CSS (`styles.css`)

```css
.palaro-cta {
  position: absolute;
  top: 66%;
  left: 50%;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: calc(100% - 32px);
  padding: clamp(10px, 1.35vw, 20px) clamp(24px, 3.4vw, 52px);
  background: #c8102e;
  color: #fff;
  font-size: clamp(13px, 1.75vw, 24px);
  font-weight: 700;
  letter-spacing: 0.02em;
  text-decoration: none;
  border-radius: 999px;
  white-space: nowrap;
  transform: translate(-50%, -50%);
  transition: transform .18s ease, filter .18s ease;
}

@media (max-width: 900px) {
  .palaro-cta {
    top: 64%;
  }
}

@media (max-width: 700px) {
  .palaro-cta {
    top: 60%;
  }
}

@media (hover: hover) and (pointer: fine) {
  .palaro-cta:hover {
    transform: translate(-50%, calc(-50% - 2px));
    filter: brightness(1.12);
  }
}
```

> [!IMPORTANT]
> `.palaro-cta:hover` retains `translate(-50%, ...)` so the upward hover lift does not overwrite horizontal centering.

---

## Responsiveness

| Breakpoint | `top` | `left` | Approx button size |
| :--- | :--- | :--- | :--- |
| `<= 700px` (Mobile) | `60%` | `50%` | `13px font, ~10px/24px padding` |
| `701px – 900px` (Tablet) | `64%` | `50%` | `13px–15.75px font, ~10px–12px / 24px–31px padding` |
| `> 900px` (Desktop) | `66%` | `50%` | `15.75px–24px font, ~12px–20px / 31px–52px padding` |

---

## Pause on Hover (Hero Banner Autoplay)

### Behavior

- When the user hovers anywhere over the hero banner (`.hero` / `#home`), hero carousel autoplay **pauses** immediately (`stopHeroAutoplay()`).
- When the pointer leaves the hero banner, autoplay **resumes** (`scheduleHeroAutoplay()`), unless paused by keyboard focus (`heroFocused`) or a hidden tab (`document.hidden`).
- Clicking carousel controls (previous, next, or pagination dots) while hovering still updates the slide, and autoplay remains paused until the pointer leaves the hero banner.

### JS (`app.js`)

Follows the existing `impactSlider` `pointerenter` / `pointerleave` pattern in `app.js`:

```js
const heroBanner = heroCarousel.closest(".hero") || heroCarousel;
let heroHovered = false;

function scheduleHeroAutoplay() {
  stopHeroAutoplay();
  if (heroFocused || heroHovered || document.hidden) return;

  heroAutoplayTimer = window.setTimeout(() => {
    updateHeroSlide(heroIndex + 1);
    scheduleHeroAutoplay();
  }, heroAutoplayDelay);
}

heroBanner.addEventListener("pointerenter", () => {
  heroHovered = true;
  stopHeroAutoplay();
});

heroBanner.addEventListener("pointerleave", () => {
  heroHovered = false;
  scheduleHeroAutoplay();
});
```

> [!NOTE]
> Attaching the hover listeners to `heroBanner` (`.hero`) rather than `.hero-carousel` alone ensures hovering over the top `.navigation` overlay inside `.hero` does not falsely trigger `pointerleave`.

---

## Acceptance Criteria

- [ ] `.palaro-cta` is horizontally centered (`left: 50%`) across all viewport widths (`320px` to `2560px`).
- [ ] Button size is noticeably larger and clearly legible on both desktop and mobile (`>= 13px` font size at all widths).
- [ ] Button does not overlap the "PALARONG PAMBANSA 2027" headline or `.hero-carousel__controls` at any breakpoint.
- [ ] Hover lift preserves horizontal centering without sideways jump.
- [ ] Hovering over the hero banner pauses carousel autoplay; moving the pointer off the hero banner resumes autoplay.
- [ ] Clicking carousel arrows or dots while hovering does not restart autoplay until the pointer leaves the hero banner.
- [ ] All existing `PALAROCTA007` behaviors (slide-1-only visibility, focus ring, `prefers-reduced-motion`) remain intact.
