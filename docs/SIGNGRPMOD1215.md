# SLUG: SIGNGRPMOD1215 - Group Volunteer Sign-Up Modal

**SLUG:** `SIGNGRPMOD1215`  
**Status:** Draft  
**Page:** Bayanihang QC landing page  
**Feature:** Group sign-up booking modal  
**Reference:** Supplied group registration flow images and Excel workbook  
**Target files:** `index.html`, `styles.css`, `app.js`, `assets/palarong-group-registration-template.xlsx`

## Goal

Provide a three-step group registration flow that lets a point person identify their group, download and complete the official workbook, review each listed member, and submit a visual summary of the roster.

Use the existing self-sign-up modal's styling, responsive behavior, and interaction conventions while presenting group-specific steps and content.

## Scope

- Apply this feature to the opportunity **Sign Up for Group** action.
- Keep the group registration flow in the existing booking modal.
- Provide the three steps **Upload Excel**, **Review Members**, and **Review and Submit**.
- Use the supplied workbook as the downloadable template and as the schema for uploaded workbook validation.
- Keep all parsed and edited workbook data in the current browser session unless a server submission feature is implemented separately.

## Step 1: Upload Excel

- Show a **Group / Company Name** text field. Accept non-empty text containing letters, numbers, or both.
- Show an **Excel Template** section with brief directions and a download action for `palarong-group-registration-template.xlsx`.
- The downloaded workbook is the same workbook used to validate uploads.
- Show an **Upload Excel** file control that accepts `.xlsx` workbooks.
- Keep **Next** disabled until a non-empty group name and a validated, complete workbook are available.
- Show a progress/status message during workbook validation and a clear inline error when validation fails.

### Workbook identity validation

- Reject files that are not readable `.xlsx` workbooks.
- Require the supplied workbook structure, including the four worksheets `START HERE`, `Members`, `Member Shifts`, and `Options`.
- Require the expected headers on the `Members` and `Member Shifts` sheets, along with the template's named ranges and required formula cells.
- Do not accept another spreadsheet merely because it has a similar filename or extension.

### Workbook completion validation

- Require at least one member row and complete values for each listed member's first name, last name, email, deployment area, venue, and task category.
- Require a matching Member ID and schedule row for each member.
- Require 7–10 complete date/shift pairs per member (42–60 hours at six hours per shift).
- Reject partially completed date/shift pairs, duplicate shifts on the same date, more than two shifts on a date, and dates or shifts outside the supplied template's schedule options.
- Reject duplicate member IDs and invalid email addresses.
- Treat the supplied workbook's prefilled example member rows as listed members: each must be completed or removed before the workbook can pass validation.

## Step 2: Review Members

- Show one review card per member parsed from the workbook.
- Each card shows the member's full name, email, deployment area, venue, task category, selected dates and shifts, and total shifts/hours.
- Each member card has **Confirm**, **Edit**, and **Delete** actions.
- Display a clear pending or confirmed status for each member.
- A point person confirms a member after reviewing their details. **Next** remains disabled until at least one member remains and every remaining member is confirmed.

### Edit member

- **Edit** opens an inline editor for first name, last name, email, deployment area, venue, task category, and shift schedule.
- Venue choices depend on deployment area; task category choices depend on the area and venue. Use valid combinations from the template.
- Show the available template dates and shifts. Require 7–10 shifts and no more than two shifts per date.
- Provide **Save** and **Cancel** actions aligned to the right, matching the Edit/Confirm action placement.
- **Cancel** discards edits and restores the member's previous review state.
- **Save** validates the edited member, updates the current session's review data, and returns the member to pending confirmation so the point person reviews it again.

### Delete member

- **Delete** removes that member from the current session's group roster and updates the member count and Step 3 summary.
- If all members are deleted, keep **Next** disabled.

## Step 3: Review and Submit

- Title the step **Review and Submit**.
- Show a group summary containing the group/company name, total members, total shifts, and total volunteer hours.
- Show a responsive, horizontally scrollable member summary table with each member's name, email, deployment area, venue, task category, and shift/hour total.
- Use the latest confirmed session data, including edits and deletions.
- Label the final action **Submit**.
- Clicking **Submit** opens the existing **Please note** confirmation dialog used by self sign-up.
- While the notice is open, its backdrop covers the viewport, scrolling in the booking modal is locked, and keyboard focus stays in the notice.
- **I Understand** completes the current client-side flow and closes the booking modal.

## Modal and Navigation Behavior

- Opening a group sign-up resets the group name, selected file, roster, and review state for a new session.
- Show only the three group steps in the stepper and give each step its group-specific name.
- Provide Back from Steps 2 and 3. Returning to earlier steps preserves the uploaded workbook and saved edits in the current session.
- Use the existing booking modal's visual system and subtle entrance/step animations; honor `prefers-reduced-motion`.
- Keep the modal keyboard accessible and return focus to the group sign-up button when it closes.
- Use clear success, pending, and validation states with responsive layouts at mobile and desktop widths.

## Workbook and Data Rules

- Store the supplied template at `assets/palarong-group-registration-template.xlsx` and use it for the download action.
- The workbook allows at most ten member rows and contains separate `Members` and `Member Shifts` sheets. It defines three shifts per day for its listed May 2027 dates and supports at least seven shifts per member.
- The point person's edits and deletions affect the current browser session and review summary; they do not rewrite the downloaded workbook.
- Summary values must be rendered as text, not interpreted as HTML.
- The current **Submit** interaction confirms the roster for the browser session only. Do not imply server-side receipt, storage, or registration until a submission endpoint exists.

## Out of Scope

- Server-side storage or transmission of group registrations.
- Editing or generating a replacement Excel workbook after Step 2 changes.
- Adding or importing members outside the supplied workbook.
- Live shared shift capacity allocation.

## Acceptance Criteria

- [ ] Group sign-up opens a three-step modal styled consistently with self sign-up.
- [ ] The stepper names Upload Excel, Review Members, and Review and Submit.
- [ ] Step 1 provides the group name, official template download, and `.xlsx` upload control.
- [ ] The official template with incomplete member or shift data is rejected with a clear validation message.
- [ ] A workbook with a different sheet/header/template structure is rejected.
- [ ] Step 2 shows each listed member's details and schedule in an individual card.
- [ ] Each card has Confirm, Edit, and Delete actions; Delete is visually separated to the left and Edit/Confirm are grouped to the right.
- [ ] Edit provides valid dependent deployment choices and schedule options, with Save and Cancel.
- [ ] Saving edits returns the member to pending confirmation; canceling preserves the original values.
- [ ] Step 2 Next remains disabled until every remaining member is confirmed and at least one member remains.
- [ ] Step 3 shows group totals and a summary table for all current members.
- [ ] Step 3's Submit action opens the shared Please note dialog; confirming it closes the booking modal.
- [ ] The notice prevents background scrolling and traps keyboard focus until confirmed.
- [ ] The group flow works with keyboard and screen readers and remains usable at narrow viewport widths.
- [ ] The UI makes clear that submission is client-side only until a backend endpoint is provided.
