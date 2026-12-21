# FLOWMOTION1221: Add Seamless Flowmotion Bridge Section

## Summary

Replace the existing `.programs-flowmotion` section between Welcome and Calendar with a continuous, seamless bridge that removes hard rectangular boundaries between sections. Adjacent sections keep their unique background colors; concave SVG dividers at top and bottom create visual continuity so the page reads as one flowing surface rather than separate blocks. The bridge keeps the existing card-focus volunteer programs interaction without chevron arrows, with pause-on-hover behavior.

## Changes

- **Bridge section (`index.html`, `styles.css`):**
  - Replaced `<section class="programs-flowmotion" id="programs">` with `.seamless-flowmotion` between Welcome (`#about`) and Calendar (`#activities-calendar`).
  - Removed `.programs-flowmotion` CSS block; added `.seamless-flowmotion` styles.
  - Kept Welcome section background (`#fff4d8 → #fff7eb → #c1e9e9`) unchanged.
  - Kept Calendar section background (`#eef7ff → #fff → #e1fbf2`) unchanged.
  - Added two concave SVG dividers (`seamless-flowmotion__divider--top` and `--bottom`) that blend adjacent section backgrounds without hard rectangular edges.
  - Preserved all 4 volunteer program cards (EdukAksyon, EcoSulong, Siglaro, KyuSpecial) with existing content and color themes.
  - Removed all chevron/navigation arrows; no pagination dots added.
  - Added pause-on-hover on `.seamless-flowmotion__stage`.
  - Preserved accessibility attributes (`aria-labelledby`, `role="region"`, `tabindex`, `aria-label`, SR-only heading).
- **Interaction (`app.js`):**
  - Updated all class references from `.programs-flowmotion` to `.seamless-flowmotion`.
  - Removed glow element queries (canvas/glows replaced by SVG dividers).
  - Autoplay with hover-pause retained.
- **Specification (`docs/FLOWMOTION1221.md`):**
  - Documented feature requirements, layout, behavior, out-of-scope items, and acceptance criteria.

## Validation

- `git diff --check`
- Browser testing was not performed.
- No server-side data or dynamic program loading; all content is static.
