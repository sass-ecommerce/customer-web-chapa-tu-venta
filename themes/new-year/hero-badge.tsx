import { celebratedYear } from "./year";

export function NewYearHeroBadge() {
  return (
    <span className="ny-hero-badge">
      🥂 ¡Feliz Año Nuevo {celebratedYear()}!
    </span>
  );
}
