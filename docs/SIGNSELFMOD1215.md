# SLUG: SIGNSELFMOD1215 - Self-sign-up booking modal

**SLUG:** `SIGNSELFMOD1215`  
**Status:** Draft  
**Page:** Bayanihang QC landing page  
**Feature:** Self-sign-up booking modal  
**Reference:** Volunteer registration flow and supplied form/review layout references  
**Target files:** `index.html`, `styles.css`, `app.js`, and booking data files as needed

## Goal

Provide a clear, accessible, seven-step self-sign-up flow for a volunteer opportunity. Volunteers choose primary and secondary deployments, select a task category for each, choose shifts, enter their information, review their selections, and confirm the final notice before leaving the modal.

The modal should keep each step focused, preserve entered selections while moving backward and forward, and make invalid or incomplete information easy to identify.

## Scope

- Apply this specification to the self-sign-up booking modal opened from an opportunity's **Sign Up for Self** action.
- Keep the booking experience inside the existing modal and landing page.
- Use the seven-step progress indicator and provide Back and Continue actions appropriate to the current step.
- Keep the form and review responsive and keyboard accessible.
- Keep booking content and styles scoped to the booking modal.

## Step Flow

### Step 1: Primary Deployment Area and Venue

- Require the volunteer to choose a primary deployment area and one of that area's available venues.
- Enable Continue only after both selections are present.
- Show deployment area and venue choices in accessible dropdown/listbox controls.
- Hide Continue while either dropdown is open so it does not overlap the open option list.

### Step 2: Primary Task Category

- Require exactly one primary task category before Continue is enabled.
- Selecting a category displays its task names as informational content.
- Clicking the selected category again leaves it selected; choosing another category replaces the selection.
- Do not show task slot counts or task progress bars.

### Step 3: Secondary Deployment Area and Venue

- Require a secondary deployment area and one of its available venues.
- Do not allow the primary deployment area to be selected again as the secondary area.
- Enable Continue only after both secondary selections are present.
- Hide Continue while either deployment dropdown is open.

### Step 4: Secondary Task Category

- Require exactly one secondary task category before Continue is enabled.
- Selecting a category displays its task names as informational content.
- Clicking the selected category again leaves it selected; choosing another category replaces the selection.
- Do not show task slot counts or task progress bars.

### Step 5: Shift/Schedule

- Show a navigable calendar and the shifts available for the selected date.
- Allow volunteers to select shifts, subject to configured date availability and a maximum of two shifts per day.
- Require at least 42 volunteer hours before continuing; use the configured hours-per-shift value to calculate the required number of shifts.
- Show selected shift count, volunteer hours, remaining hours, and an hours progress indicator.
- Do not show per-shift remaining slot counts or full labels.
- Keep availability sample data local to the session unless a server-side allocation service is introduced separately.

### Step 6: Volunteer Profile

Collect the following information:

- First Name
- Last Name
- Nickname
- Age
- Contact Number
- Email Address
- Address
- Emergency Contact (Full Name)
- Emergency Contact Number
- Emergency Contact Address

Present the form in visually distinct **Basic Information**, **Contact Information**, and **Emergency Contact** groups. Use a responsive field grid and clear field labels.

All listed fields are required. Enforce the following validation before enabling **Review and Submit**:

- First Name, Last Name, and Emergency Contact Full Name accept letters, spaces, periods, apostrophes, and hyphens, and reject digits or other unsupported characters.
- Contact Number and Emergency Contact Number accept 7–15 digits. A leading plus sign, spaces, parentheses, and hyphens may be used for formatting; alphabetic characters are invalid.
- Age must be a number from 1 through 120.
- Email Address must use a valid email format.
- Show an inline error beside an invalid name or phone field and announce the error accessibly.
- Keep **Review and Submit** disabled until every required field is complete and valid.

### Step 7: Review and Submit

- Title the step **Review and Submit**.
- Show a review summary of the selections and information collected in Steps 1–6:
  - Primary deployment area, venue, and task category.
  - Secondary deployment area, venue, and task category.
  - Every selected shift, including its date, shift name, and time.
  - Volunteer and emergency contact information.
- Keep personal details readable at desktop and mobile widths; long values must wrap without breaking the layout.
- The **Submit Application** action opens the existing **Please note** confirmation dialog.
- The confirmation dialog must cover the full viewport, lock scrolling in the booking modal, and keep keyboard focus within the dialog.
- Confirming **I Understand** completes the current client-side flow and closes the booking modal.

## Modal and Navigation Behavior

- Opening the booking flow resets selections and form values for a new booking session and returns focus to the modal.
- Moving between steps uses a brief, restrained transition. Opening the modal uses a subtle entrance animation.
- Honor `prefers-reduced-motion` by disabling decorative animations.
- Back returns to the prior step while preserving that step's selections and entered information.
- The step indicator reflects the current and completed steps and names all seven steps.
- The modal closes through its close control or backdrop where applicable. While the **Please note** dialog is open, prevent dismissal except through its confirmation action.
- Keep keyboard focus inside the active modal and return focus to the control that opened the booking flow when the booking modal closes.

## Content and Data Rules

- Deployment areas, venues, task categories, task names, shift dates, shift times, capacities, and schedule rules come from the booking data sources.
- Task names and slot counts are informational; task-level role selection is not part of this flow.
- Summary values must reflect the selections made in the current booking session and must be rendered as text, not interpreted as HTML.
- The current submit behavior confirms the information for the browser session only. Do not represent it as a server-recorded application unless a submission endpoint is added.

## Out of Scope

- Server-side registration, persistence, account creation, or confirmation numbers.
- Live shared shift allocation or capacity updates.
- Selecting individual specific tasks within a task category.
- Redesigning the landing page or opportunity cards outside the booking flow.

## Acceptance Criteria

- [ ] The self-sign-up modal presents all seven named steps in order.
- [ ] Steps 1 and 3 require both an area and venue, and Continue is hidden while either dropdown is open.
- [ ] Steps 2 and 4 require one selected category and show task names without slot counts or progress bars.
- [ ] The primary deployment area cannot also be selected as the secondary deployment area.
- [ ] Step 5 calendar arrows navigate months and the shift list reflects the active date.
- [ ] Step 5 enforces the 42-hour minimum and two-shifts-per-day limit; no per-shift remaining counts or full labels appear.
- [ ] Step 6 contains all ten requested fields and is grouped and responsive.
- [ ] Step 6 rejects digits in the specified name fields, rejects letters in both phone fields, and shows inline accessible validation errors.
- [ ] Step 6 keeps Review and Submit disabled until all required fields are valid.
- [ ] Step 7 summarizes all primary/secondary deployment choices, selected shifts, and volunteer information.
- [ ] Submit opens the Please note dialog; its backdrop covers the full viewport and the booking modal cannot scroll behind it.
- [ ] Confirming the Please note dialog closes the booking modal.
- [ ] Step navigation preserves current-session values, and Back returns focus and context to the previous step.
- [ ] Modal and step animations are subtle and disabled when reduced motion is preferred.
- [ ] The flow works with keyboard and screen-reader navigation and remains usable at narrow viewport widths.
- [ ] The interface does not imply that application data is stored or submitted to a server when no backend integration is present.
