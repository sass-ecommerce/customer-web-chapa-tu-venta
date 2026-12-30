"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  ChevronRight,
  PackageSearch,
} from "lucide-react";
import type { DisplayProduct } from "@/lib/adapters/product-adapter";
import { useCartStore } from "@/lib/stores/cart-store";
import { ProductImage } from "@/components/home/product-image";
import { ProductGallery } from "@/components/product/product-gallery";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils/utils";
import { tenantHref } from "@/lib/utils/tenant-href";

const BADGE_STYLES: Record<string, string> = {
  OFERTA: "bg-brand-accent text-white border-transparent",
  NUEVO: "bg-emerald-500 text-white border-transparent",
  TOP: "bg-amber-400 text-white border-transparent",
};

// Reviews are not enabled yet, so there is no "Reseñas" tab.
const TABS = ["Descripción", "Especificaciones"] as const;
type Tab = (typeof TABS)[number];

function RelatedCard({
  product,
  tenant,
}: {
  product: DisplayProduct;
  tenant: string;
}) {
  return (
    <Link
      href={tenantHref(tenant, `/products/${product.id}`)}
      className="group block overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden bg-gray-100">
        <ProductImage
          imageUrl={product.imageUrl}
          alt={product.name}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>
      <div className="space-y-1 p-3">
        <p className="line-clamp-2 text-xs leading-snug font-medium text-gray-800">
          {product.name}
        </p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-bold text-gray-900">
            S/ {product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              S/ {product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

function NotFoundState({ tenant }: { tenant: string }) {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <PackageSearch className="mb-4 size-12 text-gray-300" />
      <h1 className="text-brand-dark mb-1 text-lg font-semibold">
        Producto no encontrado
      </h1>
      <p className="mb-6 text-sm text-gray-500">
        Este producto ya no está disponible o el enlace es incorrecto.
      </p>
      <Link
        href={tenantHref(tenant, "/catalog")}
        className="text-brand-accent text-sm font-medium hover:underline"
      >
        Ver catálogo
      </Link>
    </div>
  );
}

export function ProductDetail({
  tenant,
  productId,
  products,
  images,
}: {
  tenant: string;
  productId: string;
  products: DisplayProduct[];
  images: string[];
}) {
  const product = products.find((p) => p.id === productId);
  // Each tab is hidden when the product has no data for it.
  const tabs = TABS.filter((tab) =>
    tab === "Descripción"
      ? Boolean(product?.description)
      : Boolean(product?.attributes.length),
  );

  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(tabs[0]);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const openSheet = useCartStore((s) => s.openSheet);

  if (!product) {
    return <NotFoundState tenant={tenant} />;
  }

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        image: product.imageUrl ?? "",
        price: product.price,
        category: product.category,
      },
      quantity,
    );
    setQuantity(1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discountPct = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : product.discount;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="font-body mb-6 flex items-center gap-1.5 text-xs text-gray-500">
        <Link
          href={tenantHref(tenant, "/")}
          className="hover:text-brand-accent transition-colors"
        >
          Inicio
        </Link>
        <ChevronRight className="size-3 text-gray-300" />
        <Link
          href={tenantHref(tenant, "/catalog")}
          className="hover:text-brand-accent transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="size-3 text-gray-300" />
        <span className="max-w-[200px] truncate font-medium text-gray-800">
          {product.name}
        </span>
      </nav>

      {/* Hero */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
        {/* Images */}
        <ProductGallery
          images={
            images.length > 0
              ? images
              : product.imageUrl
                ? [product.imageUrl]
                : []
          }
          alt={product.name}
        />

        {/* Info */}
        <div className="flex flex-col gap-4">
          {product.badge && (
            <Badge
              className={cn(
                "w-fit text-[11px] tracking-wide uppercase",
                BADGE_STYLES[product.badge],
              )}
            >
              {product.badge}
            </Badge>
          )}

          <h1 className="font-display text-brand-dark text-2xl leading-tight font-bold sm:text-3xl">
            {product.name}
          </h1>

          <div className="flex items-baseline gap-3">
            <span className="text-brand-dark text-3xl font-bold">
              S/ {product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  S/ {product.originalPrice.toFixed(2)}
                </span>
                <span className="text-brand-accent text-sm font-semibold">
                  -{discountPct}%
                </span>
              </>
            )}
          </div>

          {product.category && (
            <p className="font-body text-xs text-gray-500">
              Categoría:{" "}
              <span className="font-medium text-gray-700">
                {product.category}
              </span>
            </p>
          )}

          <Separator />

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600">Cantidad:</span>
            <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-gray-50"
                aria-label="Reducir cantidad"
              >
                <Minus className="size-3.5" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-gray-50"
                aria-label="Aumentar cantidad"
              >
                <Plus className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={handleAddToCart}
              className={cn(
                "flex-1 gap-2 font-semibold text-white transition-colors duration-300",
                added
                  ? "bg-green-500 hover:bg-green-500"
                  : "bg-brand-accent hover:bg-brand-accent/90",
              )}
            >
              {added ? (
                <>
                  <Check className="size-4" />
                  Agregado al carrito
                </>
              ) : (
                <>
                  <ShoppingCart className="size-4" />
                  Agregar al carrito
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={() => setWishlisted((w) => !w)}
              className={cn(
                "flex items-center gap-2 transition-colors",
                wishlisted && "border-brand-accent text-brand-accent",
              )}
            >
              <Heart
                className="size-4"
                fill={wishlisted ? "var(--brand-accent)" : "none"}
                stroke={wishlisted ? "var(--brand-accent)" : "currentColor"}
              />
              {wishlisted ? "Guardado" : "Guardar"}
            </Button>
          </div>

          {added && (
            <button
              onClick={openSheet}
              className="text-brand-accent mt-1 text-xs font-medium hover:underline"
            >
              Ver carrito →
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      {tabs.length > 0 && (
        <div className="mt-12">
          <div className="flex gap-6 border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-3 text-sm font-medium transition-colors",
                  activeTab === tab
                    ? "border-brand-accent text-brand-accent -mb-px border-b-2"
                    : "text-gray-500 hover:text-gray-800",
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="font-body py-6 text-sm leading-relaxed text-gray-600">
            {activeTab === "Descripción" && product.description && (
              <p className="whitespace-pre-line">{product.description}</p>
            )}
            {activeTab === "Especificaciones" && (
              <table className="w-full border-collapse text-sm">
                <tbody>
                  {product.attributes.map(({ key, label, value }) => (
                    <tr key={key} className="border-b border-gray-100">
                      <td className="w-40 py-2.5 pr-4 font-medium text-gray-700">
                        {label}
                      </td>
                      <td className="py-2.5 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="text-brand-dark mb-4 text-lg font-bold">
            Productos relacionados
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {related.map((p) => (
              <RelatedCard key={p.id} product={p} tenant={tenant} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
