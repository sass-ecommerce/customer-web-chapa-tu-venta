import { Hero } from "@/components/home/hero";
import { PromoBanner } from "@/components/home/promo-banner";
import { CollectionsSection } from "@/components/home/collections-section";
import { FeaturedProducts } from "@/components/home/featured-products";
import { OffersSection } from "@/components/home/offers-section";
import { LatestArrivals } from "@/components/home/latest-arrivals";
import { getTenantConfig } from "@/lib/config/tenants";
import { getStore } from "@/lib/api/tenants";
import { getTenantProducts } from "@/lib/api/products";
import { getTenantCollections } from "@/lib/api/collections";

const HOME_COLLECTIONS_LIMIT = 8;

export default async function TenantHomePage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const config = getTenantConfig(tenant);
  const [{ branding, storeName }, { products }, { collections }] =
    await Promise.all([
      getStore(tenant),
      getTenantProducts(tenant),
      getTenantCollections(tenant, { limit: HOME_COLLECTIONS_LIMIT }),
    ]);
  const storeImage =
    collections.find((c) => c.coverImageUrl)?.coverImageUrl ??
    products.find((p) => p.imageUrl)?.imageUrl;

  return (
    <>
      <main>
        <Hero
          tenant={tenant}
          branding={branding}
          storeName={storeName}
          hero={config?.hero}
          storeImage={storeImage}
          hasCollections={collections.length > 0}
        />
        {config?.promoBanner && (
          <PromoBanner banner={config.promoBanner} tenant={tenant} />
        )}
        <CollectionsSection
          tenant={tenant}
          storeName={storeName}
          collections={collections}
        />
        <FeaturedProducts
          tenant={tenant}
          storeName={storeName}
          products={products}
        />
        <OffersSection tenant={tenant} products={products} />
        <LatestArrivals
          tenant={tenant}
          storeName={storeName}
          products={products}
        />
      </main>
    </>
  );
}
