# VOLCAL1211

**SLUG:** `VOLCAL1211`  
**Status:** Implemented  
**Page:** Bayanihang QC landing page  
**Target section:** New Calendar of Activities section, placed before Upcoming Volunteer Opportunities  
**Reference files:** `volunteers-program-calendar/index.html`, `app.js`, and `styles.css`  
**Target files:** `index.html`, `styles.css`, `app.js` (and, if selected, dependency metadata)

## Goal

Add an interactive Calendar of Activities section above the existing Upcoming Volunteer Opportunities section. Visitors can browse volunteer activities by month, week, or list and inspect event details, while the current opportunities cards and filters remain available below it.

Keep the landing page navigation and existing links to `#opportunities` working; they must continue to point to the existing Upcoming Volunteer Opportunities section. Integrate the calendar into the existing page style and behavior.

## Scope

- Add a separate Calendar of Activities section above the existing `#opportunities` section, containing the calendar heading, category filters, calendar container, and event details modal.
- Preserve the existing Upcoming Volunteer Opportunities section, its cards, program filters, copy, and calls to action.
- Keep the `opportunities` section ID on the existing opportunities section so navigation, calls to action, and in-page links continue to target it.
- Add FullCalendar and initialize it from the landing page's existing `app.js`.
- Keep the current `.program-tab` / `.event-card` filtering behavior and add independent calendar category filtering.
- Adapt the calendar styles to the landing page's typography, colors, layout, and responsive conventions. Keep styles scoped to the calendar feature rather than applying standalone page-wide rules.
- Keep the calendar usable at desktop, tablet, and mobile widths and honor `prefers-reduced-motion` for decorative animation.

## Calendar Content and Behavior

- Provide month, week, and list views, with month as the initial view.
- Keep the calendar table at a consistent fixed height across views; longer Week and List content scrolls within the calendar instead of resizing the section.
- Provide navigation controls for previous/next periods and the current date.
- Provide category filters for all events and the supported volunteer programs.
- Provide a Past Activities filter for events whose end time has passed. All Events includes past and upcoming events.
- Render completed events in gray across all calendar views and program filters, regardless of their program color.
- Use one consistent light event color per volunteer program: green for QC EcoSulong, blue for QC EdukAksyon, red for QC SigLaro and Palarong Pambansa 2027, and orange for KyuSpecial Events. Use dark text on these light event tiles.
- Selecting an event opens a details modal showing its title, program, date, time, location, and description.
- Timed activities use start and end datetimes, so Week and List views display their actual times instead of labeling them all-day. Month view uses solid event blocks with no time labels, matching its previous appearance.
- The modal closes using its close controls, clicking the backdrop, or pressing Escape.
- Store event data in a clear, maintainable data structure so event details and categories can be updated without editing calendar behavior.
- Confirm the approved event list, dates, categories, and details before launch. The supplied file contains sample events, and the December 5, 2026 QC EcoSulong entry is a visual preview for the Past Activities filter, not a confirmed listing.
- Define the destination and behavior for the modal's `Register Now` action. The supplied button currently has no link or handler.

## Integration Notes

- The landing page is a static HTML/CSS/JavaScript site; no framework migration is needed.
- The supplied calendar uses FullCalendar 6.1.17 through jsDelivr. Decide whether to retain the CDN include or add the library through the project's dependency setup.
- The supplied stylesheet includes global body, font, and scrollbar rules, as well as fixed decorative background blobs. Do not transplant those global rules unchanged into the landing page.
- The existing `app.js` binds filters to `.program-tab` and `.event-card`. Remove or replace that section-specific logic as part of the calendar integration while preserving unrelated page features.
- The calendar's category list and event sample data do not currently align completely: several filter categories have no sample events. Confirm the intended program categories and filter labels.
- Use the existing section shell and design tokens where practical so the calendar looks like part of this landing page.

## Out of Scope

- Replacing or redesigning other landing page sections.
- Adding a server-side event-management system or live calendar feed.
- Treating the sample events as approved or complete production data.

## Acceptance Criteria

- The Calendar of Activities appears as a separate section immediately above Upcoming Volunteer Opportunities.
- The existing opportunity cards, program filters, copy, and calls to action remain in place and functional.
- Existing navigation and calls to action targeting `#opportunities` still land on the opportunities section.
- Visitors can switch among month, week, and list views and navigate calendar periods.
- Month, week, and list views share a consistent calendar height, with overflow scrolling inside the calendar.
- Program filters show only events in the selected category, and the all-events filter restores the complete event list.
- Past Activities shows completed events; All Events includes past activities as well as upcoming events.
- Completed events appear gray in Month, Week, List, and program-filtered views.
- Events from the same program use the same color; completed events remain gray.
- Selecting an event opens a populated details modal; all specified close actions work.
- Timed events appear with their actual hours in Week and List views, while Month view retains its solid colored event blocks without time labels.
- Month and Week event tiles have a visible hover treatment, and Week tile time/title labels are centered horizontally and vertically.
- Event tiles have vertical padding for comfortable spacing around their labels.
- The calendar heading, filters, and panel reveal as the section scrolls into view; the reveal respects reduced-motion preferences.
- The registration action has an approved, working destination or behavior.
- Calendar styles do not unintentionally change the page-wide font, background, or other sections.
- Calendar controls and content remain usable on mobile and keyboard accessible.
- The calendar section uses a one-time scroll reveal and skips the animation when reduced motion is preferred.
- Production event data and category labels are confirmed before release.
