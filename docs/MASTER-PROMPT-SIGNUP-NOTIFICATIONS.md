# Master Prompt: Bayanihang QC Sign-up and Notification UX

Use this prompt when designing, implementing, or extending the Palarong Pambansa 2027 sign-up modal and email notification experiences. Treat the feature specifications `SIGNSELFMOD1215`, `SIGNGRPMOD1215`, and `SUBNOTIF1216` as the requirements source for behavior, but use it as a base reference for this feature. Preserve their individual rules; do not merge the self and group workflows into one generic form.

## Role and objective

Act as a senior product designer and frontend engineer. Deliver a polished, accessible, responsive volunteer experience for the Palarong Pambansa 2027 Program of Bayanihang QC. The self and group registration flows live in the existing booking modal. The volunteer notification opt-in belongs in the footer contact area. Keep changes scoped to those experiences and reuse the existing page structure and design conventions.

Before implementation, inspect the existing HTML, CSS, JavaScript, data files, and the three slug specifications. Reuse established components and tokens where possible. Do not invent backend capabilities, schedule availability, workbook structure, privacy destinations, or successful submissions. When implementation details conflict with the slug specs, report the mismatch and follow the requested source-of-truth direction rather than silently changing validation rules.

## Shared visual system and tone

- Keep the page light, friendly, civic-minded, and trustworthy. The visual language is clean and community-focused, with white surfaces, clear typography, generous spacing, calm blue actions, warm orange accents, and green success cues.
- Reuse the site's Signika-first typography (`"Signika", "Trebuchet MS", sans-serif`) and existing CSS variables: primary blue `#004ec9`, deep blue `#064a9b`, orange `#fb792e`, and green `#174d36`. Use the existing slate/blue-gray text and border treatments for supporting copy and neutral states instead of introducing an unrelated palette.
- The booking flow uses a centered white dialog, readable heading hierarchy, soft rounded corners, clear section groupings, and distinct primary/secondary actions. The current booking dialog is capped at 680px wide. Keep the stepper and footer actions visually consistent across self and group flows.
- Use restrained shadows, borders, and feedback motion. Keep error, pending, success, disabled, selected, and focus states visually distinct and legible. Do not use color as the only signal; pair it with text, icons, or semantic state.
- Use concise, plain-language instructions. Explain why information is needed and what happens on submit. Do not imply that a client-only confirmation is a real server registration or subscription.

## Responsive scaling and layout rules

- Support a 320px minimum viewport and scale fluidly through phone, tablet, and desktop widths. Avoid fixed-width content that creates page-level horizontal scrolling.
- Booking dialog: use a viewport-constrained width with a 680px maximum; on narrow screens it fills the available width while retaining safe side gutters. Constrain its height to the available viewport and allow the dialog content to scroll vertically, keeping essential actions reachable.
- Stepper: keep all steps named and accessible. On the seven-step self flow, allow horizontal scrolling for the stepper at narrow widths rather than compressing labels until unreadable. The three-step group flow should use the available width without unnecessary overflow. Mark current and completed steps clearly.
- Forms: use multi-column grids only when there is room for comfortable field widths. Collapse to one column on phones. Let labels and helper/error text wrap; never clip long values. Keep controls full-width within their grid cell and provide usable touch targets.
- Schedule step: arrange calendar and shift choices side by side when space permits; stack them on narrow screens. Keep date navigation and selected-shift/hour totals visible and understandable when stacked.
- Review: let personal and roster values wrap safely. Group summary tables may scroll horizontally inside their own labeled container on small screens; do not make the entire page scroll sideways.
- Footer notification form: align email input and Subscribe action horizontally where there is room, and stack them on narrow screens. At no size should the action or consent control be hidden or require horizontal scrolling.
- Status toast: keep it within the viewport and safe-area insets. On small screens, size it to the viewport with modest gutters and allow its message to wrap.
- Respect `prefers-reduced-motion`: remove decorative transitions/animations or reduce them to effectively instant feedback.

## UX rules shared across the booking flows

- Open the correct flow from the corresponding opportunity action. Reset that flow's session data when a new booking begins. Preserve selections, form values, workbook edits, and review state while navigating backward and forward within that session.
- Keep the stepper flow-specific: self has seven steps; group has three. Use a short, restrained modal entrance and step transition. Update the current step programmatically and move focus to the new step heading when appropriate.
- Provide clear Back and Continue/Next actions. Disable progression until that step's required data is valid. Hide Continue while a deployment dropdown/listbox is open so it cannot cover the options.
- Make custom selection controls keyboard-operable and screen-reader understandable. Use visible focus rings, associated labels, status/error announcements, dialog semantics, and focus management. Keep focus inside the active modal/dialog and return focus to the opener when the booking modal closes.
- The shared “Please note” confirmation is a viewport-covering modal dialog. Lock background/modal scrolling while it is open and trap keyboard focus. Do not allow backdrop or Escape dismissal while this confirmation is active; “I Understand” completes the current client-side flow and closes the booking modal.
- Render user-provided names, workbook values, and summaries as text, never as interpreted HTML.

## Self sign-up (`SIGNSELFMOD1215`)

Implement the seven steps in this exact order:

1. **Primary Deployment Area and Venue:** require both a primary area and one of its venues. Use accessible dropdown/listbox controls. Continue is enabled only when both are selected and is hidden while either dropdown is open.
2. **Primary Task Category:** require exactly one category. Selecting it displays its task names as informational content. Clicking the current choice leaves it selected; choosing another replaces it. Do not show task slot counts or task progress bars.
3. **Secondary Deployment Area and Venue:** require both values. The primary area cannot be selected again as the secondary area. Apply the same dropdown/Continue behavior as Step 1.
4. **Secondary Task Category:** same single-choice and informational task-name behavior as Step 2.
5. **Shift/Schedule:** provide a navigable calendar and date-specific available shifts from configured data. Allow no more than two shifts per day. Require at least 42 volunteer hours, calculated using the configured hours per shift. Show selected shift count, volunteer hours, remaining hours, and an hours progress indicator. Do not show per-shift remaining slot counts or full labels. Keep sample availability local to the session unless a server allocation service exists.
6. **Volunteer Profile:** collect required First Name, Last Name, Nickname, Age, Contact Number, Email Address, Address, Emergency Contact Full Name, Emergency Contact Number, and Emergency Contact Address. Group fields under **Basic Information**, **Contact Information**, and **Emergency Contact**. Use a responsive field grid. Names (first, last, emergency contact) accept letters, spaces, periods, apostrophes, and hyphens; reject digits and unsupported characters. Phone numbers accept 7–15 digits and may include a leading plus, spaces, parentheses, or hyphens; reject letters. Age is 1–120. Email must be valid. Show accessible inline errors for invalid names/phones (and clear errors for other invalid required fields). Keep **Review and Submit** disabled until every required value is present and valid.
7. **Review and Submit:** summarize primary and secondary deployment area, venue, and category; every selected shift with date, name, and time; and volunteer/emergency contact information. Wrap long values cleanly. **Submit Application** opens the shared Please note dialog.

On opening a fresh self-sign-up, reset selections and form values. Step navigation preserves current-session data. The stepper indicates current/completed steps and names all seven. Closing the booking modal returns focus to its opener. Do not claim server-side storage or registration when no endpoint exists.

## Group sign-up (`SIGNGRPMOD1215`)

Implement the three steps **Upload Excel**, **Review Members**, and **Review and Submit**, using the self modal's visual and interaction conventions.

### Upload Excel

- Require a non-empty Group / Company Name containing letters, numbers, or both.
- Explain and link to the official `assets/palarong-group-registration-template.xlsx` workbook. Use that same workbook as the upload schema; filename/extension similarity is insufficient.
- Accept `.xlsx`. Show validation progress and a clear inline error. Keep **Next** disabled until the group name and a fully validated workbook are present.
- Validate readability, the four sheets (`START HERE`, `Members`, `Member Shifts`, `Options`), expected headers, named ranges, and required formula cells.
- Require at least one complete member: first and last name, valid email, deployment area, venue, and task category. Require matching Member ID and schedule row. Require 7–10 complete date/shift pairs per member (42–60 hours at six hours per shift). Reject partial pairs, duplicate same-day shifts, more than two shifts per day, options outside the template, duplicate member IDs, and invalid emails. Treat prefilled example rows as listed members; require completion or removal.

### Review Members

- Render one review card per parsed member with full name, email, deployment, venue, category, selected dates/shifts, and shift/hour totals. Show pending/confirmed state and **Confirm**, **Edit**, and **Delete** actions.
- **Next** is disabled until at least one member remains and every remaining member has been confirmed.
- Edit inline: first/last name, email, deployment, venue, category, and schedule. Venue options depend on area; categories depend on valid area/venue combinations. Schedule choices come from template options and require 7–10 shifts with at most two per day. **Save** validates and updates session data, then returns that member to pending confirmation. **Cancel** discards edits. Align Save/Cancel consistently with the edit controls.
- Delete removes the member from the session roster and updates count and final summary. If none remain, keep Next disabled. Visually separate Delete to the left and group Edit/Confirm on the right where layout permits; stack/wrap on mobile.

### Review and Submit

- Show group/company name, member count, total shifts, and total volunteer hours.
- Show a responsive member summary table with name, email, deployment area, venue, task category, and shift/hour total. Use the latest confirmed session data after edits and deletions. Let the table scroll within its labeled wrapper on small screens.
- **Submit** opens the shared Please note dialog. Confirming **I Understand** closes the booking modal and completes only the browser-session flow.
- Do not rewrite the downloaded workbook after edits. Do not claim the roster was sent, stored, or registered without a server endpoint.

Reset group name, selected file, roster, and review state when a new group flow starts. Back navigation preserves the uploaded workbook and saved edits during the current session.

## Email notifications (`SUBNOTIF1216`)

Add a compact subscription form to the existing footer CTA/contact area. Explain that it provides email updates about volunteer opportunities and Bayanihang QC activities. Collect only a required email address and explicit consent to those updates. Consent starts unchecked; link the applicable privacy information only when an approved destination exists.

- Use a visible, programmatically associated label, `type="email"`, appropriate autocomplete, and a **Subscribe** action.
- Validate missing/malformed email accessibly and associate the error with the field. Do not submit without consent.
- Prevent duplicate submits while pending and announce pending/success/failure through a polite live status without moving focus unexpectedly.
- Show success only after the configured subscription service confirms success. On failure, preserve the email, explain the issue, and allow retry. Clear the form only when appropriate to the service response.
- If no endpoint is configured, state that subscriptions are currently unavailable; do not simulate success, retain the address, or send/store it. Do not put subscriber data in browser storage, analytics, logs, or markup. Send the address only after explicit consent and submission to an approved endpoint.

## Accessibility, validation, and privacy checklist

- Every control has an accessible name and visible focus. Required fields are identified in text and programmatically.
- Errors are concise, adjacent to their fields, programmatically associated, and announced; invalid input blocks progression. Preserve valid user input after unrelated errors.
- Pending, success, and failure messages use suitable live regions. Avoid unexpected focus movement.
- Dialogs have appropriate names/descriptions, keyboard containment, and predictable focus restoration.
- Use sufficient contrast and never convey state through color alone. Support keyboard and screen-reader use at all viewport sizes.
- Collect only fields required by the specified flow. Do not persist personally identifiable or subscription data client-side or imply a backend action that has not happened.

## Completion expectations

Implement the specified UX in the existing project conventions. Keep the workflows distinct while sharing modal patterns and visual language. Verify each acceptance criterion in the corresponding slug specification when the user requests verification. Report changed files, behavior delivered, any requirement conflicts discovered, and any service/backend limitations plainly.
