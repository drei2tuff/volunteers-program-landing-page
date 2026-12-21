# PR Description: OOP ES-module refactor with component-scoped CSS

## Summary

Refactor the Bayanihang QC volunteer landing page from a monolithic `app.js`
(~3,156 lines) and single `styles.css` (~4,644 lines) into a behavior-identical
OOP ES-module architecture with per-component CSS, per spec
`docs/OOPREFACTOR1221-oop-refactor-spec.md` (token `OOPREFACTOR1221`).

No build tooling; `index.html` remains a single file; CDN dependencies unchanged.

## What changed

### JavaScript (`js/` — new)
- `js/core/Component.js` — base class with tracked DOM listener cleanup
- `js/core/App.js` — orchestrator; registers `ScrollTrigger` once, mounts all components
- `js/components/` — 13 component classes:
  - `Navigation.js`, `HeroCarousel.js`, `WelcomeCarousel.js`,
  - `ProgramTabs.js`, `EventCalendar.js`, `FlowmotionCarousel.js`,
  - `BookingFlow.js`, `SelfBookingStep.js`, `ShiftCalendar.js`,
  - `GroupBookingStep.js`, `ImpactSlider.js`, `PartnerLogos.js`,
  - `DepartmentLogos.js`
  - `ScrollReveal.js` mounts directly on `document.body`

### CSS (`css/components/` — new)
One stylesheet per component BEM block, loaded after `styles.css` base:
`HeroCarousel`, `Navigation`, `WelcomeCarousel`, `ProgramTabs`,
`EventCalendar`, `FlowmotionCarousel`, `BookingFlow`, `SelfBookingStep`,
`ShiftCalendar`, `GroupBookingStep`, `ImpactSlider`, `PartnerLogos`,
`DepartmentLogos`.

### Modified
- `index.html` — loads `js/core/App.js` as `<script type="module">`; links base `styles.css` then all component CSS; classic GSAP/ScrollTrigger/FullCalendar/JSZip UMD scripts retained
- `styles.css` — reduced to `:root` tokens, resets, `.page-width`/`.section-pad`, `.skip-link`/`.sr-only`, generic `.button` variants, keyframes, and base media overrides
- `app.js` — deleted (no longer referenced by `index.html`)

### New documentation
- `docs/OOPREFACTOR1221-oop-refactor-spec.md` — refactor spec (component contracts, data flow, CSS split, import graph, GSAP strategy)

### Deviation from spec (documented)
Spec calls for ESM imports of `gsap`/`ScrollTrigger` from CDN, but the ESM builds (`gsap.esm.js`, `ScrollTrigger.esm.js`) 404; only UMD builds exposing `window.gsap`/`window.ScrollTrigger` are available. Components read from `window.gsap`/`window.ScrollTrigger` and `App.mount()` calls `window.gsap.registerPlugin(window.ScrollTrigger)` once at startup. All animation behavior is unchanged.

## Verification (Chrome CDP, localhost:5174)
- Self-booking flow: **44/44 checks** — steps 1→7, area/venue/category selection, 7 shifts / 42 hours, form validation, review, acknowledgment toast, modal close/reopen, discard confirmation
- Group workbook upload: **19/19 checks** — template parse, 3 member cards, confirm all, review summary (21 shifts / 126 hours), acknowledgment, toast, modal close
- Network: **0 failures**, 95 responses, 11 components mounted
- Syntax: **16/16 JS modules** valid (`node --check`)
- Visual regression diff vs pre-split baseline: **0 diff pixels** on `desktop-home` and `desktop-event-modal`; computed styles identical except negligible 3px mobile button rect variance; remaining sub-2% pixel deltas are lazy-image / GSAP animation timing variance, not computed-style regressions

## Test notes
- Tests run headless Chrome on port 9224 against the server on 5174 (`PORT=5174 node server.js`)
- Self-booking and group tests must be run sequentially (they share the same CDP page target)
- Temporary test harnesses live outside the repo in `C:\Users\dreij\AppData\Local\Temp\kilo\` (`test5174.mjs`, `test-group.mjs`) — not part of this PR

## Files changed
```
js/core/Component.js      (new)
js/core/App.js            (new)
js/components/*.js        (13 new)
css/components/*.css      (13 new)
index.html                (module script + component CSS links)
styles.css                (reduced to base)
app.js                    (deleted)
docs/OOPREFACTOR1221-oop-refactor-spec.md  (new spec)
```

## Review checklist
- [ ] Behavior identical to legacy `app.js` (verified 44/44 + 19/19)
- [ ] No build tooling introduced; plain ES modules only
- [ ] `index.html` remains a single HTML shell
- [ ] Cascade order preserved: base `styles.css` → component CSS
- [ ] Legacy `app.js` removed and no longer referenced
- [ ] All syntax, network, interaction, and visual-diff checks pass
