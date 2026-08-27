# Plan: Clickable service squares that pre-fill the request form

## Goal
Make the service category squares under "Οι υπηρεσίες που καλύπτουμε" clickable in a useful way: clicking one pre-fills the hero request form with that service and scrolls the user to the form.

## Current state
- The hero form has two free-text inputs: "Τι εργασία χρειάζεστε;" and "Σε ποια περιοχή;".
- Service squares are already rendered as `<a href="#request">` anchors, but they carry no state and do not pre-fill anything.

## Changes

1. **Add controlled state to the hero form**
   - Introduce React state for `service` and `area`.
   - Wire both inputs as controlled components.

2. **Add a service field to the form**
   - Show the selected service as a removable chip/tag above or inside the first input area.
   - If no service is selected, the form behaves exactly as today.

3. **Make service squares set the selected service**
   - Convert each service square from a plain `#request` anchor to a button that calls `setService(label)` and then scrolls to `#request`.
   - Add subtle active/hover visual feedback so the user understands the square is interactive.

4. **Support direct links (optional but recommended)**
   - Read `?service=` from the URL on page load and pre-fill the form when present.
   - Update the URL query param when a square is clicked so the link is shareable.

5. **Preserve existing behavior**
   - The form can still be submitted without selecting a service.
   - No backend integration; this remains a frontend-only UX improvement.

## Out of scope
- Creating individual service pages.
- Saving submissions to a database.
- Changing the visual design beyond the active-state feedback for clicked squares.

## Files to edit
- `src/routes/index.tsx` — form state, service-square interaction, and optional query-param handling.
