// Único acceso a la API de la tienda (ctv-infrastructure-api-01, rutas /store):
// pública, sin token y solo GET. STORE_API_URL no lleva NEXT_PUBLIC_ porque solo
// se llama desde el servidor.
export async function storeFetch(
  path: string,
  params: Record<string, string>,
  options: { revalidate?: number } = {},
): Promise<Response> {
  const baseUrl = process.env.STORE_API_URL;
  if (!baseUrl) throw new Error("STORE_API_URL is not set");

  const url = `${baseUrl}${path}?${new URLSearchParams(params).toString()}`;
  return options.revalidate === undefined
    ? fetch(url)
    : fetch(url, { next: { revalidate: options.revalidate } });
}
