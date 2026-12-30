import { storeFetch } from "@/lib/api/store-client";
import { getTenantConfig } from "@/lib/config/tenants";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

export type TenantByDomainResponse = {
  code: number;
  message: string;
  data: {
    tenantId: string;
  };
};

const TENANT_BY_DOMAIN_PATH = "/tenants/by-domain";

export async function resolveTenantId(domain: string): Promise<string> {
  const res = await storeFetch(TENANT_BY_DOMAIN_PATH, { domain });

  if (!res.ok) {
    throw new Error(`Failed to resolve tenant: ${res.status}`);
  }

  const json: TenantByDomainResponse = await res.json();
  return json.data.tenantId;
}

export async function getTenantId(tenant: string): Promise<string> {
  const fromHeader = (await headers()).get("x-tenant-id");
  console.log("getTenantId tenant - Header x-tenant-id:", fromHeader);
  if (fromHeader) return fromHeader;
  throw new Error(`Failed to resolve tenantId for tenant: ${tenant}`);
}

export type TenantByDomainBrandingResponse = {
  code: number;
  message: string;
  data: {
    tenantId: string;
    name?: string | null;
    logoUrl?: string | null;
  };
};

export type TenantBranding = {
  // false solo cuando la API confirma que la tienda no existe (404); si la API
  // falla se asume que existe, para no tumbar tiendas reales.
  exists: boolean;
  name?: string;
  // URL de imagen (subida desde la app) o emoji del TenantConfig estático.
  logoUrl?: string;
  logoEmoji?: string;
  primaryColor?: string;
};

// Marca del tenant para metadata y previews: lo que el dueño configuró en la
// app (by-domain) tiene prioridad; TenantConfig queda como respaldo.
export async function getTenantBranding(
  tenant: string,
): Promise<TenantBranding> {
  const config = getTenantConfig(tenant);
  let remote: TenantByDomainBrandingResponse["data"] | null = null;
  let isUnknown = false;
  try {
    const res = await storeFetch(
      TENANT_BY_DOMAIN_PATH,
      { domain: tenant },
      { revalidate: 300 },
    );
    isUnknown = res.status === 404;
    if (res.ok)
      remote = ((await res.json()) as TenantByDomainBrandingResponse).data;
  } catch {
    console.warn(`Failed to fetch branding for tenant: ${tenant}`);
  }

  return {
    exists: !isUnknown || config !== null,
    name: remote?.name || config?.name,
    logoUrl: remote?.logoUrl || undefined,
    logoEmoji: config?.logo,
    primaryColor: config?.primaryColor,
  };
}

export type Store = { branding: TenantBranding; storeName: string };

// Marca + nombre listo para mostrar. Un subdominio sin tienda termina en
// app/not-found.tsx en vez de mostrar una tienda vacía con ese nombre.
export async function getStore(tenant: string): Promise<Store> {
  const branding = await getTenantBranding(tenant);
  if (!branding.exists) notFound();
  return { branding, storeName: branding.name || tenant };
}
