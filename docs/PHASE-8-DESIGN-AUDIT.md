# Phase 8 — Honest Design Audit (`The New Year Gift`)

**Branch:** `feat/phase-8-complete-luxury-ui-rebirth` (from `56a1a5d`)  
**Principle:** *Stop confusing decoration with luxury.*

## What Previous Phases Got Right
- Canonical wall-clock Living Luxury Hourglass (`src/lib/countdown/hourglassModel.ts`).
- Complete 4-font + UI sans/mono typography loading (`Bodoni Moda`, `DM Serif Display`, `Cormorant Garamond`, `Great Vibes`, `Plus Jakarta Sans`, `Source Code Pro`).
- Working full-stack product: gift creation, persistence, direct S3 uploads, recipient reveal, passcode lock, scheduled reveal, 16-frame Social Studio, 6 real games, Wish Wall, Memory Capsules, Resolutions, Group Rooms.
- Zero horizontal overflow, zero console errors, 99/99 unit tests passing.

## Brutally Honest Diagnosis: Why Decoration ≠ Luxury
1. **Absence of Editorial Photography:** The homepage and major experience sections leaned almost entirely on dark CSS gradients + SVG lines rather than rich, art-directed photographic imagery that immediately evokes *champagne, midnight velvet, wax-sealed letters, and reflective waterfront fireworks*.
2. **Dark-On-Dark Monotony:** Nearly every band across `/` shared the same dark navy-violet backdrop (`#080B18`). True luxury editorial design uses **deliberate light-vs-dark pacing** — anchoring a dramatic midnight hero, then opening into a warm, breathable **ivory/pearl atelier chapter**, before returning to obsidian midnight for the countdown & finale.
3. **Repetitive Card Grids:** Too many sections used the exact same bordered rounded rectangle card (`ny-glass-luxe` + corner brackets + eyebrow + title + text). Editorial storytelling needs **asymmetric magazine spreads, full-bleed photographic banners, hairline horizontal indices, and generous negative space**.
4. **Over-Decorated Surfaces vs. Restraint:** Luxury comes from proportion, photography, typographic scale, and disciplined silence — NOT putting gold hairline boxes around every piece of copy.
5. **Visual Distinction Between Screens:** `/capsule`, `/resolutions`, `/groups`, `/wish-wall`, and `/experiences` shared too similar a header + glass-box layout rather than each feeling like a distinct chapter of one boutique digital house.

## Concrete Phase 8 Rebirth Strategy
1. Introduce **4 bespoke, photorealistic editorial New Year 2027 photographs** (generated cleanly with zero text/logos/Christmas motifs) stored in `public/images/newyear/`.
2. Replace repetitive card stacks on `/` with a **magazine-grade alternating dark / ivory / full-bleed-photo narrative**.
3. Give **Experiences**, **Memory Capsules**, **Recipient Reveal**, and **Homepage** genuine photographic focal points with crisp editorial typography.
4. Keep **all working functionality, privacy controls, security headers, API contracts, and the Living Luxury Hourglass** 100% intact.
