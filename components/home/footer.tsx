import Link from "next/link";
import type { ApiCategory } from "@/lib/api/categories";
import type { TenantBranding } from "@/lib/api/tenants";
import { ThemeSlot } from "@/themes/theme-slot";
import { StoreLogo } from "@/components/home/store-logo";
import { tenantHref } from "@/lib/utils/tenant-href";

const MAX_CATEGORIES = 5;

type FooterLink = { label: string; href: string };

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold tracking-widest text-white/40 uppercase">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Solo enlaces que existen en la tienda. Redes, contacto y páginas legales se
// agregan cuando la API entregue los datos de cada tienda.
export function Footer({
  tenant,
  branding,
  categories,
  showLogin = true,
}: {
  tenant: string;
  branding: TenantBranding;
  categories: ApiCategory[];
  showLogin?: boolean;
}) {
  const storeName = branding.name || tenant;
  const categoryLinks = categories
    .filter((c) => c.parentId === null)
    .slice(0, MAX_CATEGORIES)
    .map((c) => ({
      label: c.name,
      href: tenantHref(tenant, `/catalog?category=${c.categoryId}`),
    }));

  return (
    <footer className="bg-brand-footer text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <StoreLogo branding={branding} storeName={storeName} />
              <span className="min-w-0 text-sm font-bold break-words">
                {storeName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/50">
              <ThemeSlot
                name="footerMessage"
                storeName={storeName}
                fallback={`Gracias por visitar ${storeName}.`}
              />
            </p>
          </div>

          <FooterColumn
            title="Comprar"
            links={[
              {
                label: "Todos los productos",
                href: tenantHref(tenant, "/catalog"),
              },
              {
                label: "Colecciones",
                href: tenantHref(tenant, "/collections"),
              },
            ]}
          />
          {categoryLinks.length > 0 && (
            <FooterColumn title="Categorías" links={categoryLinks} />
          )}
          {showLogin && (
            <FooterColumn
              title="Mi cuenta"
              links={[
                {
                  label: "Iniciar sesión",
                  href: tenantHref(tenant, "/login"),
                },
                {
                  label: "Crear cuenta",
                  href: tenantHref(tenant, "/register"),
                },
              ]}
            />
          )}
        </div>

        <p className="border-t border-white/10 py-5 text-center text-xs text-white/40 sm:text-left">
          © {new Date().getFullYear()} {storeName}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
