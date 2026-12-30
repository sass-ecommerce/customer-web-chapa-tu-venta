import type { TenantBranding } from "@/lib/api/tenants";
import { cn } from "@/lib/utils/utils";

const SIZES = {
  sm: { box: "size-8 text-sm", emoji: "text-xl" },
  lg: { box: "size-16 text-2xl", emoji: "text-5xl" },
};

export function StoreLogo({
  branding,
  storeName,
  size = "sm",
}: {
  branding: TenantBranding;
  storeName: string;
  size?: keyof typeof SIZES;
}) {
  if (branding.logoUrl) {
    return (
      <img
        src={branding.logoUrl}
        alt=""
        className={cn(
          "shrink-0 rounded-full border border-gray-100 object-cover",
          SIZES[size].box,
        )}
      />
    );
  }
  if (branding.logoEmoji) {
    return <span className={SIZES[size].emoji}>{branding.logoEmoji}</span>;
  }
  // Monogram so a store without a logo still has a mark next to its name.
  return (
    <span
      className={cn(
        "bg-brand-accent flex shrink-0 items-center justify-center rounded-full font-bold text-white uppercase",
        SIZES[size].box,
      )}
    >
      {storeName.charAt(0)}
    </span>
  );
}
