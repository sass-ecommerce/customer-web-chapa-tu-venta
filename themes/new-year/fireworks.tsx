// x, y y tamaño en % de la portada; delay en segundos.
const BURSTS = [
  { x: 58, y: 20, size: 200, delay: 0, color: "var(--ny-gold)" },
  { x: 48, y: 84, size: 130, delay: 1.3, color: "var(--ny-champagne)" },
  { x: 68, y: 58, size: 160, delay: 2.4, color: "var(--ny-gold)" },
  { x: 90, y: 24, size: 140, delay: 3.2, color: "var(--ny-champagne)" },
];
const RAYS = Array.from({ length: 16 }, (_, i) => (i * 360) / 16);

export function NewYearFireworks() {
  return (
    <div className="ny-fireworks" aria-hidden="true">
      {BURSTS.map(({ x, y, size, delay, color }) => (
        <svg
          key={`${x}-${y}`}
          viewBox="-50 -50 100 100"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: size,
            height: size,
            color,
            animationDelay: `${delay}s`,
          }}
        >
          {RAYS.map((angle, i) => (
            <line
              key={angle}
              x1="8"
              x2={i % 2 ? 32 : 46}
              y1="0"
              y2="0"
              pathLength="1"
              transform={`rotate(${angle})`}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </svg>
      ))}
    </div>
  );
}
