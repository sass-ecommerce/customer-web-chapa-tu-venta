const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);

// Ola que se repite cada 200 unidades: al desplazarla justo eso, no se nota el
// corte de la animación.
const WAVE =
  "M0 20 Q50 0 100 20 T200 20 T300 20 T400 20 T500 20 T600 20 T700 20 T800 20 T900 20 T1000 20 T1100 20 T1200 20 T1300 20 T1400 20 V60 H0Z";

export function BeachScene() {
  return (
    <div className="bch-scene" aria-hidden="true">
      <svg className="bch-sun" viewBox="-50 -50 100 100">
        <g className="bch-sun-rays">
          {RAYS.map((angle) => (
            <line
              key={angle}
              x1="30"
              x2="42"
              y1="0"
              y2="0"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        <circle r="22" />
      </svg>
      {["back", "middle", "front"].map((layer) => (
        <svg
          key={layer}
          className={`bch-wave bch-wave-${layer}`}
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
        >
          <path d={WAVE} />
        </svg>
      ))}
    </div>
  );
}
