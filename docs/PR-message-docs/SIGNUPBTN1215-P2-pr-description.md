# SIGNUPBTN1215-P2: Improve Booking Flow Safeguards

## Summary

Improve self and group registration safeguards with a discard confirmation, clearer validation, schedule limits, and a reversible group member confirmation state.

## Changes

- **Modal dismissal (`index.html`, `app.js`, `styles.css`):** Backdrop click, the close control, and Escape open a discard confirmation. Volunteers can continue their registration or discard it. The prompt uses an accessible alert dialog, keyboard focus handling, and responsive action layout.
- **Self shift schedule (`index.html`, `app.js`):** Enforce 7–10 shifts (42–60 hours) and the existing two-shifts-per-day rule. Prevent selecting an 11th shift while allowing selected shifts to be removed.
- **Self volunteer information (`index.html`, `app.js`, `styles.css`):** Enforce an age range of 16–80 inclusive. Step 6 displays missing and invalid required fields inline, including on initial entry, and keeps progression disabled until the form is valid.
- **Group member schedules (`app.js`):** Enforce 7–10 shifts per member and no more than two shifts per date. The editor shows the selected count, prevents selection beyond 10, and displays weekday names in both review and edit states.
- **Group member review (`index.html`, `app.js`):** Add an Undo confirmation action for confirmed members. A member-specific dialog asks before returning them to pending; Step 2 cannot continue until all members are confirmed again.
- **Specification (`docs/SIGNUPBTN1215-P2.md`):** Document the behavior, validation rules, accessibility expectations, and acceptance criteria.

## Validation

- `node --check app.js`
- `git diff --check`
- Browser testing was not performed.
- Registration and confirmation state remain client-side for the current session; backend persistence is outside this change.
