# SLUG: SUBNOTIF1216 - Volunteer Opportunity Notifications

**SLUG:** `SUBNOTIF1216`  
**Status:** Draft  
**Page:** Bayanihang QC landing page  
**Target section:** Footer (`#contact`)  
**Target files:** `index.html`, `styles.css`, `app.js`; subscription service or endpoint if available

## Assumption

This feature adds an email subscription form so visitors can receive notifications about new volunteer opportunities and Bayanihang QC activities. The repository currently has no subscription service or endpoint; the interface must not claim an address has been subscribed unless a real service confirms it.

## Goal

Give visitors a clear way to opt in to email updates about volunteer opportunities and activities, with accessible validation, transparent consent, and clear submission status.

## Scope

- Add the subscription form to the existing footer call-to-action area.
- Collect only the visitor's email address and the consent needed to send the selected updates.
- Keep the form responsive, keyboard accessible, and visually consistent with the landing page.
- Integrate with an approved subscription endpoint when one is provided. Do not invent a service, persist subscriber data in the browser, or imply a successful subscription without a confirmed response.

## Form and Behavior

- Add a short heading and description explaining that the visitor can receive volunteer opportunity and activity updates by email.
- Provide a required email field with an associated visible label, `type="email"`, and browser-appropriate autocomplete.
- Provide a required, initially unchecked consent control authorizing email updates. Link to the applicable privacy information when an approved destination is available.
- Label the submit action **Subscribe**.
- Prevent duplicate submissions while a request is in progress and provide a visible pending state.
- Validate a missing or malformed email accessibly and associate the message with the field.
- On confirmed success, show a clear status message and clear the form only if appropriate for the service response.
- On failure, keep the entered address, show a useful error, and allow retry.
- If no endpoint is configured, explain that subscriptions are not currently available and do not show a success state or collect the address.
- Announce pending, success, and failure status to assistive technology without moving focus unexpectedly.

## Privacy and Data Rules

- Do not store email addresses in local storage, session storage, analytics events, logs, or page markup.
- Send an address only after the visitor checks consent and submits the form to the approved service.
- Use the service's confirmation and error response as the source of truth for displayed status.
- Include only the minimum information needed to subscribe. Unsubscribe handling and retention must follow the connected service and approved privacy policy.

## Accessibility and Responsive Behavior

- Use a programmatically associated label and clear required-field indication.
- Ensure keyboard operation, visible focus, readable error/status text, and sufficient color contrast.
- At narrow widths, stack the field and submit control without horizontal overflow.
- Respect reduced-motion preferences for any form feedback transitions.

## Out of Scope

- Building a mailing list provider or backend endpoint.
- Sending notifications through SMS, push, or social channels.
- Selecting individual notification topics or frequencies unless a product decision defines those options.
- Importing existing contacts or subscribing visitors automatically.

## Acceptance Criteria

- [ ] The footer contains a clearly described email notification subscription form.
- [ ] The form requires a valid email address and explicit, initially unchecked consent.
- [ ] Invalid input has an accessible inline error and does not submit.
- [ ] Pending submission prevents duplicate requests and exposes an announced status.
- [ ] Success is shown only after the configured service confirms subscription.
- [ ] Failure preserves the entered address, presents an announced error, and allows retry.
- [ ] Without a configured service, the UI clearly reports that subscriptions are unavailable and never indicates success or retains the address.
- [ ] Subscriber data is not stored client-side or sent before explicit consent and submission.
- [ ] The form works with keyboard and assistive technology and remains usable on mobile.
