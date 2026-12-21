# SLUG: FLOWMOTION1221 - Seamless Flowmotion Bridge Section

**SLUG:** `FLOWMOTION1221`  
**Status:** Draft  
**Page:** Bayanihang QC landing page  
**Feature:** Seamless volunteer programs bridge between Welcome and Calendar sections  
**Reference:** Existing `.programs-flowmotion` section and Webflow flowmotion slider reference  
**Target files:** `index.html`, `styles.css`

## Goal

Replace the existing `.programs-flowmotion` section between Welcome (`#about`) and Calendar (`#activities-calendar`) with a continuous, seamless bridge that removes hard rectangular boundaries between sections. Adjacent sections keep their unique background colors; concave SVG dividers at top and bottom create visual continuity so the page reads as one flowing surface rather than separate blocks.

The bridge keeps the existing card-focus volunteer programs interaction (EdukAksyon, EcoSulong, Siglaro, KyuSpecial) without chevron arrows, with pause-on-hover behavior.

## Scope

- Replace `<section class="programs-flowmotion" id="programs">` with a new `.seamless-flowmotion` section in `index.html`.
- Remove existing `.programs-flowmotion` CSS block from `styles.css` and add `.seamless-flowmotion` styles.
- Keep Welcome section background (`#fff4d8 → #fff7eb → #c1e9e9`) unchanged.
- Keep Calendar section background (`#eef7ff → #fff → #e1fbf2`) unchanged.
- Add concave SVG dividers at top and bottom of the bridge to blend adjacent section backgrounds.
- Keep the 4 volunteer program cards with the existing card focus interaction (scale, box-shadow, content reveal).
- Remove chevron/navigation arrows entirely.
- Pause any motion on hover of the bridge stage.
- Preserve accessibility attributes (`aria-labelledby`, `role="region"`, `tabindex`, `aria-label`, SR-only heading).
- Honor `prefers-reduced-motion` by disabling decorative animations.

## Layout & Visuals

### Section Stacking Order

```
Welcome (#about)           background: #fff4d8 → #fff7eb → #c1e9e9
      │
      ▼ (concave SVG divider: Welcome bottom → bridge top)
Bridge (.seamless-flowmotion)   no hard background fill; content cards float
      ▼ (concave SVG divider: bridge bottom → Calendar top)
Calendar (#activities-calendar) background: #eef7ff → #fff → #e1fbf2
```

### Divider Geometry

- **Top divider (`seamless-flowmotion__divider--top`):** Concave valley curve dipping downward from Welcome into the bridge. SVG `viewBox="0 0 1440 140"`; path dips to ~50% height at center.
- **Bottom divider (`seamless-flowmotion__divider--bottom`):** Concave valley curve dipping upward from Calendar into the bridge. Same `viewBox`; path dips to ~50% height at center.
- Both dividers: `position: absolute`, full width, `height: clamp(80px, 10vw, 140px)`, `z-index: 2`, `pointer-events: none`.
- Divider path fill uses CSS masks or solid colors matching adjacent section edge colors to blend seamlessly.

### Bridge Stage

- `height: clamp(560px, 70vh, 650px)` (matching existing flowmotion stage height).
- `overflow: hidden`.
- No background color declared (transparent, allowing dividers to define boundaries).

### Program Cards (4 items)

Same as existing `.programs-flowmotion__item`:
1. `edukaksyon` — blue theme
2. `ecosulong` — green theme
3. `siglaro` — orange theme
4. `kyuspecial` — purple theme

Each card keeps:
- `programs-flowmotion__backdrop` program-specific gradient backdrop.
- Content (eyebrow, title, description, traits) on left/center.
- Visual (SVG illustration) on right.
- Card-label chip at bottom-left.
- Focus interaction: `transform: translateY(calc(-70% - 8px))`, enhanced `box-shadow` on hover/focus-visible.
- Content reveal animation (`flowmotionReveal`) on the active card.

## Behavior

### Hover Pause

- `.seamless-flowmotion__stage:hover` pauses any CSS transitions/animations within the bridge (content reveal, card scale, glow movement).
- No auto-scroll or autoplay; interaction is manual card focus only.

### No Chevron Arrows

- All navigation arrows (previous/next) are removed from the bridge.
- No pagination dots added.

### Reduced Motion

- When `prefers-reduuced-motion: reduce` is active, disable `flowmotionReveal` animation, card hover transitions, and divider entrance effects.

## Out of Scope

- Changing Welcome or Calendar background colors.
- Adding auto-scroll, autoplay, or infinite looping.
- Adding chevron arrows, pagination dots, or manual slide navigation controls.
- Server-side data or dynamic program loading.
- Changes to any section other than the bridge (Welcome, Calendar, Opportunities, etc.).

## Acceptance Criteria

- [ ] The `.programs-flowmotion` section is removed and replaced by `.seamless-flowmotion` between Welcome and Calendar.
- [ ] Welcome section background remains unchanged.
- [ ] Calendar section background remains unchanged.
- [ ] Two concave SVG dividers appear (top and bottom of the bridge), blending adjacent section backgrounds without hard rectangular edges.
- [ ] All 4 volunteer programs (EdukAksyon, EcoSulong, Siglaro, KyuSpecial) are present with their existing content and color themes.
- [ ] No chevron arrows or pagination dots appear in the bridge.
- [ ] Card hover/focus interaction (scale up, enhanced shadow, content reveal) is preserved.
- [ ] Hovering the bridge stage pauses motion/animations.
- [ ] Accessibility attributes (`aria-labelledby`, `role="region"`, `tabindex="0"`, SR-only heading) are retained.
- [ ] `prefers-reduced-motion: reduce` disables decorative animations.
- [ ] The page renders without horizontal overflow or layout breakage at desktop, tablet, and mobile widths.
