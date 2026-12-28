import type { TenantBranding } from "@/lib/api/tenants";

export function StoreLogo({
  branding,
  storeName,
}: {
  branding: TenantBranding;
  storeName: string;
}) {
  if (branding.logoUrl) {
    return (
      <img
        src={branding.logoUrl}
        alt=""
        className="size-8 shrink-0 rounded-full border border-gray-100 object-cover"
      />
    );
  }
  if (branding.logoEmoji) {
    return <span className="text-xl">{branding.logoEmoji}</span>;
  }
  // Monogram so a store without a logo still has a mark next to its name.
  return (
    <span className="bg-brand-accent flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white uppercase">
      {storeName.charAt(0)}
    </span>
  );
}
