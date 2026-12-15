# SLUG: SIGNUPBTN1215-P2 - Booking Flow Validation and Confirmation Improvements

**SLUG:** `SIGNUPBTN1215-P2`  
**Status:** Draft  
**Page:** Bayanihang QC landing page  
**Feature:** Self and group volunteer registration safeguards  
**Target files:** `index.html`, `styles.css`, `app.js`

## Goal

Make the self and group registration flows safer to complete by clarifying dismissal, enforcing schedule and age limits, explaining Step 6 validation, and making group member confirmation reversible with an explicit confirmation prompt.

## Scope

- Apply the shared discard confirmation to the self and group booking modal.
- Enforce the 7–10 shift range for self scheduling and group member schedules.
- Explain incomplete and invalid volunteer information in Self Step 6.
- Limit volunteer age to 16–80 inclusive.
- Show weekdays in group member schedules and schedule editing.
- Let a point person return a confirmed group member to pending confirmation after confirming that action.

## Modal Dismissal

- Clicking the modal backdrop, the close control, or pressing Escape opens a confirmation dialog instead of immediately closing an active registration.
- The dialog explains that discarding will lose current selections and entered information, and offers **Discard Registration** and **Continue Registration** actions.
- **Continue Registration** closes the prompt and preserves the current flow. **Discard Registration** closes the booking modal.
- Keep keyboard focus within the prompt. Escape dismisses the prompt and returns to the registration. Keep the underlying modal from scrolling while the prompt is open.
- The final **Please note** dialog remains a separate submission confirmation and cannot be dismissed by clicking outside or pressing Escape.

## Shift Selection Rules

### Self sign-up, Step 5

- Require between 7 and 10 selected shifts inclusive (42–60 hours at six hours per shift) before continuing.
- Preserve the existing maximum of two shifts per day and configured availability constraints.
- Once 10 shifts are selected, disable additional unselected shift options while allowing selected shifts to be deselected.
- Show the 7–10 shift and 42–60 hour range in the step guidance and validation message.

### Group sign-up, Step 2

- Each member schedule must contain between 7 and 10 shifts inclusive and no more than two shifts on a date.
- In the inline edit state, show the selected shift count and range. At 10 selections, disable unselected shift checkboxes while retaining the ability to deselect chosen shifts.
- Reject invalid schedules on save and keep the member in edit mode with an inline explanation.
- Show each schedule date with its weekday in both the read-only member card and the edit state (for example, **Monday, May 24, 2027**).

## Self Sign-up, Step 6: Volunteer Information

- The Age field is required and accepts whole-number values from 16 through 80 inclusive.
- Values below 16, above 80, or non-integers show an inline age validation message and prevent continuation.
- Keep **Review and Submit** disabled until all required volunteer information is complete and valid.
- Show an inline status message identifying missing required fields and fields with invalid values, including when the volunteer first enters Step 6.
- Preserve existing validation for names, contact numbers, email, and other required fields.

## Group Sign-up, Step 2: Member Confirmation

- Pending members have a **Confirm** action. Confirming a member changes their status to **Confirmed**.
- Confirmed members show their confirmed status and an **Undo confirmation** action.
- Selecting **Undo confirmation** opens an alert dialog naming the member and explaining that the member must be confirmed again before the group can continue.
- Offer **Return to Pending** and **Keep Confirmed** actions. Do not change the member status until **Return to Pending** is selected.
- Returning a member to pending updates the card status and disables Step 2 continuation until all remaining members are confirmed again.
- Keep focus inside the dialog. Escape or **Keep Confirmed** closes it without changing the member state. After the action, return focus to that member's confirmation control.

## Accessibility and Responsive Behavior

- Use semantic alert dialogs with accessible titles and descriptions.
- Trap keyboard focus in active confirmation dialogs and provide visible focus states.
- Keep action labels explicit and distinguish the destructive or reversing action from the safe continuation action.
- Keep dialogs usable at narrow viewport widths; stack actions in a clear order on mobile.
- Respect the existing reduced-motion behavior of the booking modal.

## Data and Submission Rules

- Keep selections and member confirmation state in the current browser session, consistent with the existing registration flow.
- Do not claim server persistence, server-side submission, or shared availability allocation.
- Render volunteer and member data as text.

## Out of Scope

- Backend registration, persistence, identity verification, or audit history for confirmation changes.
- Changes to deployment, category, or event schedule data.
- Changes to the group workbook schema or generation of a modified workbook.

## Acceptance Criteria

- [ ] Backdrop click, close control, and Escape request discard confirmation without immediately losing registration data.
- [ ] Continue Registration preserves the modal state; Discard Registration closes the modal.
- [ ] Self Step 5 only allows progression with 7–10 shifts and respects the per-day limit.
- [ ] Group member schedules allow 7–10 shifts, respect the per-day limit, and prevent adding an 11th shift in edit mode.
- [ ] Group schedule dates include weekdays in both view and edit states.
- [ ] Self Step 6 identifies missing and invalid required fields on entry and during form completion.
- [ ] Age values below 16, above 80, and non-integers are rejected; 16 and 80 are accepted.
- [ ] Group members can be confirmed, and a confirmed member can be returned to pending only after explicit confirmation.
- [ ] Returning a member to pending prevents continuing until all remaining members are confirmed again.
- [ ] Confirmation dialogs support keyboard navigation, keep focus contained, and remain usable on mobile.
- [ ] No new UI implies that session data is stored or submitted to a backend.
