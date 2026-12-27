# Phase 7.5 — The Living Luxury Hourglass Report

**Product:** The New Year Gift (*Give More Than a Wish. Give a Memory.*)  
**Branch:** `feat/phase-7-5-living-luxury-hourglass` (branched from `feat/phase-7-4-screen-by-screen-premium-ui` @ `90fad6f`)  
**Production Impact:** None (`main`, Production DB, env vars, and deployments untouched).

## 1. Architecture & Technology Choice
Built with **zero new npm dependencies** (`+1 kB` route First Load JS delta on `/` and `/countdown`) using HiDPI **Canvas2D** + CSS 3D perspective + pure canonical wall-clock math.
- Avoided bundling a heavy Three.js/WebGL dependency that would degrade mobile load time and risk SSR/WebGL context loss.
- Glass rendering uses layered specular curved highlights, radial aura glow, and multi-stop metallic gradients (honestly noted as layered 2D optical approximation, not ray-traced refraction).

## 2. Canonical Countdown Synchronization ([hourglassModel.ts](file:///d:/PROJECTS/Frost%20&%20Fizz/src/lib/countdown/hourglassModel.ts))
Reuses existing `calculateCountdown` as the **single source of truth**:
- `T0` = Jan 1 `00:00:00` of `targetYear - 1` (e.g., `2026-01-01T00:00:00`)
- `T1` = Jan 1 `00:00:00` of `targetYear` (e.g., `2027-01-01T00:00:00`)
- `P = clamp((T - T0) / (T1 - T0), 0, 1)` (elapsed fraction → lower `2027` chamber fill)
- `R = 1 - P` (remaining fraction → upper `2026` chamber fill)
- `streamActive = !isMidnightArrived`
- `isComplete = isMidnightArrived`

Wall-clock determinism guarantees refreshing the page or opening it in another browser at the same instant produces the exact same sand level (`98.86%` elapsed during live QA on Dec 27, 2026).

## 3. Living Hourglass Features ([NewYearTimepiece.tsx](file:///d:/PROJECTS/Frost%20&%20Fizz/src/components/home/NewYearTimepiece.tsx))
- **Upper `2026` Chamber:** Curved Bézier glass bulb; golden sand empties proportionally to `R` with a concave funnel depression toward the neck.
- **Central Neck:** Ornate brushed champagne-gold collar; continuous illuminated sand stream + granular falling particles strictly while `streamActive === true`.
- **Lower `2027` Chamber:** Rises proportionally to `P` with a natural conical accumulation mound.
- **Metallic Frame:** Brushed champagne-gold top/bottom pedestal caps and slender vertical structural pillars with center collar beads.
- **Anticlockwise Dial Rotation:** `computeAnticlockwiseDialDeg(nowMs, 90)` rotates the 60-tick celestial dial ring and orbiting star node **strictly anticlockwise** (counterclockwise, negative angle in screen coordinates), deterministic from wall-clock time.
- **Infinity-Inspired Turning Sequence:** `computeInfinityTurnPose(nowMs)` executes a seamless 28-second lemniscate / Lissajous figure-8 roll and subtle drift without snapping to zero on remount.
- **Midnight 2027 Finale:** At `P === 1`, upper chamber empties, lower chamber fills completely, stream stops, hourglass settles upright, celebration teal-champagne aura activates, and `onMidnightReached` fires **idempotently once** ([CountdownCelebration.tsx](file:///d:/PROJECTS/Frost%20&%20Fizz/src/components/countdown/CountdownCelebration.tsx)).
- **Accessibility & Performance:** Respects `prefers-reduced-motion`, pauses off-tab via `visibilitychange`, and exposes an explicit `Pause Motion` / `Resume Motion` toggle on `/countdown`.

## 4. Verification Results
| Check | Result |
| --- | --- |
| `npm run typecheck` | **0 errors** |
| `npm test` (Vitest) | **18/18 files, 99/99 tests passed** (includes 4 new tests in [hourglass-model.test.ts](file:///d:/PROJECTS/Frost%20&%20Fizz/src/test/hourglass-model.test.ts)) |
| `npm run build` (Next.js 15.5.31) | **0 errors, 43 routes compiled** (`/` & `/countdown` `114 kB`) |
| Live canvas motion (`t=0ms` vs `t=2600ms`) | **`HOURGLASS_ANIMATED=true`** |
| `Pause Motion` → `Resume Motion` toggle | **`MOTION_TOGGLE_OK=true`** |
| `prefers-reduced-motion: reduce` | **HTTP 200, 0 errors** |
| Responsive viewports on `/countdown` | **7/7 0 overflow:** `360×800`, `390×844`, `430×932`, `768×1024`, `1024×768`, `1440×900`, `1920×1080` |
| Console / hydration errors | **0** |

## 5. Screenshots Captured & Visually Inspected
- `p75-hourglass-desktop.png`
- `p75-hourglass-infinity-motion.png` (2.6s later — visible anticlockwise dial advance + hourglass tilt + distant teal firework!)
- `p75-hourglass-home.png`
- `p75-hourglass-mobile.png`

## 6. Git & Production Safety
- `main`: **Untouched**
- Production DB, env vars, secrets, and deployment: **Untouched**
- Next step: Review the Vercel Preview deployment and approve PR merge into `main`.
