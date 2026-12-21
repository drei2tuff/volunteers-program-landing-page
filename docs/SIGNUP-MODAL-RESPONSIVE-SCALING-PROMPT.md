# Prompt: Build Complete Responsive Scaling for a Multi-Step Sign-Up Modal

Act as a senior frontend engineer. Implement and verify complete responsive scaling for a multi-step sign-up experience across **all** screen widths, from `320px` mobile through desktop. The experience has an individual registration flow, a group registration flow, validation states, and confirmation dialogs. Cover:
1. The **Modal Shell, Header, Stepper, and Footer Actions**
2. Every step of the **Self Sign-Up Flow** (Steps 1–7)
3. Every step of the **Group Sign-Up Flow** (Steps 1–3, including the inline member editor)
4. All **Validation States and Sub-Modals** (Confirmation / "Please note", Discard Registration, and Return Member to Pending)

Treat the class names and IDs below as descriptive reference hooks. Map each one to the equivalent element in the project being updated; do not assume these exact names exist. Preserve the existing behavior and content while adapting layout and sizing. Do not let text, labels, controls, grids, or tables overflow, clip, or collapse at any viewport width. Horizontal scrolling is appropriate only for intentionally wide content such as a step indicator or data table, and it must stay contained within that component.

---

## 1. Breakpoint & Fluid Scaling Triggers

Use the following breakpoint triggers and fluid sizing behavior as the responsive contract:

| Trigger / Range | Scope & Behavior |
|---|---|
| `min-width: 320px` (`body`) | Minimum supported viewport floor; zero horizontal page overflow. |
| Fluid `clamp()` / `min()` (all widths) | Dialog width/padding, modal `h2` title, and `.button` padding/font-size scale continuously without breakpoints. |
| `@media (max-width: 720px)` | Self Step 6 Basic Info grid drops from **3 columns → 2 columns**. |
| `@media (max-width: 700px)` | `.event-modal__actions` (Back / Continue / Submit footer) switches to **vertical column-reverse** with **100% width** buttons. |
| `@media (max-width: 600px)` | Self Steps 2 & 4 (Task Category + Specific Tasks) stack to **1 column** with a top divider; Self Step 5 Shift Summary switches to **2 columns** (3rd stat full-width) and Calendar + Shift List stack to **1 column**. |
| `@media (max-width: 480px)` | Self Step 6 all form grids stack to **1 column** with tightened form padding; Self Step 7 Review cards, inner grids, and shift list stack to **1 column**; Group Step 1 template banner stacks vertically with a full-width download button; Group Step 2 member detail rows, inline editor fields, and schedule date rows stack to **1 column** while card actions wrap; Sub-modal action buttons stack vertically (`flex-direction: column`). |
| `@media (prefers-reduced-motion: reduce)` | Disables modal backdrop/dialog entrance and step-transition animations. |

---

## 2. Modal Shell, Chrome, Stepper & Footer Actions

Apply and verify these rules on the main sign-up dialog:
- **Backdrop (`.event-modal`)**: `position: fixed; inset: 0; padding: 20px; display: flex; align-items: center; justify-content: center;`.
- **Dialog (`.event-modal__dialog.booking-modal__dialog`)**:
  - `width: min(100%, 680px); max-width: 680px;`
  - `max-height: min(90vh, 760px); overflow-y: auto;`
  - `padding: clamp(24px, 5vw, 38px);` (scales from `24px` at `≤ 480px` up to `38px` at `≥ 760px`)
  - `border-radius: 20px;`
- **Close Button (`.event-modal__close`)**: `position: absolute; top: 16px; right: 16px; width: 40px; height: 40px;`, `svg` `width: 19px`.
- **Header Typography**:
  - `.booking-modal__type`: `font-size: 14px; margin: 0 0 8px;`
  - `#bookingModalTitle` (`.event-modal__dialog h2`): `font-size: clamp(24px, 4vw, 32px); line-height: 1.15;` (scales from `24px` at `≤ 600px` up to `32px` at `≥ 800px`).
  - `.booking-modal__opportunity`: `margin: 10px 0 24px; line-height: 1.45;`
- **Stepper (`.booking-stepper`)**:
  - Container: `overflow-x: auto; scrollbar-width: thin; margin: 22px 0 26px;`.
  - **Self flow (7 steps)**: `.booking-stepper ol` keeps `min-width: 580px; display: flex; justify-content: space-between;`, each `li` `flex: 1 0 76px; gap: 8px;`, step circle `span` `34px × 34px` (`font-size: 14px`), label `small` `font-size: 11px; line-height: 1.2;`, connector line `ol::before` at `top: 16px; left: 7%; right: 7%; height: 2px;`. On viewports `< ~660px`, it scrolls horizontally cleanly without squishing labels.
  - **Group flow (3 steps)**: `.booking-modal.is-group-signup .booking-stepper ol` sets `min-width: 0;` so all 3 steps fit evenly across the dialog width down to `320px` with no horizontal scroll.
- **Footer Actions (`.event-modal__actions`)**:
  - Base `.button`: `min-height: 2.875rem` (`46px`), `padding: .625rem clamp(.875rem, 1.5vw, 1.3125rem);`, `font-size: clamp(.875rem, 1vw, .9375rem);` (`14px`–`15px`), `border-radius: 999px;`.
  - Default (`> 700px`): `display: flex; justify-content: flex-end; gap: 12px; margin-top: 26px;`, `.booking-back { margin-right: auto; }`, `.event-modal__actions .button { min-height: 44px; }`.
  - At **`≤ 700px`**: `.event-modal__actions` switches to `flex-direction: column-reverse;` and `.event-modal__actions .button` becomes `width: 100%; justify-content: center;`.

---

## 3. Self Sign-Up Flow (Steps 1–7)

1. **Steps 1 & 3 — Primary / Secondary Deployment Area & Venue (`#bookingStepOne`)**:
   - `.booking-form`, `.booking-area-field`, `.booking-venue-field`: single-column `display: grid; gap: 10px;`.
   - Triggers & selects (`.booking-venue-trigger`, `select`): `width: 100%; min-height: 48px; padding: 10px 13px; font-size: 14px;`.
   - Dropdown listbox (`.booking-venue-list`): `position: absolute; top: calc(100% + 6px); left: 0; right: 0; max-height: 230px; overflow-y: auto;` (`.booking-area-list` uses `max-height: none; overflow-y: visible;`). Options (`.booking-venue-option`) keep `min-height: 44px; padding: 9px 13px; font-size: 14px; line-height: 1.35;`.

2. **Steps 2 & 4 — Primary / Secondary Task Category (`#bookingStepTwo`)**:
   - **Desktop (`> 600px`)**: `grid-template-columns: minmax(210px, .85fr) minmax(0, 1.15fr); gap: 22px; align-items: start;`. Category cards (`.booking-category-card`) use `min-height: 78px; grid-template-columns: 34px minmax(0, 1fr) 16px; gap: 10px; padding: 12px; font-size: 13px;` (`svg` `32px × 32px`, indicator `22px`). `.booking-task-section` has `min-width: 0; padding: 0 0 0 20px; border-left: 1px solid #e7edf2;`.
   - **Mobile (`≤ 600px`)**: `.booking-step-two`, `.booking-category-grid`, and `.booking-task-list` become `grid-template-columns: 1fr;`. `.booking-task-section` switches to `padding: 18px 0 0; border-top: 1px solid #e7edf2; border-left: 0;`.

3. **Step 5 — Shift/Schedule (`#bookingStepFive`)**:
   - **Desktop (`> 600px`)**:
     - `.booking-shift-summary`: `grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding: 16px;`, with `.booking-shift-progress-row` spanning `grid-column: 1 / -1;`. Labels `11px`, values `15px`, percentage `min-width: 36px; font-size: 12px;`.
     - `.booking-shift-layout`: `grid-template-columns: minmax(0, 1fr) minmax(0, .9fr); gap: 16px;`.
     - `.booking-shift-calendar`, `.booking-shift-options`: `min-width: 0; padding: 14px;`. Calendar grid uses `repeat(7, minmax(0, 1fr))` with `gap: 4px`; `.booking-calendar-day` uses `width: 100%; aspect-ratio: 1; font-size: 12px;`.
   - **Mobile (`≤ 600px`)**:
     - `.booking-shift-summary` switches to `grid-template-columns: 1fr 1fr;` and `.booking-shift-summary > div:nth-child(3)` spans `grid-column: 1 / -1;`.
     - `.booking-shift-layout` stacks to `grid-template-columns: 1fr;`.

4. **Step 6 — Volunteer Profile (`#bookingStepSix`)**:
   - **Desktop (`> 720px`)**: `.booking-volunteer-info__form` has `padding: 20px;`. Basic Info (`.booking-volunteer-info__grid`) is `repeat(3, minmax(0, 1fr))`; Contact & Emergency grids (`.booking-volunteer-info__grid--contact`, `--emergency`) are `repeat(2, minmax(0, 1fr))` with `.booking-volunteer-info__field--wide` at `grid-column: 1 / -1;`. Fields have `min-width: 0; font-size: 12px;`, inputs `min-height: 44px; padding: 10px 12px; font-size: 14px;`, inline errors `font-size: 11px; line-height: 1.4;`.
   - **Tablet / Small Desktop (`≤ 720px`)**: `.booking-volunteer-info__grid` drops to `repeat(2, minmax(0, 1fr))`.
   - **Mobile (`≤ 480px`)**: `.booking-volunteer-info__form` padding tightens to `16px`; `.booking-volunteer-info__grid`, `--contact`, and `--emergency` all stack to `1fr`; `.booking-volunteer-info__field--wide` resets to `grid-column: auto;`.

5. **Step 7 — Review and Submit (`#bookingStepSeven`)**:
   - **Default (`> 480px`)**: `.booking-review__summary`, `.booking-review__grid`, and `.booking-review__shift-list` all use `repeat(2, minmax(0, 1fr))`; `.booking-review__card` has `min-width: 0; padding: 17px;` (`.booking-review__card--wide` spans `1 / -1`); `.booking-review__field` has `min-width: 0;` and `strong` uses `overflow-wrap: anywhere; font-size: 13px;`.
   - **Mobile (`≤ 480px`)**: `.booking-review__summary`, `.booking-review__grid`, and `.booking-review__shift-list` all stack to `1fr`; `.booking-review__card--wide` resets to `grid-column: auto;`.

---

## 4. Group Sign-Up Flow (Steps 1–3)

1. **Step 1 — Upload Excel (`#bookingGroupStepOne`)**:
   - `.booking-group-form`: `display: grid; gap: 22px;`, Group Name field `max-width: 460px;`.
   - `.booking-group-template`: `display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px 20px;`, `h4` `15px`, `p` `max-width: 650px; font-size: 13px;`, `.booking-group-template__download` `flex: 0 0 auto; padding: 11px 16px; font-size: 12px;`.
   - File input `input[type="file"]`: `width: 100%; padding: 10px; font-size: 13px;`.
   - **Mobile (`≤ 480px`)**: `.booking-group-template` switches to `align-items: flex-start; flex-direction: column;` and `.booking-group-template__download` becomes `width: 100%; text-align: center;`.

2. **Step 2 — Review Members (`#bookingGroupStepTwo` + Inline Member Editor)**:
   - **Default (`> 480px`)**:
     - `.booking-group-member-card`: `min-width: 0; padding: 18px 20px;`.
     - `.booking-group-member__field`, `.booking-group-member__schedule`: `grid-template-columns: minmax(125px, 190px) minmax(0, 1fr); gap: 12px;`, `dd` uses `min-width: 0; overflow-wrap: anywhere; font-size: 13px;`.
     - `.booking-group-member__actions`: `display: flex; align-items: center; gap: 10px; margin-top: 18px;`, buttons `min-width: 82px; min-height: 42px; padding: 10px 17px; font-size: 12px;`, `.booking-group-member__delete` has `margin-right: auto;`.
     - Inline Editor: `.booking-group-editor__fields` uses `repeat(2, minmax(0, 1fr))` (`select` `min-height: 44px; font-size: 14px;`); `.booking-group-editor__schedule` has `min-width: 0; padding: 15px;`; `.booking-group-editor__date` uses `grid-template-columns: minmax(105px, .8fr) repeat(3, minmax(0, 1fr)); gap: 9px; padding: 8px;` (date `11px`, shift label `10px`).
   - **Mobile (`≤ 480px`)**:
     - `.booking-group-member__field`, `.booking-group-member__schedule` stack to `grid-template-columns: 1fr; gap: 4px;`.
     - `.booking-group-editor__fields` and `.booking-group-editor__date` stack to `grid-template-columns: 1fr;`.
     - `.booking-group-member__actions` sets `flex-wrap: wrap;` (preserving `.booking-group-member__delete { margin-right: auto; }`).

3. **Step 3 — Review and Submit (`#bookingGroupStepThree`)**:
   - `.booking-group-review`: `grid-template-columns: 1fr;`.
   - `.booking-group-submission`: `margin-top: 16px; padding: 17px;`, `h4` `14px`.
   - `.booking-group-table-wrap`: `max-width: 100%; overflow-x: auto;` wrapping `.booking-group-table` (`width: 100%; min-width: 650px; font-size: 12px;`, `th` `11px`, `td` `padding: 10px 11px;`) so the roster table scrolls horizontally inside its card without breaking the modal width.

---

## 5. Validation States & Sub-Modals

All sub-modals share `.booking-acknowledgment`: `position: fixed; z-index: 10; inset: 0; display: grid; place-items: center; padding: 20px; overflow: hidden; overscroll-behavior: contain;`, while `.booking-modal__dialog.is-acknowledgment-open` locks background scrolling (`overflow: hidden; overscroll-behavior: none;`).

1. **Confirmation / "Please note" Sub-Modal (`#bookingScheduleAcknowledgment`)**:
   - `.booking-acknowledgment__dialog`: `width: min(100%, 460px); padding: 24px; border-radius: 16px;`.
   - `h3`: `font-size: 19px; margin: 0 0 12px;`.
   - `p`: `font-size: 14px; line-height: 1.55; margin: 0 0 20px;`.
   - `#bookingScheduleAcknowledgmentConfirm`: uses `.button.button--orange` (`min-height: 2.875rem`, fluid font-size `14px`–`15px`).

2. **Discard Registration (`#bookingDiscardConfirmation`) & Return Member to Pending (`#bookingUnconfirmConfirmation`) Sub-Modals**:
   - `.booking-discard-confirmation__dialog`: `width: min(100%, 450px); text-align: center;` (inherits `padding: 24px; border-radius: 16px;`).
   - `.booking-discard-confirmation__icon`: `48px × 48px` circle (`svg` `25px × 25px`), `margin: 0 auto 14px;`.
   - `h3`: `font-size: 19px; margin: 0 0 10px;`. `p`: `font-size: 14px; line-height: 1.55; margin: 0 0 20px;`.
   - `.booking-discard-confirmation__actions`: `display: flex; justify-content: center; gap: 10px;`, buttons `min-height: 42px; padding: 10px 16px; font-size: 12px; font-weight: 700;`.
   - **Mobile (`≤ 480px`)**: `.booking-discard-confirmation__actions` switches to `align-items: stretch; flex-direction: column;` so both action buttons stack at full width.

3. **Inline Validation & Status Messages**:
   - `.booking-modal__status` (`13px`), `.booking-volunteer-info__error` (`11px`), `.booking-volunteer-info__form-status` (`12px`, `padding: 10px 12px;`), `.booking-group-upload-status` (`12px`), and `.booking-group-editor__error` (`12px`) must wrap cleanly inside `min-width: 0` grid/flex parents without pushing inputs or cards wider than the dialog.

---

## 6. Verification Checklist

Test and confirm zero horizontal overflow, zero clipped text, and proper stacking at these exact widths:
- **`320px`** (minimum mobile floor)
- **`480px`** (form, review, group card/editor, and discard sub-modal stacking threshold)
- **`600px`** (task category and shift/calendar stacking threshold)
- **`700px`** (modal footer Back/Continue/Submit stacking threshold)
- **`720px`** (Self Step 6 Basic Info 3-col → 2-col threshold)
- **`≥ 800px` / Desktop** (full multi-column layouts and max `clamp()` sizes)
