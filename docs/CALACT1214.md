# Calendar of Activities

**SLUG:** `CALACT1214`  
**Status:** Draft  
**Page:** Bayanihang QC landing page  
**Target section:** Calendar of Activities (`#activities-calendar`)  
**Target files:** `index.html`, `styles.css`, `app.js`

## Goal

Specify the Calendar of Activities section as a focused, accessible calendar where visitors can browse and filter BAYANIHANG QC activities and review each activity's details. This spec covers only the Calendar of Activities section.

## Current Section

- The section appears above the page's Upcoming Volunteer Opportunities section and is identified by `#activities-calendar`.
- Its heading is “Calendar of Activities,” followed by a short description of the activities visitors can find there.
- It currently includes filters for All Events, Past Activities, QC EcoSulong, QC EdukAksyon, QC SigLaro, KyuSpecial Events, and Palarong Pambansa 2027.
- The calendar is implemented with FullCalendar and currently provides Month, Week, and List views, date navigation, event filtering, and an event details modal.
- Current calendar entries are sample content and should not be treated as approved production listings.

## Scope

- Keep all specified content and interaction within `#activities-calendar` and its event-details modal.
- Retain the current section heading, description, program filters, and calendar container unless approved calendar content requires a precise update.
- Keep calendar category filtering independent and based on calendar event categories.
- Keep calendar styles scoped to the calendar section, its controls, and its modal.
- Preserve responsive behavior and keyboard access for the calendar controls and event details.

## Calendar Requirements

### Views and navigation

- Month is the initial view.
- Visitors can switch among Month, Week, and List views.
- Previous and Next controls move the displayed date range; the Today control returns to the current date range.
- The calendar keeps a consistent overall height when changing views. When a view contains more content than fits, scrolling occurs within the calendar panel.
- Week and List views show the event's actual start and end times. Month view shows compact event blocks without time labels.

### Filters

- All Events is selected initially and displays every calendar event, including past and upcoming events.
- Past Activities displays only completed events.
- Each program filter displays only events belonging to that program.
- Selecting a filter updates the active visual state and its `aria-pressed` value; exactly one filter is active at a time.
- A completed event remains visually identifiable as past when displayed under All Events or a program filter.

### Event appearance and details

- Each program uses a consistent, distinguishable event color across Month, Week, and List views.
- Completed events use a muted gray treatment across every view and program filter.
- Event text remains legible against its event background.
- Selecting an event opens a details dialog with its title, program, date, time, location, and description.
- Missing optional event details use clear fallback text rather than rendering empty fields.
- The dialog closes through its close controls, by clicking the backdrop, or by pressing Escape. Closing returns keyboard focus to the event that opened it.
- Calendar event data is kept in a maintainable structure, separate from rendering and filtering behavior.

### Accessibility and responsive layout

- Calendar filters are grouped and have accessible names and pressed states.
- Calendar navigation, view selection, event selection, and dialog controls work by keyboard and show visible focus.
- The event dialog exposes dialog semantics, an accessible title, and an appropriate description.
- At narrow viewport widths, filters wrap or scroll without clipping, and calendar controls and content remain usable.
- The section's reveal animation runs once when the section enters view and is skipped when the visitor prefers reduced motion.

## Content Rules

- Production event titles, programs, dates, times, locations, and descriptions must come from approved calendar listings.
- The current sample entries, including the December 5, 2026 QC EcoSulong preview, are placeholders and must be confirmed or replaced before production use.
- Every event must have a category matching one of the displayed program filters so that filtering is predictable.
- Use a consistent date and time convention for event data; timed activities must include both start and end datetimes.

## Out of Scope

- Changes to sections outside Calendar of Activities.
- A server-side event-management system or live calendar feed.
- Treating existing sample entries as approved production data.

## Acceptance Criteria

- [ ] `#activities-calendar` contains the Calendar of Activities heading, description, program filters, and interactive calendar.
- [ ] Month is the initial view; Month, Week, and List controls change the displayed calendar correctly.
- [ ] Date navigation moves between periods, and Today returns to the current period.
- [ ] Calendar height remains consistent across views, with excess content scrolling inside the calendar panel.
- [ ] All Events includes past and upcoming entries; Past Activities includes completed entries only; program filters show only their matching category.
- [ ] Active filter styling and `aria-pressed` state stay synchronized.
- [ ] Past entries appear gray consistently across views and filters; active entries use the consistent color assigned to their program.
- [ ] Timed activities show their actual times in Week and List views and no time labels in Month view.
- [ ] Selecting an event opens a populated, keyboard accessible details dialog; all specified close actions work and focus returns to the originating event.
- [ ] Calendar controls and content remain usable at desktop, tablet, and mobile widths.
- [ ] Calendar styles remain scoped to the section and its details dialog.
- [ ] The section reveal runs once and respects reduced-motion preferences.
- [ ] Production event information and category assignments are confirmed before release.
