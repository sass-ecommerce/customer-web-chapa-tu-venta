"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  User,
  Package,
  Settings,
  LogOut,
  Heart,
} from "lucide-react";
import { useAuth } from "@/lib/auth/auth-context";
import { useCartStore } from "@/lib/stores/cart-store";
import { tenantHref } from "@/lib/utils/tenant-href";
import type { TenantBranding } from "@/lib/api/tenants";
import type { ApiCategory } from "@/lib/api/categories";
import { toIndentedCategories } from "@/lib/adapters/category-adapter";
import { cn } from "@/lib/utils/utils";
import { StoreLogo } from "@/components/home/store-logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar({
  tenant,
  branding,
  categories,
  showLogin = true,
  showCart = true,
  announcement,
  logoAdornment,
}: {
  tenant: string;
  branding: TenantBranding;
  categories: ApiCategory[];
  showLogin?: boolean;
  showCart?: boolean;
  // Theme pieces, rendered on the server (see themes/).
  announcement?: React.ReactNode;
  logoAdornment?: React.ReactNode;
}) {
  const storeName = branding.name || tenant;
  const indentedCategories = useMemo(
    () => toIndentedCategories(categories),
    [categories],
  );
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const selectedCategory = categories.find((c) => c.categoryId === categoryId);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { user, isLoading, logOut } = useAuth();
  const totalCount = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.quantity, 0),
  );
  const openSheet = useCartStore((s) => s.openSheet);

  function catalogHref(q: string) {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (categoryId) params.set("category", categoryId);
    return tenantHref(tenant, `/catalog?${params.toString()}`);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    // A chosen category alone is a valid search: it opens the filtered catalog.
    if (!q && !categoryId) return;
    router.push(catalogHref(q));
  }

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Top utility bar */}
      {(showLogin || announcement) && (
        <div className="border-brand-topbar-border bg-brand-topbar text-brand-topbar-foreground border-b text-xs">
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <span className="min-w-0 truncate font-medium">
              {announcement ?? `Bienvenido a ${storeName}`}
            </span>
            <div className="flex shrink-0 items-center gap-3">
              {showLogin &&
                !isLoading &&
                (user ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="hover:text-brand-topbar-hover flex items-center gap-1.5 transition-colors focus:outline-none">
                        <span className="bg-brand-accent flex h-6 w-6 items-center justify-center rounded-full text-white">
                          <User size={12} />
                        </span>
                        <span className="max-w-[120px] truncate font-medium">
                          {user.signInDetails?.loginId ?? user.username}
                        </span>
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52">
                      <DropdownMenuLabel className="truncate px-2 py-1.5 text-xs font-normal text-gray-500">
                        {user.signInDetails?.loginId ?? user.username}
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() =>
                          router.push(tenantHref(tenant, "/profile"))
                        }
                      >
                        <User size={14} /> Mi perfil
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          router.push(
                            tenantHref(tenant, "/profile?tab=pedidos"),
                          )
                        }
                      >
                        <Package size={14} /> Mis pedidos
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          router.push(
                            tenantHref(tenant, "/profile?tab=favoritos"),
                          )
                        }
                      >
                        <Heart size={14} /> Favoritos
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          router.push(
                            tenantHref(tenant, "/profile?tab=configuracion"),
                          )
                        }
                      >
                        <Settings size={14} /> Configuración
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        variant="destructive"
                        onClick={() => logOut()}
                      >
                        <LogOut size={14} /> Cerrar sesión
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <>
                    <Link
                      href={tenantHref(tenant, "/register")}
                      className="hover:text-brand-topbar-hover transition-colors"
                    >
                      Registrarse
                    </Link>
                    <span className="text-gray-300">|</span>
                    <Link
                      href={tenantHref(tenant, "/login")}
                      className="hover:text-brand-topbar-hover transition-colors"
                    >
                      Iniciar sesión
                    </Link>
                  </>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Main navbar */}
      <div className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-4">
            {/* Logo */}
            <Link
              href={tenantHref(tenant, "/")}
              className="flex min-w-0 shrink-0 items-center gap-2"
            >
              <span className="relative shrink-0">
                <StoreLogo branding={branding} storeName={storeName} />
                {logoAdornment}
              </span>
              <span className="max-w-[160px] truncate text-sm font-bold tracking-tight text-gray-900 sm:max-w-[220px]">
                {storeName}
              </span>
            </Link>

            {/* Search bar */}
            <div className="hidden flex-1 md:flex">
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-1 items-center overflow-hidden rounded-lg border border-gray-200"
              >
                {/* Hidden when the store has no categories with products. */}
                {indentedCategories.length > 0 && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="flex max-w-[200px] shrink-0 items-center gap-1.5 border-r border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-colors hover:bg-gray-100 focus:outline-none"
                      >
                        <span className="truncate">
                          {selectedCategory?.name ?? "Todas las Categorías"}
                        </span>
                        <ChevronDown className="size-3.5 shrink-0" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      className="max-h-80 w-56 overflow-y-auto"
                    >
                      <DropdownMenuItem
                        onSelect={() => setCategoryId(null)}
                        className={cn(!categoryId && "font-semibold")}
                      >
                        Todas las Categorías
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {indentedCategories.map(({ category, depth }) => (
                        <DropdownMenuItem
                          key={category.categoryId}
                          onSelect={() => setCategoryId(category.categoryId)}
                          className={cn(
                            category.categoryId === categoryId &&
                              "font-semibold",
                          )}
                          style={{ paddingLeft: `${0.5 + depth * 0.875}rem` }}
                        >
                          {category.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Buscar en ${storeName}...`}
                  className="min-w-0 flex-1 bg-white px-4 py-2.5 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="bg-brand-accent hover:bg-brand-accent-hover shrink-0 px-5 py-2.5 text-white transition-colors"
                >
                  <Search className="size-4" />
                </button>
              </form>
            </div>

            {/* Right icons */}
            <div className="ml-auto flex items-center gap-1 md:ml-0">
              {showCart && (
                <button
                  onClick={openSheet}
                  className="relative rounded-lg p-2 transition-colors hover:bg-gray-100"
                  aria-label="Abrir carrito"
                >
                  <ShoppingCart className="size-5" />
                  {totalCount > 0 && (
                    <span className="bg-brand-accent absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px] leading-none font-bold text-white">
                      {totalCount > 9 ? "9+" : totalCount}
                    </span>
                  )}
                </button>
              )}
              {/* Mobile hamburger */}
              <button
                className="rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Menú"
              >
                {isMenuOpen ? (
                  <X className="size-5" />
                ) : (
                  <Menu className="size-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="animate-in slide-in-from-top-2 border-b border-gray-100 bg-white duration-200 md:hidden">
          <div className="mx-auto max-w-7xl space-y-3 px-4 py-4">
            <form
              onSubmit={(e) => {
                handleSearchSubmit(e);
                setIsMenuOpen(false);
              }}
              className="flex items-center overflow-hidden rounded-lg border border-gray-200"
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Buscar en ${storeName}...`}
                className="flex-1 px-4 py-2.5 text-sm outline-none"
              />
              <button
                type="submit"
                className="bg-brand-accent px-4 py-2.5 text-white"
              >
                <Search className="size-4" />
              </button>
            </form>
            <div className="border-t border-gray-100 pt-1">
              {!isLoading &&
                (user ? (
                  <div className="space-y-0.5">
                    <p className="truncate px-1 pb-1 text-xs text-gray-400">
                      {user.signInDetails?.loginId ?? user.username}
                    </p>
                    {[
                      {
                        icon: <User size={14} />,
                        label: "Mi perfil",
                        href: tenantHref(tenant, "/profile"),
                      },
                      {
                        icon: <Package size={14} />,
                        label: "Mis pedidos",
                        href: tenantHref(tenant, "/profile?tab=pedidos"),
                      },
                      {
                        icon: <Heart size={14} />,
                        label: "Favoritos",
                        href: tenantHref(tenant, "/profile?tab=favoritos"),
                      },
                      {
                        icon: <Settings size={14} />,
                        label: "Configuración",
                        href: tenantHref(tenant, "/profile?tab=configuracion"),
                      },
                    ].map(({ icon, label, href }) => (
                      <button
                        key={label}
                        onClick={() => {
                          if (href) router.push(href);
                          setIsMenuOpen(false);
                        }}
                        className="hover:text-brand-accent flex w-full items-center gap-2 px-1 py-1.5 text-sm text-gray-700 transition-colors"
                      >
                        {icon} {label}
                      </button>
                    ))}
                    <button
                      onClick={() => {
                        logOut();
                        setIsMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-2 px-1 py-1.5 text-sm text-red-500 transition-colors hover:text-red-600"
                    >
                      <LogOut size={14} /> Cerrar sesión
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-4">
                    <Link
                      href={tenantHref(tenant, "/register")}
                      className="text-brand-accent text-sm font-semibold"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Registrarse
                    </Link>
                    {showLogin && (
                      <Link
                        href={tenantHref(tenant, "/login")}
                        className="text-sm font-medium text-gray-600"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        Iniciar sesión
                      </Link>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
