"use client";

import { cn } from "@/lib/utils/cn";

/**
 * Architectural hairline champagne corner filigree inspired by engraved
 * invitations and haute horlogerie presentation boxes.
 */
export function CornerFiligree({
  className,
  color = "#D8B56D",
}: {
  className?: string;
  color?: string;
}) {
  const cornerProps = {
    viewBox: "0 0 28 28",
    fill: "none",
    "aria-hidden": true as const,
  };

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      <svg {...cornerProps} className="absolute top-3 left-3 h-5 w-5 opacity-60">
        <path d="M1 22V1H22" stroke={color} strokeWidth="1" />
        <path d="M5 12V5H12" stroke={color} strokeWidth="0.65" strokeOpacity="0.6" />
        <circle cx="5" cy="5" r="1.2" fill={color} />
      </svg>
      <svg {...cornerProps} className="absolute top-3 right-3 h-5 w-5 rotate-90 opacity-60">
        <path d="M1 22V1H22" stroke={color} strokeWidth="1" />
        <path d="M5 12V5H12" stroke={color} strokeWidth="0.65" strokeOpacity="0.6" />
        <circle cx="5" cy="5" r="1.2" fill={color} />
      </svg>
      <svg {...cornerProps} className="absolute bottom-3 left-3 h-5 w-5 -rotate-90 opacity-60">
        <path d="M1 22V1H22" stroke={color} strokeWidth="1" />
        <path d="M5 12V5H12" stroke={color} strokeWidth="0.65" strokeOpacity="0.6" />
        <circle cx="5" cy="5" r="1.2" fill={color} />
      </svg>
      <svg {...cornerProps} className="absolute bottom-3 right-3 h-5 w-5 rotate-180 opacity-60">
        <path d="M1 22V1H22" stroke={color} strokeWidth="1" />
        <path d="M5 12V5H12" stroke={color} strokeWidth="0.65" strokeOpacity="0.6" />
        <circle cx="5" cy="5" r="1.2" fill={color} />
      </svg>
    </div>
  );
}

/**
 * Embossed champagne metallic circular seal crest for keepsake letters,
 * recipient reveals, and time capsules.
 */
export function KeepsakeSeal2027({
  label = "2027",
  sublabel = "EDITION",
  size = "md",
  className,
}: {
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm" ? "h-12 w-12" : size === "lg" ? "h-20 w-20" : "h-16 w-16";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-full",
        "bg-gradient-to-br from-[#F0CE8A] via-[#D8B56D] to-[#9E7B3A]",
        "shadow-[0_10px_28px_-8px_rgba(216,181,109,0.55),inset_0_1px_1px_rgba(255,253,249,0.65),inset_0_-2px_4px_rgba(68,48,14,0.45)]",
        dims,
        className,
      )}
    >
      <div className="flex h-[82%] w-[82%] flex-col items-center justify-center rounded-full border border-[#3E2C0D]/30 bg-gradient-to-br from-[#F4DAA1]/35 to-transparent">
        <span className="font-display text-[11px] leading-none font-bold tracking-[0.06em] text-[#1A1308]">
          {label}
        </span>
        <span className="mt-0.5 font-mono text-[6px] leading-none tracking-[0.22em] text-[#2A1E0B]/80">
          {sublabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Haute horlogerie 60-tick radial bezel framing the live New Year 2027 timepiece.
 */
export function HorologicalDialBezel({ className }: { className?: string }) {
  const ticks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <circle
        cx="180"
        cy="180"
        r="172"
        stroke="url(#nyBezelRim)"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <circle
        cx="180"
        cy="180"
        r="156"
        stroke="#D8B56D"
        strokeWidth="0.6"
        strokeOpacity="0.28"
        strokeDasharray="2 6"
      />
      {ticks.map((i) => {
        const angle = (i * 6 - 90) * (Math.PI / 180);
        const isMajor = i % 5 === 0;
        const inner = isMajor ? 160 : 165;
        const outer = 171;
        const x1 = 180 + Math.cos(angle) * inner;
        const y1 = 180 + Math.sin(angle) * inner;
        const x2 = 180 + Math.cos(angle) * outer;
        const y2 = 180 + Math.sin(angle) * outer;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={isMajor ? "#F0CE8A" : "#D8B56D"}
            strokeWidth={isMajor ? "1.4" : "0.7"}
            strokeOpacity={isMajor ? "0.72" : "0.3"}
          />
        );
      })}
      <defs>
        <linearGradient id="nyBezelRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0CE8A" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#7767C8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#59BDB4" stopOpacity="0.65" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Ceremonial Roman-numeral editorial rule for numbered story chapters.
 */
export function EditorialRomanRule({ numeral }: { numeral: string }) {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <span className="font-display text-sm tracking-[0.2em] text-metallic-gold">
        {numeral}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-champagne-gold/55 to-transparent" />
    </div>
  );
}

/**
 * Delicate `2026 → 2027` vault seal line for Memory Capsules.
 */
export function VaultTimelineBadge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "inline-flex items-center gap-3 rounded-full border border-champagne-gold/30 bg-[#080B18]/80 px-4 py-1.5 backdrop-blur-md",
        className,
      )}
    >
      <span className="font-mono text-[10px] tracking-[0.2em] text-soft-silver/80">
        2026
      </span>
      <span className="h-px w-8 bg-gradient-to-r from-soft-silver/40 via-metallic-gold to-luminous-turquoise/70" />
      <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-metallic-gold">
        2027
      </span>
    </div>
  );
}
