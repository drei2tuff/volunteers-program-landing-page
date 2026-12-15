# CALACT1214 — Calendar of Activities Styling Prompt

Use the prompt below to implement the Calendar of Activities visual refresh on our website's landing page.

---

## Prompt

You are a senior frontend engineer with strong product design judgment. Update the **Calendar of Activities section only** on our website.

Use the Bayanihang QC landing page’s Calendar of Activities section as the visual and interaction reference. Its specification is `docs/CALACT1214.md`; inspect its implementation in `index.html`, `styles.css`, and `app.js` for concrete visual details. The target calendar currently feels generic, with a flat beige surface and calendar controls/events that do not feel integrated into a polished section. Bring the target calendar closer to the reference’s cohesive, softly layered blue-and-mint design.

### Scope and implementation guardrails

- Limit implementation to the target page’s Calendar of Activities section, its calendar-specific controls and event presentation, and its event-details dialog when that dialog is part of calendar interaction.
- First inspect the target repository, identify the calendar component and its current styling/data boundaries, and follow the project’s existing framework, component patterns, and design tokens.
- Reuse existing target-site fonts, spacing conventions, and shared components where possible. Apply the reference’s visual language through calendar-scoped styles; do not introduce global typography, body background, button, modal, or scrollbar changes.
- Preserve the target site’s header, navigation, footer, page layout, and all unrelated sections and behavior.
- Preserve existing calendar event data, event click behavior, date calculations, and any working calendar integration. Do not replace real data with sample data.
- Keep this a presentation and usability refresh. Do not introduce a new framework, calendar library, server-side event system, or unrelated feature.

### Desired visual direction

Create a clear, welcoming, civic-service calendar that looks deliberately designed as part of the Bayanihang QC experience rather than like an unstyled calendar plugin.

- **Section background:** use a very light blue-to-white-to-mint gradient, with restrained soft blue and green ambient glows if the target’s section structure supports them. Keep the effect subtle enough that text and calendar controls remain easy to read.
- **Section hierarchy:** center and visually group the “Calendar of Activities” heading and its supporting description. Use the target’s existing heading font family, but match the reference’s strong dark-blue heading, readable muted-blue-gray description, generous vertical spacing, and constrained description width.
- **Calendar surface:** place the calendar inside a white or softly translucent white panel. Give it a fine light border, rounded corners around 18–20px, restrained shadow, and modest inner padding. If backdrop blur is used, provide a readable opaque fallback. Avoid a large uninterrupted beige block.
- **Filters:** render category filters as compact, rounded pill buttons in a centered, wrapping row above the calendar. Inactive filters should have a light surface, subtle blue border, dark muted-blue text, and a restrained shadow. The active filter should be unmistakable, using the reference’s saturated blue gradient and white text. Hover and focus states should feel responsive without shifting the layout.
- **Calendar toolbar:** visually integrate previous/next navigation with the same button language as the filters. Give the date-range title clear visual prominence in dark blue. Style Month, Week, and List view controls as a compact segmented group, with the selected view using the active blue treatment. Keep toolbar spacing balanced and avoid crowding the title.
- **Calendar grid:** use fine, low-contrast blue-gray grid lines; a pale blue weekday header; dark, legible date labels; and a subtle pale-blue highlight for today. Keep white or near-white day cells so events remain the visual focus.
- **Events:** use restrained, consistently rounded event tiles with comfortable padding, legible dark text, and a subtle depth or hover treatment. Center Month-view event labels. In Week view, center event time and title together horizontally and vertically when the event tile has enough height, while allowing long titles to wrap without clipping.
- **Program color system:** assign one consistent light, distinguishable color to each program across every calendar view. Use the reference palette as the guide: light green for QC EcoSulong, light blue for QC EdukAksyon, light red for QC SigLaro and Palarong Pambansa, and light orange for KyuSpecial Events. Use dark blue text on these light backgrounds. Completed activities should use a consistent muted slate-gray tile with white text and remain visually recognizable as past in Month, Week, and List views.
- **Event-details dialog:** if calendar events open a details dialog, style that calendar dialog to match the section: white surface, rounded corners, dark-blue title, a clear program label, neatly grouped date/time/location details, readable description, visible close control, and a blue primary action consistent with the target site. Keep it responsive, keyboard accessible, and visually distinct from the page backdrop.
- **Motion:** use short, restrained transitions for hover, focus, filter selection, and view changes. Add a one-time scroll-reveal when the Calendar of Activities section first enters the viewport: reveal the heading and description first, then the filter row, then the calendar panel with subtle upward movement and fade-in. Keep the sequence brief and do not replay it when the visitor scrolls away and back. Respect `prefers-reduced-motion` by showing the section immediately without the reveal or stagger. Avoid decorative motion that delays interaction or makes content harder to follow.

### Required calendar behavior

Preserve existing working behavior and ensure the following remains clear and usable:

- Month is the initial view, with working Month, Week, and List view switching.
- Previous and Next controls update the visible date range correctly.
- The calendar keeps a stable height across views; dense Week and List content scrolls within the calendar panel instead of making the page jump substantially.
- Category filters are independent of other page controls. All Events displays the full calendar dataset, Past Activities displays completed activities, and each program filter displays its matching events.
- Exactly one filter is visually active at a time, and its `aria-pressed` state matches the visible selection.
- Timed events show their actual start and end times in Week and List views. Month view keeps compact event blocks without time labels.
- Selecting an event opens its populated details dialog. The dialog closes through its close control, backdrop click, and Escape key, and focus returns to the event that opened it.
- If a filter produces no events in the current date range, show the calendar’s normal empty state clearly; do not remove the grid or make the layout collapse unexpectedly.

### Responsive requirements

Design and verify the section at viewport widths of **1440px, 1024px, 768px, 390px, and 320px**.

- **Wide desktop (≥1200px):** use a centered content width consistent with the target page. Keep filters in a balanced row where they fit, and keep the calendar panel broad with comfortable grid-cell spacing.
- **Tablet (768–1199px):** allow filters to wrap into well-aligned rows. Reflow the toolbar into logical groups if needed; prevent the date title, navigation, and view buttons from colliding.
- **Mobile (≤767px):** reduce section and panel padding while preserving touch targets of at least 44px for interactive controls. Let filters wrap cleanly or use a deliberate horizontal scroll row with clear affordance; never clip labels. Stack or wrap toolbar groups in a predictable order. Keep the date title visible and avoid tiny, compressed view buttons.
- On narrow screens, preserve access to all days, labels, event details, navigation, and filters. If the calendar grid needs horizontal scrolling, confine it to the calendar panel and make the behavior obvious; do not create page-wide horizontal overflow.
- The event-details dialog should fit within the viewport, scroll internally for long descriptions, and keep its close action reachable.
- The calendar section’s one-time scroll-reveal runs only when the section first enters view and is skipped for visitors who prefer reduced motion.

### Accessibility and quality bar

- Keep semantic section headings and meaningful accessible names for filter groups and calendar controls.
- All controls and event interactions must work by keyboard and have visible focus indicators with sufficient contrast.
- Preserve pressed/selected states for filters and view controls in the accessibility tree.
- Ensure event labels, dates, grid lines, controls, and focus indicators meet practical contrast requirements against their backgrounds.
- Do not communicate program or past status through color alone; retain the event’s text and other available status cues.
- Keep focus visible and unobscured, and ensure the dialog has an accessible title and appropriate dialog semantics.
- Avoid layout shifts when changing filters/views, hover effects that move surrounding content, clipped text, overlapping controls, and horizontal overflow at the specified widths.

### Acceptance criteria

- The target Calendar of Activities section has the reference’s softly layered blue/mint backdrop, polished white calendar panel, rounded blue filter pills, coordinated toolbar, fine grid styling, and cohesive event colors.
- Calendar colors and interaction states are consistent across Month, Week, and List views.
- Completed activities are muted gray in every view and filter state.
- Existing calendar data and working date/filter/event interactions remain intact.
- The section is usable at all five specified widths without clipped filters, overlapping toolbar controls, inaccessible calendar content, or page-wide horizontal scrolling.
- Keyboard navigation, visible focus, filter pressed states, reduced-motion preferences, and event dialog behavior meet the requirements above.
- The section reveal follows the specified heading → filters → calendar sequence, runs once, and is disabled when reduced motion is preferred.
- Changes are scoped to the Calendar of Activities feature and do not alter unrelated page sections or global styles.
- After implementation, summarize changed files and describe visual/interaction checks performed at desktop, tablet, and mobile widths.

---

**Reference Website** `https://drei2tuff.github.io/volunteers-program-landing-page/`  
**Reference implementation:** Calendar of Activities rules and styles in the Bayanihang QC landing page.
