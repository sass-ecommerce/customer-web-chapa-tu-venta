"use client";

import { useOncePerVisit } from "@/themes/shared/use-once-per-visit";

const DURATION_MS = 7000;

// Repartidas pero fijas, sin azar.
const BUBBLES = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 41) % 100,
  size: 10 + ((i * 7) % 5) * 6,
  delay: ((i * 11) % 24) / 10,
  duration: 3.2 + ((i * 5) % 12) / 10,
}));

export function BeachBubbles() {
  if (!useOncePerVisit("beach-bubbles", DURATION_MS)) return null;

  return (
    <div className="bch-bubbles" aria-hidden="true">
      {BUBBLES.map(({ left, size, delay, duration }, i) => (
        <span
          key={i}
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        />
      ))}
    </div>
  );
}
