# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

No test runner is configured in this project.

## Architecture

Multi-tenant customer storefront (Next.js App Router). Tenant routing: subdomain rewrite in production, path-based (`/{tenant}/...`) in development.

### Component Patterns

All UI components follow consistent conventions:

- **CVA (class-variance-authority)** for variant management (size/style variants)
- **`data-slot` attributes** on DOM elements for styling hooks (e.g., `data-slot="button"`)
- **Radix UI `Slot`** for polymorphic composition (`asChild` prop)
- **`cn()` utility** for all Tailwind class merging
- **Compound component pattern** (e.g., `Card`, `CardHeader`, `CardContent`, `CardFooter`)
- **`"use client"` directive** on interactive components

### Tenant navigation

**Always use `tenantHref(tenant, path)`** from `@/lib/tenant-href` when building links or `router.push` calls inside tenant routes — never hardcode `/${tenant}/...` directly. This function handles subdomain-based routing in production (where the tenant is inferred from the subdomain) vs. path-based routing in development.

```tsx
import { tenantHref } from "@/lib/tenant-href";

// ✅ Correct
<Link href={tenantHref(tenant, "/catalog")} />
router.push(tenantHref(tenant, "/checkout"));

// ❌ Wrong
<Link href={`/${tenant}/catalog`} />
router.push(`/${tenant}/checkout`);
```

### State Management

**Always use Zustand** for any shared or cross-component state — never `useState` for state that needs to be accessed by more than one component, and never React Context for application state.

- All stores live in `lib/stores/` and follow the pattern `use<Name>Store.ts`
- Each store must be typed with TypeScript interfaces
- Prefer slices for large stores (split by domain: cart, filters, UI, etc.)

```tsx
// ✅ Correct — shared state in a Zustand store
import { useCartStore } from "@/lib/stores/useCartStore";
const { items, addItem } = useCartStore();

// ❌ Wrong — lifting state via props or Context for cross-component state
const [cartItems, setCartItems] = useState([]);
```

## Seasonal themes

`themes/<id>/` holds everything about a seasonal look (e.g. `new-year`); `STORE_THEME=<id>` turns it on and empty turns it off.

- Store components never mention a theme: they only place `<ThemeSlot name="…" storeName={…} />`.
- Brand colors in store components always use the `brand-*` tokens of `app/globals.css`, never hex values, so a theme can change them.
- Steps to add or remove one: README, "Apariencias por temporada".

## SaaS Multi-tenant Component Philosophy

This project is the **customer-facing storefront of a SaaS platform**. Any tenant (store) can use this codebase — from a store with 5 products to one with 5,000. Every component must be designed with this in mind.

### Rules for new components

- **Tenant-agnostic by default** — components must not hardcode content, copy, or data specific to one store. Text, images, and configuration must come from props or `TenantConfig`.
- **Graceful with sparse data** — a component must look and work correctly even if the tenant has few products, no reviews, or incomplete config. Avoid layouts that break or look empty with little content.
- **Store name and logo come from `getStore(tenant)`** (`lib/api/tenants.ts`) — it returns `{ branding, storeName }` and ends in "Tienda no encontrada" when no store has that subdomain. It reads what the owner set in the app; `TenantConfig` only lists the demo stores. Fall back to the tenant slug, never to the platform's name: shoppers must not see it in store pages (titles, footer, share previews).
- **Configurable via `TenantConfig`** — any content that may differ between tenants (banners, benefits, colors, labels) must be defined in `lib/tenants.ts` and passed as props. Use `getTenantConfig(slug)` to read it.
- **No invented data in tenant pages** — ratings, reviews, orders, addresses, bank accounts, stats or links to `#` must not be shown. If the API does not provide it, hide it or show an empty state.
- **Always pass `tenant` prop for navigation** — any component that renders links must receive `tenant: string` and use `tenantHref(tenant, path)`.

### What "tenant-oriented" means in practice

```tsx
// ✅ Correct — content comes from TenantConfig, works for any store
export function PromoBanner({ banner, tenant }: { banner: PromoBanner; tenant: string }) { ... }

// ❌ Wrong — hardcoded for one store, useless for others
export function PromoBanner() {
  return <div>Demo Store — Gran Venta de Verano</div>;
}
```

```tsx
// ✅ Correct — renders nothing when tenant has no banner configured
{config?.promoBanner && <PromoBanner banner={config.promoBanner} tenant={tenant} />}

// ❌ Wrong — crashes or looks broken when data is missing
<PromoBanner banner={undefined} tenant={tenant} />
```
