# Hero visual: replace image with floating service icons

Replace the technician photograph on the right side of the hero with a self-contained, premium service-icons composition that communicates the range of work at a glance.

## What to build

1. **New hero right panel**
   - Remove the `<img>` element that loads `hero-technician.jpg`.
   - In its place render a dark card (`bg-surface`, rounded-3xl, border white/10) containing:
     - A headline like «Διάφορες υπηρεσίες, ένα σημείο αναφοράς» or «Υπηρεσίες που καλύπτουμε» in small/title style.
     - The 15 service icons from the existing `services` array, arranged as a calm floating/bento-style cloud or staggered grid.
     - Each icon sits in a small rounded tile with its label underneath or beside it.
   - Keep the existing testimonial card overlay that currently sits on the image, but reposition it so it still reads naturally (e.g. bottom-left of the new card).

2. **Layout & sizing**
   - Maintain the existing two-column hero grid (`lg:grid-cols-[1.05fr_0.95fr]`).
   - The new visual card should fill the same height and aspect ratio as the old image container so the section does not collapse or grow.
   - Use `aspect-[4/5]` or `min-h-[420px]` to preserve vertical presence on desktop; stack naturally on mobile.

3. **Styling**
   - Use existing tokens only: `bg-surface`, `text-ink-foreground`, `border-white/10`, `bg-primary/10`, `text-primary`.
   - Icon tiles: rounded-xl, subtle border, soft hover lift (`transition hover:-translate-y-0.5`).
   - No new colors, gradients, or glows.

4. **Motion**
   - Subtle staggered fade-in on load (opacity + translateY) using CSS keyframes or the project's existing animation approach.
   - Optional very gentle continuous float on a few icons to avoid a static "clip-art" feel.
   - Keep motion restrained and performant; respect `prefers-reduced-motion`.

5. **Accessibility**
   - Each icon tile is decorative, so labels must be visible text (not icon-only).
   - The whole composition is not interactive; service selection still happens in the dedicated grid below.

## Files to change

- `src/routes/index.tsx` — replace hero image block with the new icons composition.
- `src/styles.css` — add keyframes only if the project does not already provide a fade-in utility.

## Out of scope

- No backend changes.
- No changes to the service-selection grid, request form, or navigation.
- No new image assets.
