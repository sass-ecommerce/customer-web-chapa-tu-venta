import type { TenantBranding } from "@/lib/api/tenants";

// Favicon de la tienda: su logo o, si no tiene, la misma marca que dibuja
// StoreLogo (emoji o inicial) como SVG.
export function storeIconUrl(
  branding: TenantBranding,
  storeName: string,
): string {
  if (branding.logoUrl) return branding.logoUrl;

  const background = branding.logoEmoji
    ? ""
    : '<circle cx="32" cy="32" r="32" fill="#ef4444"/>';
  const mark = (branding.logoEmoji ?? Array.from(storeName)[0] ?? "")
    .toUpperCase()
    .replace(/[<>&]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${background}<text x="32" y="33" font-family="sans-serif" font-size="38" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">${mark}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
