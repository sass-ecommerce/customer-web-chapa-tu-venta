import type { TenantBranding } from "@/lib/api/tenants";
import { StoreLogo } from "@/components/home/store-logo";

export function AuthHeader({
  branding,
  storeName,
  title,
  message,
}: {
  branding: TenantBranding;
  storeName: string;
  title: string;
  // Text that ends right before the store's name.
  message: string;
}) {
  return (
    <div data-slot="auth-header" className="mb-8 text-center">
      <div className="mb-4 flex justify-center">
        <StoreLogo branding={branding} storeName={storeName} size="lg" />
      </div>
      <h1 className="font-display text-brand-dark mb-2 text-3xl font-bold">
        {title}
      </h1>
      <p className="text-sm text-gray-500">
        {message}{" "}
        <span className="text-brand-dark font-semibold break-words">
          {storeName}
        </span>
      </p>
    </div>
  );
}
