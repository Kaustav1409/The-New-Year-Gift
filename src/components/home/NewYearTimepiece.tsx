"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  computeHourglassState,
  computeInfinityTurnPose,
  type HourglassState,
} from "@/lib/countdown/hourglassModel";

interface SandGrain {
  x: number;
  y: number;
  vy: number;
  r: number;
  alpha: number;
  gold: boolean;
}

/**
 * Living Luxury 2026 -> 2027 Crystal Hourglass & Celestial Timepiece.
 *
 * - Sand levels derive strictly from canonical wall-clock countdown progress
 *   (`computeHourglassState`) — never from accumulated animation frames.
 * - Outer celestial dial rotates strictly anticlockwise deterministically.
 * - Subtle infinity-inspired (lemniscate) turning pose gives living depth.
 * - Pauses off-tab, respects `prefers-reduced-motion`, zero external 3D deps.
 */
export function NewYearTimepiece({
  targetYear = 2027,
  timeZone,
  celebrating = false,
  overrideNowMs,
  showControls = false,
  onMidnightReached,
}: {
  /** @deprecated Canonical wall-clock countdown is now always used when live. */
  progressPercent?: number;
  targetYear?: number;
  timeZone?: string;
  celebrating?: boolean;
  /** Controlled timestamp strictly for automated tests/previewing states. */
  overrideNowMs?: number;
  showControls?: boolean;
  onMidnightReached?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const midnightFiredRef = useRef(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [motionPaused, setMotionPaused] = useState(false);
  const [liveState, setLiveState] = useState<HourglassState | null>(null);

  useEffect(() => {
    const update = () => {
      const now = overrideNowMs ?? Date.now();
      const next = computeHourglassState(targetYear, now, timeZone);
      setLiveState(next);
      if (next.isComplete && !midnightFiredRef.current) {
        midnightFiredRef.current = true;
        onMidnightReached?.();
      }
    };

    update();
    if (overrideNowMs !== undefined) return;
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetYear, timeZone, overrideNowMs, onMidnightReached]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 360;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    const grains: SandGrain[] = Array.from({ length: 48 }, (_, i) => ({
      x: cx + (Math.random() - 0.5) * 4,
      y: cy + Math.random() * 88,
      vy: 0.75 + Math.random() * 1.25,
      r: Math.random() * 1.45 + 0.5,
      alpha: Math.random() * 0.65 + 0.32,
      gold: i % 6 !== 0,
    }));

    const drawFrame = (nowMs: number) => {
      const state = computeHourglassState(targetYear, nowMs, timeZone);
      const isFinale = celebrating || state.isComplete;
      const pose = computeInfinityTurnPose(
        nowMs,
        state.isComplete,
        prefersReduced || motionPaused,
      );

      ctx.clearRect(0, 0, size, size);

      // 1. Ambient celestial aura
      const aura = ctx.createRadialGradient(cx, cy, 16, cx, cy, 168);
      aura.addColorStop(
        0,
        isFinale ? "rgba(89, 189, 180, 0.28)" : "rgba(240, 206, 138, 0.22)",
      );
      aura.addColorStop(0.45, "rgba(119, 103, 200, 0.16)");
      aura.addColorStop(1, "rgba(4, 6, 14, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 168, 0, Math.PI * 2);
      ctx.fill();

      // 2. Anticlockwise rotating celestial bezel dial
      ctx.save();
      ctx.translate(cx, cy);
      const dialRad = (pose.dialAngleDeg * Math.PI) / 180;
      ctx.strokeStyle = "rgba(216, 181, 109, 0.36)";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.arc(0, 0, 152, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating ticks & constellation arc (strictly anticlockwise)
      ctx.save();
      ctx.rotate(dialRad);
      for (let i = 0; i < 60; i += 1) {
        const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
        const major = i % 5 === 0;
        const r1 = major ? 139 : 146;
        const r2 = 152;
        ctx.strokeStyle = major
          ? "rgba(240, 206, 138, 0.85)"
          : "rgba(199, 203, 213, 0.26)";
        ctx.lineWidth = major ? 1.7 : 0.85;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
        ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
        ctx.stroke();
      }

      // Orbiting anticlockwise star node
      const starX = Math.cos(-Math.PI / 2) * 152;
      const starY = Math.sin(-Math.PI / 2) * 152;
      const sg = ctx.createRadialGradient(starX, starY, 0, starX, starY, 10);
      sg.addColorStop(0, "rgba(255, 253, 249, 0.96)");
      sg.addColorStop(0.45, isFinale ? "rgba(89, 189, 180, 0.72)" : "rgba(240, 206, 138, 0.65)");
      sg.addColorStop(1, "rgba(240, 206, 138, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(starX, starY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Inner dashed meridian ring
      ctx.save();
      ctx.rotate(dialRad * 0.5);
      ctx.strokeStyle = isFinale
        ? "rgba(89, 189, 180, 0.45)"
        : "rgba(119, 103, 200, 0.34)";
      ctx.lineWidth = 0.95;
      ctx.setLineDash([4, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, 130, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Canonical progress arc (sweeping anticlockwise or clockwise from 12 o'clock)
      const progressSweep = Math.max(0.02, state.progress) * Math.PI * 2;
      ctx.strokeStyle = isFinale
        ? "rgba(89, 189, 180, 0.95)"
        : "rgba(240, 206, 138, 0.9)";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 122, -Math.PI / 2, -Math.PI / 2 + progressSweep);
      ctx.stroke();
      ctx.restore();

      // 3. Sculpted Crystal Hourglass with infinity-inspired roll & drift
      ctx.save();
      ctx.translate(cx + pose.offsetX, cy + pose.offsetY);
      ctx.rotate((pose.rollDeg * Math.PI) / 180);
      ctx.translate(-cx, -cy);

      // Slender side frame pillars (haute horlogerie brass struts)
      const drawPillar = (px: number) => {
        const pg = ctx.createLinearGradient(px - 3, cy - 98, px + 3, cy + 98);
        pg.addColorStop(0, "#9E7B3A");
        pg.addColorStop(0.4, "#F4DAA1");
        pg.addColorStop(0.75, "#D8B56D");
        pg.addColorStop(1, "#8A692C");
        ctx.fillStyle = pg;
        ctx.fillRect(px - 2, cy - 96, 4, 192);
        // Decorative center collar bead on pillar
        ctx.beginPath();
        ctx.arc(px, cy, 4.2, 0, Math.PI * 2);
        ctx.fill();
      };
      drawPillar(cx - 65);
      drawPillar(cx + 65);

      // Two curved crystal bulbs
      const drawBulb = () => {
        ctx.beginPath();
        ctx.moveTo(cx - 56, cy - 94);
        ctx.lineTo(cx + 56, cy - 94);
        ctx.bezierCurveTo(cx + 56, cy - 34, cx + 11, cy - 18, cx + 4.2, cy);
        ctx.bezierCurveTo(cx + 11, cy + 18, cx + 56, cy + 34, cx + 56, cy + 94);
        ctx.lineTo(cx - 56, cy + 94);
        ctx.bezierCurveTo(cx - 56, cy + 34, cx - 11, cy + 18, cx - 4.2, cy);
        ctx.bezierCurveTo(cx - 11, cy - 18, cx - 56, cy - 34, cx - 56, cy - 94);
        ctx.closePath();
      };

      const glassGrad = ctx.createLinearGradient(cx - 60, cy - 94, cx + 60, cy + 94);
      glassGrad.addColorStop(0, "rgba(255, 253, 249, 0.16)");
      glassGrad.addColorStop(0.35, "rgba(16, 24, 43, 0.34)");
      glassGrad.addColorStop(0.75, "rgba(23, 19, 38, 0.42)");
      glassGrad.addColorStop(1, "rgba(89, 189, 180, 0.14)");
      drawBulb();
      ctx.fillStyle = glassGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(240, 206, 138, 0.78)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Clipped interior sands synchronized mathematically to canonical P and R
      ctx.save();
      drawBulb();
      ctx.clip();

      // Upper 2026 chamber (empties with R = 1 - P, concave funnel toward neck)
      const R = state.upperSandFraction;
      if (R > 0.004) {
        const topHeight = 6 + R * 76;
        const funnelDip = Math.min(10, R * 14);
        const topGrad = ctx.createLinearGradient(cx, cy - topHeight, cx, cy);
        topGrad.addColorStop(0, "rgba(216, 181, 109, 0.55)");
        topGrad.addColorStop(0.55, "rgba(240, 206, 138, 0.88)");
        topGrad.addColorStop(1, "#FFFDF9");
        ctx.fillStyle = topGrad;
        ctx.beginPath();
        ctx.moveTo(cx - 62, cy - topHeight);
        ctx.quadraticCurveTo(cx, cy - topHeight + funnelDip, cx + 62, cy - topHeight);
        ctx.lineTo(cx, cy + 2);
        ctx.closePath();
        ctx.fill();
      }

      // Lower 2027 chamber (fills with P, rising conical mound)
      const P = state.lowerSandFraction;
      const peakY = cy + 94 - P * 78;
      if (P > 0.004) {
        const shoulderY = cy + 94 - P * 48;
        const botGrad = ctx.createLinearGradient(cx, peakY, cx, cy + 94);
        botGrad.addColorStop(0, "#FFFDF9");
        botGrad.addColorStop(0.32, "#F0CE8A");
        botGrad.addColorStop(0.75, "#D8B56D");
        botGrad.addColorStop(1, "#9E7B3A");
        ctx.fillStyle = botGrad;
        ctx.beginPath();
        ctx.moveTo(cx - 64, cy + 96);
        ctx.lineTo(cx - 52, shoulderY);
        ctx.quadraticCurveTo(cx, peakY - 12, cx + 52, shoulderY);
        ctx.lineTo(cx + 64, cy + 96);
        ctx.closePath();
        ctx.fill();
      }

      // Continuous illuminated sand stream ONLY while time remains
      if (state.streamActive) {
        const streamGrad = ctx.createLinearGradient(cx, cy - 2, cx, peakY + 4);
        streamGrad.addColorStop(0, "rgba(255, 253, 249, 0.92)");
        streamGrad.addColorStop(0.6, "rgba(240, 206, 138, 0.78)");
        streamGrad.addColorStop(1, "rgba(240, 206, 138, 0.45)");
        ctx.strokeStyle = streamGrad;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 2);
        ctx.lineTo(cx, Math.max(cy + 4, peakY + 2));
        ctx.stroke();

        for (const g of grains) {
          if (!prefersReduced && !motionPaused) {
            g.y += g.vy;
            if (g.y > Math.max(cy + 8, peakY + 4)) {
              g.y = cy + Math.random() * 6;
              g.x = cx + (Math.random() - 0.5) * 4.5;
            }
          }
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
          ctx.fillStyle = g.gold
            ? `rgba(240, 206, 138, ${g.alpha})`
            : `rgba(89, 189, 180, ${g.alpha * 0.8})`;
          ctx.fill();
        }
      }

      // Specular glass curved sheen highlights
      ctx.strokeStyle = "rgba(255, 253, 249, 0.34)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx - 42, cy - 82);
      ctx.quadraticCurveTo(cx - 38, cy - 42, cx - 12, cy - 16);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 253, 249, 0.22)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 42, cy + 82);
      ctx.quadraticCurveTo(cx - 38, cy + 44, cx - 14, cy + 18);
      ctx.stroke();

      ctx.restore();

      // Ornate central neck metallic collar
      const neckGrad = ctx.createLinearGradient(cx - 12, cy, cx + 12, cy);
      neckGrad.addColorStop(0, "#9E7B3A");
      neckGrad.addColorStop(0.5, "#FFF2CF");
      neckGrad.addColorStop(1, "#9E7B3A");
      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.roundRect(cx - 9, cy - 3.2, 18, 6.4, 3);
      ctx.fill();

      // Brushed champagne metallic top & bottom pedestal caps
      const drawCap = (y: number) => {
        const capGrad = ctx.createLinearGradient(cx - 72, y, cx + 72, y);
        capGrad.addColorStop(0, "#8A692C");
        capGrad.addColorStop(0.32, "#F6DFAA");
        capGrad.addColorStop(0.5, "#FFF7E2");
        capGrad.addColorStop(0.68, "#D8B56D");
        capGrad.addColorStop(1, "#8A692C");
        ctx.fillStyle = capGrad;
        ctx.beginPath();
        ctx.roundRect(cx - 74, y - 5.5, 148, 11, 5.5);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 253, 249, 0.35)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      };
      drawCap(cy - 96);
      drawCap(cy + 96);

      ctx.restore();
    };

    const sampleTime = () => overrideNowMs ?? Date.now();

    if (prefersReduced || motionPaused) {
      drawFrame(sampleTime());
      return;
    }

    let rafId = 0;
    let paused = false;

    const loop = () => {
      if (paused) return;
      drawFrame(sampleTime());
      rafId = window.requestAnimationFrame(loop);
    };

    const onVisibility = () => {
      if (document.hidden) {
        paused = true;
        window.cancelAnimationFrame(rafId);
      } else {
        paused = false;
        rafId = window.requestAnimationFrame(loop);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [targetYear, timeZone, celebrating, overrideNowMs, motionPaused]);

  const progressLabel = liveState
    ? `${(liveState.progress * 100).toFixed(2)}%`
    : "—";
  const isComplete = liveState?.isComplete ?? false;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative mx-auto flex h-[340px] w-[340px] max-w-full items-center justify-center sm:h-[380px] sm:w-[380px]"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({ rx: -py * 8, ry: px * 8 });
        }}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      >
        <div
          className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
          style={{
            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          <div
            aria-hidden="true"
            className="ny-pulse-glow pointer-events-none absolute inset-6 rounded-full bg-midnight-violet/45 blur-3xl"
          />
          <canvas
            ref={canvasRef}
            aria-label={`Live ${targetYear - 1} to ${targetYear} crystal hourglass timepiece, ${progressLabel} elapsed`}
            className="relative z-10 h-[310px] w-[310px] sm:h-[360px] sm:w-[360px]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-4 z-20 text-center font-mono text-[11px] font-medium tracking-[0.28em] text-soft-silver/85">
            {targetYear - 1}
          </div>
          <div
            className={
              isComplete
                ? "pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center font-mono text-sm font-bold tracking-[0.34em] text-luminous-turquoise"
                : "pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center font-mono text-xs font-semibold tracking-[0.3em] text-champagne-gold"
            }
          >
            {targetYear}
          </div>
        </div>
      </div>

      {showControls && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-champagne-gold/25 bg-[#080B18]/75 px-3 py-1 font-mono text-[11px] tabular-nums text-soft-silver/85">
            {isComplete
              ? `Welcome ${targetYear} · Complete`
              : `${targetYear - 1} Elapsed · ${progressLabel}`}
          </span>
          <button
            type="button"
            onClick={() => setMotionPaused((p) => !p)}
            aria-pressed={motionPaused}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-champagne-gold/25 bg-[#080B18]/75 px-3 py-1 text-[11px] font-medium text-champagne-gold transition-colors hover:border-champagne-gold hover:text-snow-white"
          >
            {motionPaused ? (
              <>
                <Play className="h-3 w-3" aria-hidden="true" />
                Resume Motion
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" aria-hidden="true" />
                Pause Motion
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
