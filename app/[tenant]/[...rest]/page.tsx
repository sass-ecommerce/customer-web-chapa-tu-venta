import { notFound } from "next/navigation";

// Sin esta ruta, una URL desconocida de una tienda real caería en
// app/not-found.tsx ("Tienda no encontrada").
export default function UnknownStorePage() {
  notFound();
}
