import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog/catalog-view";
import { getStore } from "@/lib/api/tenants";
import { getTenantProducts } from "@/lib/api/products";
import { getTenantCategories } from "@/lib/api/categories";

const INITIAL_CATALOG_LIMIT = 9;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const { storeName } = await getStore(tenant);
  return {
    title: `Catálogo | ${storeName}`,
    description: `Explora el catálogo completo de ${storeName}. Filtra por categoría y precio.`,
  };
}

export default async function TenantCatalogPage({
  params,
  searchParams,
}: {
  params: Promise<{ tenant: string }>;
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { tenant } = await params;
  const { q, category } = await searchParams;
  const [{ storeName }, { products, nextToken }, categories] =
    await Promise.all([
      getStore(tenant),
      getTenantProducts(tenant, { limit: INITIAL_CATALOG_LIMIT }),
      getTenantCategories(tenant),
    ]);
  // Ignore an unknown or no-longer-visible category instead of filtering
  // everything out.
  const initialCategoryId = categories.some((c) => c.categoryId === category)
    ? category
    : undefined;

  return (
    <main className="pt-[100px]">
      {/* Keyed by the URL filters so a new header search resets the view. */}
      <CatalogView
        key={`${q ?? ""}|${initialCategoryId ?? ""}`}
        tenant={tenant}
        storeName={storeName}
        search={q ?? ""}
        categories={categories}
        initialCategoryId={initialCategoryId}
        initialProducts={products}
        initialNextToken={nextToken}
      />
    </main>
  );
}
