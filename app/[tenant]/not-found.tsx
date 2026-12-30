import { PackageSearch } from "lucide-react";

// Se muestra dentro del layout, con la cabecera y el pie de la tienda.
export default function StorePageNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-[100px] text-center">
      <PackageSearch className="mb-4 size-12 text-gray-300" />
      <h1 className="font-display text-brand-dark mb-2 text-2xl font-bold">
        Página no encontrada
      </h1>
      <p className="max-w-sm text-sm text-gray-500">
        Este contenido ya no está disponible o el enlace es incorrecto.
      </p>
    </main>
  );
}
