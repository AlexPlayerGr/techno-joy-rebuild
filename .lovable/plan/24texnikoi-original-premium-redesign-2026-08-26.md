# 24texnikoi — Original premium redesign

Goal: keep the useful skeleton (especially "Οι Υπηρεσίες που καλύπτουμε"), but rebuild the page so it reads as an original, trust-building brand instead of a copy of the original site.

## Look and feel

- Typography: Sora for headings, Manrope for body — both loaded via `<link>` in the root route, with Greek subset. Clean, simple, natural Greek text; no condensed all-caps display face.
- Palette: charcoal `#101214` / surface `#1B1F24` / electric blue `#2F6BFF` / light `#F4F6F8`, expressed as OKLCH tokens in `src/styles.css`. Retire the red/yellow copycat brand colours.
- Restrained motion: subtle hover lifts, no heavy gradients or glow.

## New page structure

1. **Header** — new wordmark (not the "210 365 24 24" lockup), simple nav, one blue CTA "Ζήτησε τεχνικό".
2. **Hero** — split layout: strong Greek headline, one-line promise, single search/request form (εργασία + περιοχή), and a small credibility strip (ελεγμένοι τεχνικοί, δωρεάν προσφορές, 24/7).
3. **Trust bar** — 3–4 compact proof points with numbers (χρόνος απόκρισης, ολοκληρωμένες εργασίες, μέση βαθμολογία, κάλυψη Ελλάδας).
4. **Πώς λειτουργεί** — 3 numbered steps (περιγράφεις την εργασία → λαμβάνεις προσφορές → επιλέγεις τεχνικό).
5. **Οι Υπηρεσίες που καλύπτουμε** — kept as the centrepiece, same 19 specialties, restyled as a calm icon grid/cards with the new tokens.
6. **Η εγγύησή μας** — trust section: verified professionals, transparent pricing, guarantee on work, support. This is the main "trust relationship" block.
7. **Είπαν για εμάς** — testimonials restyled with rating and cleaner cards.
8. **Για τεχνικούς** — single dark band inviting professionals to join (replaces the four repeated registration cards).
9. **Συχνές ερωτήσεις** — short FAQ accordion (κόστος, χρόνος, κάλυψη, εγγύηση).
10. **Footer** — contact, services links, legal line.

Removed: duplicated CTA sections and the 4-card registration row, which made the page feel templated.

## Technical notes

- Rewrite tokens in `src/styles.css` (`@theme inline` + `:root`/`.dark`) with the new palette and `--font-display: Sora`, `--font-sans: Manrope`; drop `--brand-red`/`--brand-yellow` usage.
- Rewrite `src/routes/index.tsx` with the sections above; keep the `head()` meta, update titles/descriptions to the new positioning.
- FAQ uses the existing shadcn accordion; no backend, forms stay presentational.
- New hero image asset generated to fit the new palette (the current one stays only if it still matches).
