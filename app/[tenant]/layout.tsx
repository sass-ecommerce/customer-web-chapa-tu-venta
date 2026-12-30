import type { Metadata } from "next";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";
import { CartRoot } from "@/components/cart/cart-root";
import { isLoginEnabled, isCartEnabled } from "@/lib/config/feature-flags";
import { getStore } from "@/lib/api/tenants";
import { getTenantCategories } from "@/lib/api/categories";
import { getActiveTheme } from "@/themes/active-theme";
import { ThemeSlot } from "@/themes/theme-slot";
import { storeIconUrl } from "@/lib/utils/store-icon";

// Título, descripción, favicon y preview por defecto de todas las páginas de la
// tienda; las páginas con datos propios los reemplazan.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant } = await params;
  const { branding, storeName } = await getStore(tenant);
  const description = `Compra en ${storeName}: descubre sus productos, colecciones y novedades.`;
  const icon = storeIconUrl(branding, storeName);
  const images = branding.logoUrl
    ? [{ url: branding.logoUrl, alt: storeName }]
    : undefined;

  return {
    title: storeName,
    description,
    applicationName: storeName,
    icons: { icon, apple: branding.logoUrl },
    openGraph: {
      title: storeName,
      description,
      siteName: storeName,
      locale: "es_PE",
      type: "website",
      images,
    },
    twitter: { card: "summary", title: storeName, description, images },
  };
}

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const [{ branding, storeName }, categories] = await Promise.all([
    getStore(tenant),
    getTenantCategories(tenant),
  ]);

  const theme = getActiveTheme();

  return (
    <CartRoot storeName={storeName}>
      {/* Marca que activa los colores de themes/<id>/theme.css */}
      {theme && <div data-store-theme={theme.id} hidden />}
      <Navbar
        tenant={tenant}
        branding={branding}
        categories={categories}
        showLogin={isLoginEnabled()}
        showCart={isCartEnabled()}
        // Sin la pieza va undefined, para que la barra conserve su texto.
        announcement={
          theme?.slots.announcement && (
            <ThemeSlot name="announcement" storeName={storeName} />
          )
        }
        logoAdornment={<ThemeSlot name="logoAdornment" storeName={storeName} />}
      />
      {children}
      <Footer
        tenant={tenant}
        branding={branding}
        categories={categories}
        showLogin={isLoginEnabled()}
      />
      <ThemeSlot name="overlay" storeName={storeName} />
    </CartRoot>
  );
}
