import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const START_DELAY_MS = 400;

// Para los efectos de página completa (`overlay`): devuelve true durante
// `durationMs`, una sola vez por visita. Nunca en el checkout ni cuando la
// persona pidió menos animaciones.
export function useOncePerVisit(key: string, durationMs: number): boolean {
  const isCheckout = usePathname().includes("/checkout");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isCheckout) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop: ReturnType<typeof setTimeout>;
    const start = setTimeout(() => {
      try {
        if (sessionStorage.getItem(key)) return;
        sessionStorage.setItem(key, "1");
      } catch {
        // Sin almacenamiento no se puede recordar la visita: mejor no repetirlo.
        return;
      }
      setIsVisible(true);
      stop = setTimeout(() => setIsVisible(false), durationMs);
    }, START_DELAY_MS);

    return () => {
      clearTimeout(start);
      clearTimeout(stop);
    };
  }, [isCheckout, key, durationMs]);

  return isVisible && !isCheckout;
}
