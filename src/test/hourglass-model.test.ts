import { describe, expect, it } from "vitest";
import {
  computeAnticlockwiseDialDeg,
  computeHourglassState,
  computeInfinityTurnPose,
} from "@/lib/countdown/hourglassModel";
import { getMidnightTimestamp } from "@/lib/countdown/newYearCountdown";

describe("Living Luxury Hourglass Model", () => {
  const targetYear = 2027;
  const t0 = getMidnightTimestamp(2026, "UTC");
  const t1 = getMidnightTimestamp(2027, "UTC");
  const span = t1 - t0;

  it("synchronizes start, midpoint, near-midnight, and completed states", () => {
    const start = computeHourglassState(targetYear, t0, "UTC");
    expect(start.progress).toBeCloseTo(0, 4);
    expect(start.upperSandFraction).toBeCloseTo(1, 4);
    expect(start.lowerSandFraction).toBeCloseTo(0, 4);
    expect(start.streamActive).toBe(true);
    expect(start.isComplete).toBe(false);

    const mid = computeHourglassState(targetYear, t0 + span * 0.5, "UTC");
    expect(mid.progress).toBeCloseTo(0.5, 2);
    expect(mid.upperSandFraction + mid.lowerSandFraction).toBeCloseTo(1, 6);
    expect(mid.streamActive).toBe(true);

    const near = computeHourglassState(targetYear, t1 - 60_000, "UTC");
    expect(near.progress).toBeGreaterThan(0.99);
    expect(near.upperSandFraction).toBeLessThan(0.01);
    expect(near.streamActive).toBe(true);

    const done = computeHourglassState(targetYear, t1, "UTC");
    expect(done.progress).toBe(1);
    expect(done.upperSandFraction).toBe(0);
    expect(done.lowerSandFraction).toBe(1);
    expect(done.streamActive).toBe(false);
    expect(done.isComplete).toBe(true);

    const after = computeHourglassState(targetYear, t1 + 86_400_000, "UTC");
    expect(after.isComplete).toBe(true);
    expect(after.streamActive).toBe(false);
    expect(after.upperSandFraction).toBe(0);
    expect(after.lowerSandFraction).toBe(1);
  });

  it("produces consistent deterministic sand levels across remounts", () => {
    const sample = t0 + span * 0.73;
    const a = computeHourglassState(targetYear, sample, "UTC");
    const b = computeHourglassState(targetYear, sample, "UTC");
    expect(a.progress).toBe(b.progress);
    expect(a.upperSandFraction).toBe(b.upperSandFraction);
    expect(a.lowerSandFraction).toBe(b.lowerSandFraction);
  });

  it("rotates strictly anticlockwise over elapsed time", () => {
    const a = computeAnticlockwiseDialDeg(1_000, 60);
    const b = computeAnticlockwiseDialDeg(6_000, 60);
    expect(b).toBeLessThan(a);
  });

  it("keeps infinity-inspired pose bounded and honors reduced motion / finale", () => {
    for (let t = 0; t <= 28_000; t += 2_000) {
      const pose = computeInfinityTurnPose(t, false, false);
      expect(Math.abs(pose.rollDeg)).toBeLessThanOrEqual(10);
      expect(Math.abs(pose.yawDeg)).toBeLessThanOrEqual(12);
      expect(Math.abs(pose.pitchDeg)).toBeLessThanOrEqual(5);
      expect(Number.isFinite(pose.offsetX)).toBe(true);
      expect(Number.isFinite(pose.offsetY)).toBe(true);
    }

    const reduced = computeInfinityTurnPose(12_345, false, true);
    expect(reduced.rollDeg).toBe(0);
    expect(reduced.yawDeg).toBe(0);
    expect(reduced.dialAngleDeg).toBe(0);

    const finale = computeInfinityTurnPose(12_345, true, false);
    expect(finale.rollDeg).toBe(0);
    expect(finale.phaseLabel).toBe("Upright");
  });
});
