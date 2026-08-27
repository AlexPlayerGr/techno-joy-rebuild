# Header navigation simplification

Goal: make the header feel more relaxed on one line without shrinking the font.

## Changes

1. Remove the "Αρχική σελίδα" link from the desktop header navigation. The logo already scrolls to the top of the page, so the link is redundant.
2. Rename "Η εγγύησή μας" to "Εγγύηση" to shorten the label.
3. Restore the navigation font to a comfortable size (between the current tiny size and the previous oversized one) now that four shorter items remain.
4. Keep the phone number and "Ζήτησε τεχνικό" CTA in the header; the freed space should let them breathe.
5. Verify the header stays on one line at common desktop widths and that the build passes.

## Files touched

- `src/routes/index.tsx` — header nav labels and font sizing only.
