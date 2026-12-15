# SIGNGRPMOD1215: Add Three-Step Group Volunteer Sign-Up

## Summary

Add a three-step group registration flow to the existing booking modal. A point person can download the official Excel template, upload and validate a completed workbook, review and confirm each member, edit or delete roster entries, and inspect the final group summary before submission.

## Changes

- **Booking modal (`index.html`):**
  - Added group-specific Upload Excel, Review Members, and Review and Submit steps while retaining the self-sign-up flow.
  - Added the Group / Company Name field, template download, `.xlsx` upload control, member review cards, edit form, and Step 3 member summary table.
  - Reused the Please note dialog for the final group submission confirmation.
- **Group booking behavior (`app.js`):**
  - Validate the workbook against its sheet names, headers, named ranges, and required formulas.
  - Reject incomplete member rows and schedules; validate IDs, email addresses, dates, shifts, and per-day shift limits.
  - Add member Confirm, Edit, and Delete actions. Require all remaining members to be confirmed before continuing.
  - Allow edits to member contact, deployment, category, and shift details, with Save and Cancel; saved edits require confirmation again.
  - Summarize the current roster and open the shared Please note dialog from Submit.
- **Styles (`styles.css`):**
  - Add responsive group-specific form, member cards, edit schedule controls, action buttons, and summary table, consistent with the self-sign-up modal.
- **Template asset:**
  - Add `assets/palarong-group-registration-template.xlsx` for the download action and workbook validation reference.
- **Specification (`docs/SIGNGRPMOD1215.md`):**
  - Document the three-step group flow, validation, member review behavior, and acceptance criteria.

## Validation

- `node --check app.js`
- `git diff --check`
- Browser tests were not run.
- Group submission currently confirms the roster for the browser session; server-side registration is not included.
