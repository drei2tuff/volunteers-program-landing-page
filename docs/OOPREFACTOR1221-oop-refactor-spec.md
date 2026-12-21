# OOP Refactor Spec — Bayanihang QC Landing Page

## Goals

- Split the monolithic `app.js` (~3,156 lines) into domain classes.
- Split `styles.css` (~4,644 lines) into component-scoped files.
- Keep `index.html` as a single file.
- Use plain ES modules (`<script type="module">`).
- Behavior-identical refactor — no visual or functional changes.
- JS class names mirror BEM-style HTML class names.

---

## Constraints / Locks

1. **Behavior-identical:** Every user-visible interaction must work exactly as today. No new features, no removed features.
2. **No build tooling:** Native ES modules only, served by existing `server.js`.
3. **Single HTML file:** `index.html` remains one file; no partials or runtime fetch-injection.
4. **CDN dependencies remain:** GSAP, ScrollTrigger, FullCalendar, JSZip loaded via existing `<script>` tags in `index.html`. Components import from CDN URLs where ES module builds exist; otherwise rely on globals already present.
5. **Class naming mirrors BEM:** `HeroCarousel` ↔ `.hero-carousel`, `BookingFlow` ↔ `#bookingModal`, etc.

---

## Directory Layout (proposed)

```
volunteers-program-landing-page/
├── index.html                      (unchanged, single file)
├── server.js                       (unchanged)
├── package.json / package-lock.json (unchanged)
├── tailwind.config.js
├── tailwind.input.css
├── tailwind.generated.css          (unchanged)
├── styles.css                      (design tokens + shared utilities only)
├── SPEC.md                         (this document)
├── js/
│   ├── core/
│   │   ├── Component.js            (base class: mount/unmount lifecycle)
│   │   └── App.js                  (orchestrator: instantiates + mounts all components)
│   └── components/
│       ├── Navigation.js           (.menu-toggle, .navigation__menu)
│       ├── HeroCarousel.js         (.hero-carousel, slides, dots, arrows, autoplay)
│       ├── ProgramTabs.js          (.program-tab, .event-card filtering)
│       ├── BookingFlow.js          (booking modal orchestrator: open/close, step transitions)
│       ├── SelfBookingStep.js      (self signup: steps 1–7, venue/task/shift/form)
│       ├── GroupBookingStep.js     (group signup: workbook parse, member review)
│       ├── ShiftCalendar.js        (shift calendar grid + shift options)
│       ├── EventCalendar.js        (#calendar FullCalendar + #eventModal)
│       ├── WelcomeCarousel.js      (.welcome-carousel, GSAP drag/autoplay/reveal)
│       ├── FlowmotionCarousel.js   (.programs-flowmotion, item recycling, autoplay)
│       ├── DepartmentLogos.js      (.department-logo slot rotation)
│       ├── ImpactSlider.js         (.impact-slider, GSAP drag/autoplay/reveal)
│       └── PartnerLogos.js         (.partner-grid, logo rotation)
├── css/
│   ├── components/
│   │   ├── navigation.css
│   │   ├── hero-carousel.css
│   │   ├── program-tabs.css
│   │   ├── booking-flow.css
│   │   ├── event-calendar.css
│   │   ├── welcome-carousel.css
│   │   ├── flowmotion-carousel.css
│   │   ├── department-logos.css
│   │   ├── impact-slider.css
│   │   └── partner-logos.css
│   └── utilities.css               (page-width, sr-only, buttons, etc. — moved from styles.css)
├── data/
│   ├── booking-venues.json         (unchanged)
│   └── booking-shifts.json         (unchanged)
└── assets/                         (unchanged)
```

---

## Base Class — `js/core/Component.js`

Every component extends `Component`.

```js
export class Component {
  constructor(root) { this.root = root; }
  mount() { /* subclass overrides; attaches listeners */ }
  unmount() { /* subclass overrides; removes listeners, cancels timers */ }
  destroy() { this.unmount(); }
}
```

- `root`: the DOM element the component owns (queried once in `App`, passed in).
- `mount()`: called by `App` after DOM is ready.
- `unmount()`: must remove all event listeners, clear intervals/timeouts, kill GSAP tweens, and disconnect ScrollTrigger instances created by the component.
- Prevents listener leaks and makes components independently mountable/unmountable.

---

## Orchestrator — `js/core/App.js`

```js
import { Component } from "./Component.js";
import { Navigation } from "../components/Navigation.js";
import { HeroCarousel } from "../components/HeroCarousel.js";
// ... etc

export class App {
  constructor() { this.components = []; }
  mount() {
    // query roots, instantiate, mount in dependency-safe order
  }
  unmount() { this.components.forEach(c => c.unmount()); }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.mount();
  window.__app = app; // optional debug handle
});
```

### Mount order
1. `Navigation`
2. `HeroCarousel`
3. `ProgramTabs`
4. `BookingFlow` (owns `SelfBookingStep`, `GroupBookingStep`, `ShiftCalendar`)
5. `EventCalendar`
6. `WelcomeCarousel`
7. `FlowmotionCarousel`
8. `DepartmentLogos`
9. `ImpactSlider`
10. `PartnerLogos`

Order matters only where components share DOM or GSAP `ScrollTrigger` registration (`gsap.registerPlugin(ScrollTrigger)` happens once in `App` before any component that needs it).

---

## Component Specs

### 1. `Navigation` (`js/components/Navigation.js`)
**Root:** `.navigation` (or `.menu-toggle` / `.navigation__menu`)

Responsibilities:
- Toggle `aria-expanded` on `.menu-toggle`.
- Toggle `.is-open` on `.navigation__menu`.
- Close menu and reset `aria-expanded="false"` when a navigation link is clicked.
- **State:** none persistent (reads DOM attributes).
- **Listeners:** click on toggle, click on menu (delegate), no resize/scroll.

### 2. `HeroCarousel` (`js/components/HeroCarousel.js`)
**Root:** `.hero-carousel`

Responsibilities:
- Slide activation via `.is-active`, `aria-hidden`, `inert`.
- Dot pagination with `aria-current`.
- Previous/Next arrow navigation.
- Autoplay (6000 ms), paused on focus/hover/visibility hidden.
- Status announcement (`Slide N of M`).
- **State:** `index`, `timer`, `focused`, `hovered`, slide/dot/arrow element refs.
- **Behavior:** identical to current lines 17–101 of `app.js`.

### 3. `ProgramTabs` (`js/components/ProgramTabs.js`)
**Root:** `.program-tabs`

Responsibilities:
- Toggle `aria-pressed` and `.is-active` on tabs.
- Filter `.event-card` by `data-program` vs `data-filter` using `hidden` attribute.
- **State:** none persistent.
- **Behavior:** identical to current lines 103–120.

### 4. `BookingFlow` (`js/components/BookingFlow.js`)
**Root:** `#bookingModal`

Orchestrator for the entire booking modal. Owns:
- Modal open/close (`is-open`, `aria-hidden`, `has-event-modal` on body).
- Discard-confirmation dialog.
- Unconfirm-member dialog.
- Stepper UI (`setBookingStep` equivalent).
- Active booking type (`self` vs `group`).
- Returns focus on close.

Delegates to:
- `SelfBookingStep` for self signup flow.
- `GroupBookingStep` for group signup flow.
- `ShiftCalendar` for shift selection (used by self flow).

**State:** `currentBookingStep`, `activeBookingType`, `bookingReturnFocus`, dialog refs.
**Behavior:** identical to current booking modal open/close/step logic (lines 122–1815 minus sub-flow internals).

### 5. `SelfBookingStep` (`js/components/SelfBookingStep.js`)
**Root:** `#bookingModal` (scoped to self-signup panels: `#bookingStepOne`…`#bookingStepSeven`)

Responsibilities:
- Deployment area/venue selection (listbox with keyboard navigation).
- Task category selection and rendering.
- Shift/schedule selection (delegates calendar rendering to `ShiftCalendar`).
- Volunteer information form validation.
- Review summary rendering.
- Continue/Back button logic for self flow (steps 1–7).
- Fetching `data/booking-venues.json` and `data/booking-shifts.json`.

**State:** `primaryDeploymentAreaId`, `primaryDeploymentVenueName`, `primaryTaskCategory`, `secondary*`, `selectedShifts`, `shiftScheduleData`, `bookingAreas`, form validity flags.
**Behavior:** identical to current self-signup logic.

### 6. `GroupBookingStep` (`js/components/GroupBookingStep.js`)
**Root:** `#bookingModal` (scoped to group panels: `#bookingGroupStepOne`…`#bookingGroupStepThree`)

Responsibilities:
- Group name input.
- Excel workbook upload (`<input type="file">`), `.xlsx` validation via `JSZip` (already loaded via CDN).
- Workbook XML parsing (shared strings, sheet parsing, header validation, defined names, formulas).
- Member schedule validation (7–10 shifts, max 2 per date, 42+ hours).
- Member review cards (confirm/edit/delete).
- Group submission summary table.
- Group stepper continue logic.

**State:** `groupWorkbookData`, `groupEditingMemberId`, `groupFileValidationId`, `members`, `selectedShifts` per member, etc.
**Behavior:** identical to current group-signup logic (lines ~298–818, 469–484, 780–818, etc.).

### 7. `ShiftCalendar` (`js/components/ShiftCalendar.js`)
**Root:** `#bookingStepFive` shift UI (`#bookingCalendarDays`, `#bookingShiftList`, `#bookingShiftDateHeading`, summary elements)

Responsibilities:
- Render calendar day grid (42 cells).
- Highlight event dates, current date, selected shifts.
- Render shift options for active date with capacity/full/disabled states.
- Update shift summary (count, hours, progress bar, percentage).
- Previous/Next month navigation.
- Date/shift selection toggling with min/max constraints (7–10, max 2/day).

**State:** `activeShiftDate`, `visibleShiftMonth`, `selectedShifts` (shared with `SelfBookingStep` via reference or event callback), `shiftScheduleData`.
**Behavior:** identical to current shift calendar logic (lines ~1165–1324).

**Note:** `ShiftCalendar` is instantiated by `SelfBookingStep` and receives `shiftScheduleData` and a callback for shift selection changes. `SelfBookingStep` owns `selectedShifts` and passes it down (or `ShiftCalendar` emits `shiftselect` events).

### 8. `EventCalendar` (`js/components/EventCalendar.js`)
**Root:** `#calendar` + `#eventModal`

Responsibilities:
- FullCalendar initialization (if `window.FullCalendar` exists).
- Sample volunteer events with program colors.
- Filter buttons (`.calendar-filter`) filtering events by category/past.
- Event click → open event modal (populate title, date, time, location, description, program).
- Modal close (Escape, backdrop click, close button, Tab trapping).
- `is-past-activity` class logic.

**State:** `calendar` instance, `volunteerEvents`, `lastFocusedElement`, active filter.
**Behavior:** identical to current calendar logic (lines 1817–2032).

### 9. `WelcomeCarousel` (`js/components/WelcomeCarousel.js`)
**Root:** `.welcome`

Responsibilities:
- GSAP-powered photo carousel with 3D-ish card stacking (scale, rotationY, opacity).
- Drag-to-scroll with pointer events.
- Arrow navigation (previous/next).
- Keyboard (ArrowLeft/Right).
- Autoplay (4000 ms), paused on hover/focus/visibility.
- ScrollTrigger reveal on section enter (copy + cards animate in).
- Reduced motion handling.
- Resize reset.

**State:** `index`, `animating`, `dragStart`, `dragOffset`, `autoplayTimer`, `active`, `ready`, etc.
**Dependencies:** imports `gsap` and `ScrollTrigger` from CDN.
**Behavior:** identical to current welcome carousel logic (lines 2034–2330).

### 10. `FlowmotionCarousel` (`js/components/FlowmotionCarousel.js`)
**Root:** `.programs-flowmotion`

Responsibilities:
- Program item recycling (move first to last on advance).
- Active/preview item state (`is-active` on visual, role/tabindex/aria management).
- Autoplay (4500 ms), paused on hover/focus/visibility/reduced motion.
- Click/Enter on preview items to advance.
- ScrollTrigger reveal of the stage.
- Glow scroll-scrub (warm/cool).

**State:** `timer`, `hovered`, `focused`, items refs.
**Behavior:** identical to current flowmotion logic (lines 2962–3156).

### 11. `DepartmentLogos` (`js/components/DepartmentLogos.js`)
**Root:** section containing `.department-logo` elements

Responsibilities:
- Rotating department logo slots (6 slots, 8-image pool, queued swap).
- Fade out/in at opacity 0 (500 ms).
- Staggered slot delays (1200 ms ×5, then 2000 ms wrap).
- Pauses when document hidden.
- Preloads images.
- Only runs when 6 logo elements exist and `!reduceMotion`.

**State:** `activeDepartmentLogos`, `queuedDepartmentLogo`, `currentSlotIndex`, timers.
**Behavior:** identical to current department logo logic (lines 2332–2417).

### 12. `ImpactSlider` (`js/components/ImpactSlider.js`)
**Root:** `.why-volunteer` (scoped to `.impact-slider`)

Responsibilities:
- GSAP-powered impact card slider (scale, rotationY, opacity stacking).
- Drag-to-scroll.
- Arrow navigation.
- Autoplay (4000 ms).
- ScrollTrigger reveal (copy + cards).
- Ambient background drift tween while active.
- Status counter update.
- Reduced motion handling.

**State:** `index`, `animating`, `dragStart`, `dragOffset`, `autoplayTimer`, `active`, `ready`, `ambientTween`.
**Dependencies:** imports `gsap` and `ScrollTrigger`.
**Behavior:** identical to current impact slider logic (lines 2419–2960).

### 13. `PartnerLogos` (`js/components/PartnerLogos.js`)
**Root:** `.partners` (scoped to `.partner-grid`)

Responsibilities:
- Shuffled partner logo assets.
- Rotating logo cells (vertical slide swap).
- Staggered cell rotation with delayed loop.
- ScrollTrigger reveal of partner copy + grid.

**State:** `shuffledPartnerLogos`, `partnerCellStates`, `availablePartnerLogos`, timers.
**Behavior:** identical to current partner logo logic (lines 2536–2670).

---

## Data Flow & Inter-component Communication

| Producer | Consumer | Mechanism |
|----------|----------|-----------|
| `App` | all components | constructor injection of `root` element |
| `BookingFlow` | `SelfBookingStep` / `GroupBookingStep` | method calls (`openSelf()`, `openGroup()`) |
| `SelfBookingStep` | `ShiftCalendar` | constructor injection; callbacks for shift selection |
| `SelfBookingStep` | `BookingFlow` | signals step completion / acknowledgment |
| `EventCalendar` | (none external) | self-contained |
| `WelcomeCarousel`, `ImpactSlider`, `FlowmotionCarousel` | (none external) | self-contained; register ScrollTrigger via `App` |

No global event bus. Communication is direct method/callback injection to keep traceability.

---

## CSS Split

`styles.css` keeps only:
- `:root` design tokens (`--blue`, `--orange`, etc.)
- `*`, `html`, `body` resets
- `.page-width`, `.section-pad`
- `.skip-link`, `.sr-only`
- Generic `.button` variants (button--orange, --blue, --green, etc.)

`css/components/*.css` each contain only the selectors for their component BEM block (e.g., `.hero-carousel`, `.hero-carousel__slide`, etc.).

`index.html` `<head>` gains one `<link>` per component CSS file.

---

## GSAP / ScrollTrigger Import Strategy

Each component that needs animation imports GSAP at the top of its module:

```js
import gsap from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js";
```

`App` calls `gsap.registerPlugin(ScrollTrigger)` once at startup before mounting components that use ScrollTrigger.

---

## Module Import Graph (`index.html`)

```html
<script type="module" src="js/core/App.js" defer></script>
```

`App.js` statically imports all component classes. Browser loads them as a module graph. No bundler.
