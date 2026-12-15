# CALACT1214 — Calendar Toolbar Sizing and Responsive Prompt

Use this focused prompt to correct the Calendar of Activities toolbar controls: previous/next arrows, date-range title, and Month / Week / List buttons.

## Prompt

You are a senior frontend engineer. Refine **only the Calendar of Activities toolbar** so its sizing, spacing, and responsive behavior match the supplied reference screenshots. Inspect the FullCalendar toolbar markup and existing calendar-scoped CSS in `index.html`, `styles.css`, and `app.js` before changing anything. Preserve the existing FullCalendar controls, navigation, date title, view switching, and active-view behavior. Do not replace the calendar library or change event data, event tiles, filters, modal, or unrelated page styles.

The screenshots establish two desired states:

- **Desktop / tablet at widths ≥701px (Screenshots 1 and 3):** one compact, balanced horizontal toolbar. Previous/next arrows sit together on the left, the month-and-year title is centered, and Month / Week / List sit together on the right. The controls remain visually equivalent to the reference as the available width changes.
- **Narrow target view (Screenshot 4):** the implementer's current toolbar has oversized rounded navigation controls, oversized solid-blue view buttons, and the month title dropped onto a separate row with excessive vertical space before the calendar grid. Correct this scaling and spacing. Narrow layouts may wrap only when necessary, and must remain compact and intentional.

### Reference sizing and appearance

- Keep the toolbar to a compact height of about 40px on desktop. Do not let button groups grow to fill available width or height.
- Use a modest, consistent button height of about 38–40px. Keep arrow buttons close to square (about 40px wide) with a small chevron centered inside; do not render a large, wide pill-shaped pair.
- Join the previous and next buttons as a tight pair, with a fine border, subtle corner rounding, white or near-white background, dark blue-gray chevrons, and a light restrained shadow. Avoid a large gap between them.
- Keep Month / Week / List buttons compact and sized to their labels, approximately 45–58px wide depending on text. Use consistent height and padding, thin borders, white inactive surfaces, and subtle rounding on the outside edges of the segmented group. Do not turn every button into a large independent blue block.
- Use the saturated blue treatment only for the currently selected view. Inactive views remain light with dark-blue-gray text. Preserve clear hover, pressed, disabled, and focus-visible states.
- Center the date title visually in the available toolbar space. Use dark navy, bold weight, and a compact responsive size around 23–27px on desktop; it must remain readable without dominating the controls. The title must not overlap either button group.
- Preserve balanced side groups: navigation anchored at the left, view switcher anchored at the right, title centered between them. Avoid uneven offsets caused by centering the title only in the leftover space between unequal groups.
- Keep the gap below the toolbar modest (about 12–18px). The toolbar must not create a large blank band or push the weekday header/grid unnecessarily far down.

### Responsive behavior

- At widths **≥701px**, keep navigation, title, and view controls on one horizontal row, matching the compact proportions of Screenshots 1 and 3. Scale title and group gaps gently; avoid sudden jumps in button size.
- Below the width where all three groups fit without collision, reflow the toolbar predictably and compactly. A suitable order is navigation, centered date title, then view buttons. If wrapping is required, keep the title centered and use only the minimum vertical spacing needed.
- At narrow widths, keep touch targets usable (aim for at least 40px high) without making the controls visually oversized. View buttons should remain label-sized and must not stretch to full width unless a deliberate narrow-screen layout requires it.
- Prevent title/button overlap, clipped labels, horizontal page overflow, and accidental calendar-grid compression. Keep the toolbar and calendar grid within the calendar panel.
- Avoid excess vertical whitespace between toolbar rows and the calendar grid at every width. In particular, do not recreate Screenshot 4’s detached title and large blank gap before the weekday row.

### Implementation and quality constraints

- Scope styles to `.activities-calendar .fc` and the relevant FullCalendar toolbar/button selectors. Do not edit global button styles or other toolbars.
- Preserve FullCalendar's existing button actions, classes, accessibility semantics, and selected-view state. Do not hardcode the displayed month or year.
- Keep all controls keyboard-operable and retain visible focus indicators with sufficient contrast.
- Avoid transforms, fixed pixel offsets, or absolute positioning that only works at one screenshot size. Prefer flex/grid alignment and responsive sizing that adapts to the container.
- Do not change calendar grid height, event appearance, or event content as part of this toolbar task, except for removing excess toolbar spacing that directly pushes the grid down.

### Acceptance criteria

- At **1440px, 1024px, and 701px**, the arrows, date title, and view buttons fit in a single compact row with the same clean proportions and alignment as Screenshots 1 and 3.
- At **700px and below**, the toolbar reflows only as needed, remains compact, and keeps the title visually centered and controls reachable.
- Arrow controls are compact square-like buttons; the view buttons are label-sized; only the selected view uses the strong blue fill.
- No oversized pill navigation, oversized view controls, title collisions, clipped text, page-wide horizontal overflow, or large blank gap before the calendar grid.
- Previous / Next, Month / Week / List, active styling, and keyboard focus continue to work as before.
- Changes remain scoped to the calendar toolbar.

After implementation, report the files changed and summarize the toolbar layout checks at desktop, tablet, and narrow widths.
