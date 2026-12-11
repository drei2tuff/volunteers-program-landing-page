# VOLCAL1211: Add Volunteer Activities Calendar

## Summary

Add a Calendar of Activities section above the existing Upcoming Volunteer Opportunities section. Visitors can browse events by month, week, or list; filter by program or past activity; and open event details without removing the current opportunity cards or their filters.

## Changes

- **HTML (`index.html`):**
  - Added the Calendar of Activities section, program filters, FullCalendar assets, and accessible event details modal.
  - Preserved the existing Upcoming Volunteer Opportunities section and its `#opportunities` anchor.
  - Added a Past Activities filter alongside All Events.
- **CSS (`styles.css`):**
  - Styled the calendar to match the landing page and added responsive spacing and controls.
  - Added consistent light program colors, gray styling for completed events, and tile hover effects.
  - Centered Week event labels horizontally and vertically, centered Month labels, and added tile padding.
- **JavaScript (`app.js`):**
  - Integrated FullCalendar month, week, and list views with a consistent calendar height and internal scrolling.
  - Added independent program and past-activity filtering. All Events includes past and upcoming events.
  - Added timed event data, category-based colors, completed-event styling, modal interactions, and a reduced-motion-aware scroll reveal.
  - Added one December 5, 2026 QC EcoSulong sample event to preview Past Activities; it is not confirmed production data.
- **Documentation (`docs/VOLCAL1211.md`):**
  - Updated the feature specification with the final behavior and visual requirements.

## Validation

- `git diff --check` (passed)
- Browser and automated tests were not run.
