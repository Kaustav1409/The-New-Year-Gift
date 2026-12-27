# Phase 8 — Design System (`The New Year Gift`)

## 1. Typography Hierarchy
- **Display (`font-display` — `Bodoni Moda`):** Hero headlines (`clamp(2.8rem, 6vw, 5.25rem)`, tight `-0.02em` tracking), brand wordmark, editorial chapter titles.
- **Section Headline (`font-headline` — `DM Serif Display`):** Secondary chapter headings and keepsake titles (`clamp(1.75rem, 3vw, 2.75rem)`).
- **Editorial Serif (`font-serif` — `Cormorant Garamond`):** Personal letters, quotes, descriptions (`1.125rem–1.35rem`, relaxed `1.65` line-height).
- **Script Accent (`font-script` — `Great Vibes`):** Strictly limited to short handwritten greetings & sender signatures. Never for UI labels, buttons, or paragraphs.
- **UI Sans (`font-sans` — `Plus Jakarta Sans`):** Navigation, forms, buttons, instructions, body copy.
- **Numeric / Meta (`font-mono` — `Source Code Pro`):** Tabular countdown digits (`tabular-nums`), concise timestamps, resolution metadata.

## 2. Semantic Palette
| Role | Dark Band Token | Light Atelier Band Token |
| --- | --- | --- |
| Primary Canvas | `#080B18` (Midnight Ink) | `#F6F0E4` (Warm Ivory Paper) |
| Elevated Surface | `#10182B` (Deep Navy) | `#FFFDF9` (Pearl Cotton) |
| Primary Text | `#F7F2E8` (Soft Ivory) | `#121626` (Obsidian Ink) |
| Secondary Text | `#C7CBD5` (Moonlight Silver) | `#4B4E5E` (Slate Charcoal) |
| Primary Accent | `#D8B56D` / `#F0CE8A` (Champagne) | `#8A692C` (Brushed Bronze Gold) |
| Ambient Support | `#7767C8` (Violet) / `#59BDB4` (Teal) | `#24193E` (Deep Aubergine) |
| Hairline Divider | `rgba(216,181,109,0.22)` | `rgba(18,22,38,0.14)` |

## 3. Layout & Rhythm
- **Max Content Width:** `1280px` (`Container`), generous fluid horizontal gutters (`px-5 sm:px-8 lg:px-10`).
- **Editorial Rule:** Avoid placing every text block inside a bordered rounded card. Use hairline horizontal rules (`border-b`), generous vertical spacing (`py-20 sm:py-28`), and full-bleed photographic bands to create true magazine pacing.
- **Motion Discipline:** Calm, GPU-only `transform`/`opacity`; pauses off-tab; full `prefers-reduced-motion` support.
