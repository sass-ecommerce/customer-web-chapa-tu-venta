import { Store } from "lucide-react";

// Subdominio sin tienda. Sin nombre ni enlaces de la plataforma: quien llega
// aquí buscaba una tienda.
export default function StoreNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <title>Tienda no encontrada</title>
      <Store className="mb-4 size-12 text-gray-300" />
      <h1 className="font-display text-brand-dark mb-2 text-3xl font-bold">
        Tienda no encontrada
      </h1>
      <p className="max-w-sm text-sm text-gray-500">
        No existe una tienda en esta dirección. Revisa que el enlace esté bien
        escrito o pídeselo de nuevo a la tienda.
      </p>
    </main>
  );
}
