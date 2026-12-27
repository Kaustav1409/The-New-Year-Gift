import { calculateCountdown, type CountdownBreakdown } from "./newYearCountdown";

export interface HourglassState {
  countdown: CountdownBreakdown;
  /** Normalized elapsed progress P in [0, 1]. */
  progress: number;
  /** Remaining fraction R = 1 - P in [0, 1] (upper 2026 chamber). */
  upperSandFraction: number;
  /** Accumulated fraction P in [0, 1] (lower 2027 chamber). */
  lowerSandFraction: number;
  /** True while countdown time remains and sand should flow through the neck. */
  streamActive: boolean;
  /** True once actual wall clock reaches or passes midnight target. */
  isComplete: boolean;
}

export interface HourglassMotionPose {
  /** Anticlockwise Z-axis dial rotation in degrees (negative = counterclockwise). */
  dialAngleDeg: number;
  /** Gentle figure-8 / infinity-inspired roll angle in degrees. */
  rollDeg: number;
  /** Subtle Y-axis perspective yaw in degrees. */
  yawDeg: number;
  /** Subtle X-axis perspective pitch in degrees. */
  pitchDeg: number;
  /** Subtle horizontal Lissajous drift in px. */
  offsetX: number;
  /** Subtle vertical Lissajous drift in px. */
  offsetY: number;
  /** Current choreographed motion phase. */
  phaseLabel: "Upright" | "Tilting" | "Infinity Turn" | "Settling";
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes the canonical wall-clock-synchronized hourglass state directly
 * from `calculateCountdown`. Refreshing or opening in another browser at
 * the same instant always yields the identical sand levels.
 *
 * Canonical interval:
 *   T0 = Jan 1 00:00:00 of (targetYear - 1)
 *   T1 = Jan 1 00:00:00 of targetYear
 *   P  = clamp((T - T0) / (T1 - T0), 0, 1)
 *   R  = 1 - P
 */
export function computeHourglassState(
  targetYear: number = 2027,
  nowMs: number = Date.now(),
  timeZone?: string,
): HourglassState {
  const countdown = calculateCountdown(targetYear, nowMs, timeZone);
  const progress = clamp01(countdown.progressPercent / 100);
  const upperSandFraction = clamp01(1 - progress);
  const lowerSandFraction = progress;

  return {
    countdown,
    progress,
    upperSandFraction,
    lowerSandFraction,
    streamActive: !countdown.isMidnightArrived,
    isComplete: countdown.isMidnightArrived,
  };
}

/**
 * Wall-clock-deterministic anticlockwise dial rotation angle (in degrees).
 * In standard screen coordinates (x right, y down), decreasing angle rotates
 * anticlockwise (counterclockwise) as viewed from the front.
 */
export function computeAnticlockwiseDialDeg(
  nowMs: number,
  secondsPerRevolution: number = 90,
): number {
  const periodMs = Math.max(1000, secondsPerRevolution * 1000);
  const fraction = ((nowMs % periodMs) + periodMs) % periodMs / periodMs;
  return -fraction * 360;
}

/**
 * Seamless infinity-inspired (lemniscate / Lissajous) turning sequence.
 * Wall-clock deterministic so remounts and page refreshes never snap to zero.
 * Period = 28 seconds for a calm, haute-horlogerie mechanical rhythm.
 */
export function computeInfinityTurnPose(
  nowMs: number,
  isComplete: boolean = false,
  reducedMotion: boolean = false,
): HourglassMotionPose {
  if (reducedMotion || isComplete) {
    return {
      dialAngleDeg: 0,
      rollDeg: 0,
      yawDeg: 0,
      pitchDeg: 0,
      offsetX: 0,
      offsetY: 0,
      phaseLabel: "Upright",
    };
  }

  const periodMs = 28_000;
  const u = (((nowMs % periodMs) + periodMs) % periodMs) / periodMs;
  const theta = u * Math.PI * 2;

  // Infinity-inspired figure-8 trajectory (smooth, bounded, never clips frame)
  const offsetX = Math.sin(theta) * 6;
  const offsetY = Math.sin(theta * 2) * 3.5;

  // Smooth anticlockwise sway around vertical + gentle 3D perspective turn
  const rollDeg = -Math.sin(theta) * 9.5;
  const yawDeg = Math.sin(theta) * 11;
  const pitchDeg = Math.cos(theta * 2) * 4.5;

  const phaseLabel: HourglassMotionPose["phaseLabel"] =
    u < 0.2 || u > 0.85
      ? "Upright"
      : u < 0.42
        ? "Tilting"
        : u < 0.68
          ? "Infinity Turn"
          : "Settling";

  return {
    dialAngleDeg: computeAnticlockwiseDialDeg(nowMs, 90),
    rollDeg,
    yawDeg,
    pitchDeg,
    offsetX,
    offsetY,
    phaseLabel,
  };
}
