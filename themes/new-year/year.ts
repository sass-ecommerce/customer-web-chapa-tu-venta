const DECEMBER = 12;

// Año que se celebra, en hora de Perú: en diciembre es el que viene; después,
// el que acaba de empezar.
export function celebratedYear(now = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Lima",
    year: "numeric",
    month: "numeric",
  }).formatToParts(now);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value);
  return get("month") === DECEMBER ? get("year") + 1 : get("year");
}
