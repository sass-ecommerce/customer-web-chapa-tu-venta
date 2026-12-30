import Link from "next/link";
import { Button } from "@/components/ui/button";
import { tenantHref } from "@/lib/utils/tenant-href";
import type { HeroConfig } from "@/lib/config/tenants";
import type { TenantBranding } from "@/lib/api/tenants";
import { StoreLogo } from "@/components/home/store-logo";

export function Hero({
  tenant,
  branding,
  storeName,
  hero,
  storeImage,
  hasCollections,
}: {
  tenant: string;
  branding: TenantBranding;
  storeName: string;
  hero?: HeroConfig;
  // Foto propia de la tienda (colección o producto) cuando no hay `hero`.
  storeImage?: string;
  hasCollections: boolean;
}) {
  const image = hero?.image ?? storeImage;

  return (
    /* top-[100px] = top bar (36px h-9) + main navbar (64px h-16) */
    <section className="bg-[#F5F6F7] pt-[100px] pb-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[460px] flex-col overflow-hidden rounded-2xl bg-[#1A1A1A] lg:flex-row">
          {/* Left — text */}
          <div className="relative z-10 flex flex-1 flex-col justify-center space-y-6 px-8 py-12 lg:px-14">
            {/* The store's mark; its name is the title unless a custom one is set */}
            <div
              className="flex items-center gap-3 opacity-0"
              style={{
                animation:
                  "heroUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards 0.05s",
              }}
            >
              <StoreLogo
                branding={branding}
                storeName={storeName}
                size={hero ? "sm" : "lg"}
              />
              {hero && (
                <span className="min-w-0 text-sm font-bold break-words text-white">
                  {storeName}
                </span>
              )}
            </div>

            <div
              className="opacity-0"
              style={{
                animation:
                  "heroUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards 0.15s",
              }}
            >
              <h1 className="font-display text-4xl leading-[1.05] tracking-tight break-words whitespace-pre-line text-white italic sm:text-5xl lg:text-6xl xl:text-[4.5rem]">
                {hero?.heading ?? storeName}
              </h1>
              {hero?.discountLabel && (
                <p className="font-body mt-3 text-2xl font-black tracking-tight text-[#EF4444] lg:text-3xl">
                  {hero?.discountLabel}
                </p>
              )}
            </div>

            <p
              className="max-w-[260px] text-sm leading-relaxed text-white/45 opacity-0"
              style={{
                animation:
                  "heroUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards 0.25s",
              }}
            >
              {hero?.description ??
                `Bienvenido a ${storeName}. Descubre nuestros productos y encuentra lo que buscas.`}
            </p>

            <div
              className="flex flex-wrap gap-3 opacity-0"
              style={{
                animation:
                  "heroUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards 0.35s",
              }}
            >
              <Button
                asChild
                className="h-11 rounded-full border-0 bg-[#EF4444] px-7 font-semibold text-white hover:bg-[#dc2626]"
              >
                <Link href={tenantHref(tenant, "/catalog")}>
                  {hero?.ctaPrimaryLabel ?? "Ver productos"}
                </Link>
              </Button>
              {hasCollections && (
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-full border-white/20 bg-transparent px-7 font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={tenantHref(tenant, "/collections")}>
                    Ver colecciones
                  </Link>
                </Button>
              )}
            </div>

            {/* Stats */}
            {hero?.stats && hero.stats.length > 0 && (
              <div
                className="flex items-center gap-6 pt-1 opacity-0"
                style={{
                  animation:
                    "heroUp 0.55s cubic-bezier(0.16,1,0.3,1) forwards 0.45s",
                }}
              >
                {hero.stats.map(({ value, label }, i) => (
                  <div key={label} className="flex items-center gap-6">
                    <div>
                      <p className="text-base leading-none font-black text-white">
                        {value}
                      </p>
                      <p className="mt-0.5 text-[10px] tracking-wide text-white/35 uppercase">
                        {label}
                      </p>
                    </div>
                    {i < hero.stats!.length - 1 && (
                      <div className="h-6 w-px bg-white/10" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right — hero image, only when the store has one */}
          {image && (
            <div className="relative min-h-[280px] w-full overflow-hidden lg:w-[45%]">
              <img
                src={image}
                alt={storeName}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              {/* Blend into dark bg — desktop left edge */}
              <div className="absolute inset-0 hidden bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/20 to-transparent lg:block" />
              {/* Blend into dark bg — mobile top edge */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#1A1A1A]/30 to-transparent lg:hidden" />

              {/* Circular discount badge — only if discountBadge is set */}
              {hero?.discountBadge && (
                <div className="absolute top-6 right-6 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-[#EF4444] shadow-lg shadow-black/40">
                  <span className="text-[9px] leading-none font-bold text-white uppercase">
                    Hasta
                  </span>
                  <span className="text-lg leading-none font-black text-white">
                    {hero?.discountBadge}
                  </span>
                  <span className="text-[9px] leading-none font-bold text-white uppercase">
                    off
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes heroUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </section>
  );
}
