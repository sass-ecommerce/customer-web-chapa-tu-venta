"use client";

import { useOncePerVisit } from "@/themes/shared/use-once-per-visit";

const DURATION_MS = 6000;
const COLORS = ["var(--ny-gold)", "var(--ny-champagne)", "var(--ny-night)"];

// Posiciones repartidas pero fijas: no hace falta azar para que se vea natural.
const PIECES = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: ((i * 13) % 20) / 10,
  duration: 2.6 + ((i * 7) % 12) / 10,
  color: COLORS[i % COLORS.length],
}));

export function NewYearConfetti() {
  if (!useOncePerVisit("new-year-confetti", DURATION_MS)) return null;

  return (
    <div className="ny-confetti" aria-hidden="true">
      {PIECES.map(({ left, delay, duration, color }, i) => (
        <span
          key={i}
          style={{
            left: `${left}%`,
            background: color,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        />
      ))}
    </div>
  );
}
