# SIGNSELFMOD1215: Build the Volunteer Self-Sign-Up Flow

## Summary

Add a seven-step volunteer self-sign-up flow for selecting primary and secondary deployments, choosing task categories, scheduling shifts, entering volunteer details, and reviewing the application before confirmation.

## Changes

- **Booking modal (`index.html`):**
  - Added the seven-step flow, including the Volunteer Profile form and Review and Submit summary.
  - Added all requested volunteer and emergency contact fields, with grouped Basic Information, Contact Information, and Emergency Contact sections.
  - Added the Please note confirmation dialog that appears from the final submit action.
- **Booking behavior (`app.js`):**
  - Require deployment area and venue selections in Steps 1 and 3 and one task category in Steps 2 and 4.
  - Show task names without slot counts or progress bars.
  - Add month navigation and shift selection with the 42-hour minimum and two-shifts-per-day limit.
  - Validate required volunteer information, including name and phone number formats, and keep Review and Submit disabled until all fields are valid.
  - Summarize deployment, task category, shift, volunteer, and emergency contact selections in Step 7.
  - Hide Continue while a deployment dropdown is open, lock modal scrolling behind the final notice, and close the booking modal after confirmation.
  - Add reduced-motion-aware modal and step entrance animations.
- **Booking styles (`styles.css`):**
  - Added responsive layouts for the volunteer form and review summary, plus modal, step, and validation error styling.
- **Shift data (`data/booking-shifts.json`):**
  - Made the May 21 Night Shift available alongside the other shifts.
- **Specification (`docs/SIGNSELFMOD1215.md`):**
  - Added the feature requirements and acceptance criteria.

## Validation

- Automated and browser tests were not run.
- The submission flow currently confirms the application for the browser session; server-side registration is not included.
