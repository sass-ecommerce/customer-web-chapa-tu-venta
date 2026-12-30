import type { ApiProduct, ApiProductImage } from "@/lib/api/products";

export type DisplayProductAttribute = {
  key: string;
  label: string;
  value: string;
};

export type DisplayProduct = {
  id: string;
  name: string;
  description?: string;
  attributes: DisplayProductAttribute[];
  price: number;
  originalPrice?: number;
  // Empty when the product has no category.
  category: string;
  // Every category in the product's chain (root → leaf), so filtering by a
  // parent category also matches products in its subcategories.
  categoryIds: string[];
  badge?: "NUEVO" | "OFERTA" | "TOP";
  discount?: number;
  createdAt: string;
  imageUrl?: string;
};

// CloudFront URLs of a product's images: primary first, then by sortOrder.
// The first entry is the product's main image.
export function productImageUrls(images: ApiProductImage[] = []): string[] {
  return [...images]
    .sort(
      (a, b) =>
        Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder,
    )
    .map((img) => img.url)
    .filter(Boolean);
}

// Sorts products without a date as the oldest.
const UNKNOWN_DATE = new Date(0).toISOString();

// Pricing fields the API doesn't provide (originalPrice, discount, badge) stay
// undefined: inventing a struck-through price or "OFERTA" tag would mislead the
// shopper. The same goes for ratings and reviews.
export function toDisplayProducts(products: ApiProduct[]): DisplayProduct[] {
  return products.map((product) => ({
    id: product.productId,
    name: product.name,
    // Blank descriptions are treated as missing so the detail page hides the tab.
    description: product.description?.trim() || undefined,
    attributes: (product.attributes ?? [])
      .filter((attr) => attr.value?.trim())
      .map((attr) => ({
        key: attr.attributeKey,
        label: attr.attributeLabel,
        value: attr.value.trim(),
      })),
    price: product.basePrice,
    category: product.category?.[0]?.name ?? "",
    categoryIds: (product.category ?? []).map((c) => c.id),
    createdAt: product.createdAt ?? UNKNOWN_DATE,
    imageUrl: productImageUrls(product.images)[0],
  }));
}
