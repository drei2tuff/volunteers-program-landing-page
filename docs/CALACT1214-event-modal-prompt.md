# CALACT1214 — Calendar Event Modal Styling Prompt

Use this focused prompt to implement or correct the event-details modal opened from the Calendar of Activities.

## Prompt

You are a senior frontend engineer. Update **only the Calendar of Activities event-details modal** so it matches the supplied reference screenshot showing the QC EdukAksyon activity modal. Treat that screenshot (the compact white dialog with a left-aligned title, details list, “About this activity” section, and Close / orange Register Now actions) as the visual source of truth. The other supplied screenshot is an example of the mismatch to correct: do not copy its centered title, centered details, green CTA, or missing description section.

Before editing, inspect the current modal markup, modal styles, and event-opening/closing logic in `index.html`, `styles.css`, and `app.js`. Preserve the existing event data binding, event-specific Register Now destination/action, keyboard and backdrop close behavior, Escape handling, focus return, and dialog accessibility. Keep changes scoped to `.event-modal` and its descendants; do not change the booking modal, global buttons, calendar layout, or other page sections.

### Target composition

- Render a clean white dialog centered in a dimmed page overlay. At desktop width it should be approximately 580–600px wide, with a restrained shadow and softly rounded corners (about 16–20px). Keep it visually compact; do not stretch it to fill the viewport.
- Use roughly 32px of interior padding on desktop. On small screens, reduce this to about 20–24px and ensure the dialog fits within the viewport with safe outer margins.
- Put the circular close button at the upper-right, aligned with the dialog padding. Use a pale blue-gray surface, a fine border, a dark blue-gray X, and a visible keyboard focus ring. Keep it easy to reach on mobile.
- Place the program name first as a small, left-aligned, pale-blue pill with dark-blue text. It should read as a label, not a large banner.
- Place the event title below the pill, left-aligned, bold, dark navy, and around 30–32px on desktop. Let long titles wrap naturally without overlapping the close button or clipping. On mobile, reduce the title size while keeping it prominent.
- Show Date, Time, and Location as a compact, left-aligned two-column definition list. Labels are muted blue-gray and semibold; values are dark navy. Keep labels in a consistent narrow column and values aligned in a wider column. Do not center the rows or convert them into cards.
- Separate the event metadata from the description with a thin, light blue-gray horizontal rule and comfortable vertical spacing.
- Add the heading **“About this activity”** in dark navy semibold, followed by the event description in readable muted slate-blue text, around 15–16px with relaxed line height. Preserve real event copy and allow it to wrap. When an event has no description, use the project’s existing fallback behavior or omit the description block cleanly; never show an empty heading or blank gap.
- Align actions to the bottom-right. Show a secondary pale blue-gray **Close** button followed by the primary orange **Register Now** button. Keep their heights consistent (about 44px), use rounded pill-like corners, and provide clear hover, active, and keyboard focus states. Use the existing project button conventions where possible, but ensure this modal’s primary action is orange as in the reference. Preserve the current registration action and visibility rules for events that cannot be registered for.

### Responsive and content behavior

- At narrow widths, keep the same reading order and left alignment. Let the dialog become viewport-width minus safe side margins; set a viewport-based maximum height and scroll the dialog content internally if necessary.
- Keep the close control visible and reachable when content is long. Do not clip the title, detail values, description, or actions. Allow long locations and descriptions to wrap.
- On very narrow screens, stack the metadata label/value columns only if needed to prevent squeezing, and let the action buttons wrap or stack in a predictable order without horizontal overflow.
- Do not hardcode the sample QC EdukAksyon event text into rendering. The displayed badge, title, date, time, location, description, and registration action must continue to come from the selected event.

### Accessibility and implementation constraints

- Preserve `role="dialog"`, `aria-modal`, the accessible title/description relationships, and existing focus management.
- All interactive elements must be keyboard operable with visible focus. Maintain sufficient text/background contrast.
- Keep the overlay and dialog styles scoped to the calendar modal selectors. Avoid global `.button`, heading, body, or modal rules that alter unrelated features.
- Do not replace or restructure calendar event data, add a new library, or change how events open and close.

### Acceptance criteria

- The modal matches the reference’s visual hierarchy: small program pill, left-aligned navy title, aligned metadata rows, divider, “About this activity” copy, then bottom-right Close and orange Register Now actions.
- The centered text, green primary button, and omitted description treatment shown in the mismatch screenshot are gone.
- Event-specific content and registration behavior continue to work for different events, including long titles and optional details.
- The dialog remains usable on desktop and mobile, with no clipped content or page-wide horizontal overflow.
- Closing by the close control, backdrop, or Escape still works, and focus returns to the event that opened the dialog.
- Changes affect only the Calendar of Activities event-details modal.

After implementation, report the files changed and briefly describe the modal checks performed at desktop and mobile widths.
