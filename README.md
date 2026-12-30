This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## APIs que consume

Casi todas las llamadas se hacen desde el servidor (Server Components, route handlers y `middleware.ts`). El navegador solo llama a las rutas internas `/api/*` para paginar ("cargar más").

Todas las lecturas van a la API única (repo `ctv-infrastructure-api-01`), en las rutas `/store`: públicas, sin token y solo `GET`. La URL base es `STORE_API_URL` y solo se usa en `lib/api/store-client.ts` (`storeFetch`). Cada Lambda está en el repo de su módulo.

### Productos

Lambdas `list-store-products` y `get-store-product` (repo `lambda-products-v1`), que leen DynamoDB. Solo devuelven productos activos.

| Método | Endpoint | Para qué | Dónde | Caché |
|---|---|---|---|---|
| GET | `/products?tenantId&limit&nextToken` | Listado paginado: home, catálogo y productos relacionados del detalle | `lib/api/products.ts` → `fetchProducts` | 20 s |
| GET | `/products/{productId}?tenantId` | Detalle: galería de imágenes, metadata SEO, imagen Open Graph y productos de una colección | `lib/api/products.ts` → `fetchProductById` | 20 s |

### Colecciones

Lambdas `list-store-collections` y `get-store-collection` (repo `lambda-collections-v1`).

| Método | Endpoint | Para qué | Dónde | Caché |
|---|---|---|---|---|
| GET | `/collections?tenantId&limit&nextToken` | Listado de colecciones (trae `productCount`, no `productIds`) | `lib/api/collections.ts` → `fetchCollections` | 20 s |
| GET | `/collections/{collectionId}?tenantId` | Detalle de colección (trae `productIds`; cada producto se pide aparte con `/products/{productId}`) | `lib/api/collections.ts` → `fetchCollectionById` | 20 s |

### Categorías

Lambda `list-store-categories` (repo `lambda-categories-v1`), que lee la tabla `ctv-tbl-categories-read-{env}`. Esa tabla se llena con los eventos `ctv.categories` que publica `lambda-categories-v1`.

| Método | Endpoint | Para qué | Dónde | Caché |
|---|---|---|---|---|
| GET | `/categories?tenantId` | Categorías con productos activos (lista plana con `parentId`, ordenada por nombre): selector del header y filtro del catálogo | `lib/api/categories.ts` → `getTenantCategories` | 5 min |

### Tenants

Lambda `get-store-tenant` (repo `lambda-tenants-v1`), que lee `ctv-tbl-tenants-read-{env}`.

| Método | Endpoint | Para qué | Dónde | Caché |
|---|---|---|---|---|
| GET | `/tenants/by-domain?domain={slug}` | Resolver el `tenantId` a partir del slug o subdominio. Se llama en cada request desde `middleware.ts` y viaja como header `x-tenant-id` | `lib/api/tenants.ts` → `resolveTenantId` | Sin caché |
| GET | `/tenants/by-domain?domain={slug}` | Branding de la tienda (`name`, `logoUrl`); `lib/config/tenants.ts` queda como respaldo | `lib/api/tenants.ts` → `getStore` / `getTenantBranding` | 5 min |

### Imágenes — CloudFront

Las imágenes se cargan siempre desde CloudFront, con la URL que ya viene en la respuesta de la API: `images[].url` en productos y `coverImageUrl` en colecciones. No se consulta ningún endpoint para obtenerlas.

### Autenticación — AWS Cognito (Amplify v6)

Configurado en `lib/config/amplify-config.ts` con `NEXT_PUBLIC_COGNITO_USER_POOL_ID` y `NEXT_PUBLIC_COGNITO_CLIENT_ID`. Usa `signUp`, `confirmSignUp`, `signIn`, `signOut`, `getCurrentUser`, `resetPassword` y `confirmResetPassword` desde `lib/auth/auth-context.tsx` y `components/auth/*`. Se desactiva con `LOGIN_ENABLED=false`.

### Rutas internas (route handlers de Next)

Las llama el navegador para paginar; por dentro usan las APIs de arriba.

| Método | Ruta | Para qué | Llamada desde |
|---|---|---|---|
| GET | `/api/products?tenant&nextToken&limit` | Siguiente página del catálogo (9 por defecto) | `components/catalog/catalog-view.tsx` |
| GET | `/api/collections/{id}/products?tenant&nextToken&limit` | Siguiente página de productos de una colección (12 por defecto) | `components/collections/collection-detail-view.tsx` |

### Servicios externos (solo imágenes Open Graph)

`lib/og/assets.ts`, usado por las rutas `og-image` de producto y colección:

- **Google Fonts** (`fonts.googleapis.com/css2` y los archivos de fuente que devuelve), con caché permanente.
- **Descarga de imágenes** (foto de CloudFront y logo de la tienda) para incrustarlas como data URI.

### Variables de entorno

| Variable | Uso |
|---|---|
| `STORE_API_URL` | API de la tienda. En dev: `https://api-dev.chapatuventa.shop/v1/store` |
| `NEXT_PUBLIC_COGNITO_USER_POOL_ID`, `NEXT_PUBLIC_COGNITO_CLIENT_ID` | Cognito |
| `NEXT_PUBLIC_FACEBOOK_APP_ID` | Opcional: `fb:app_id` en la metadata |
| `NEXT_PUBLIC_DISABLE_SUBDOMAIN_REWRITE` | `true` en local: el tenant va en el path (`/demo/...`) en vez del subdominio |
| `ROOT_DOMAIN` | Dominio raíz para resolver el subdominio en producción (default `localhost:3000`) |
| `LOGIN_ENABLED`, `CART_ENABLED` | Feature flags (`false` para desactivar) |
| `STORE_THEME` | Apariencia por temporada: `new-year` o `beach`. Vacía o con un valor desconocido, la tienda se ve normal |

## Apariencias por temporada

Cada apariencia es una carpeta en `themes/` que no toca los componentes de la tienda. Se activa con `STORE_THEME=<id>`, para todas las tiendas a la vez; en Amplify el cambio necesita un nuevo despliegue.

**Agregar una:**

1. Crear `themes/<id>/index.ts` con un `StoreTheme`: su `id` y las piezas que use en `slots`. Todas son opcionales y reciben `storeName`; la lista está en `themes/types.ts`.
2. Crear `themes/<id>/theme.css`, importarlo en `index.ts` y cambiar solo variables `--brand-*` dentro de `:root:has([data-store-theme="<id>"])`. Las clases propias llevan un prefijo (`ny-` en Año Nuevo) y las animaciones respetan `prefers-reduced-motion`. Para un efecto de página completa que salga una vez por visita está `themes/shared/use-once-per-visit.ts`.
3. Sumarla a `THEMES` en `themes/registry.ts`.

**Quitar una:** borrar su línea en `themes/registry.ts` y su carpeta.

## Despliegue (AWS Amplify Hosting)

La app corre en Amplify Hosting con render en servidor. La app de Amplify, su rama y el dominio se definen en Terraform (`ctv-infraestructura-aws`, módulo `amplify_customer_web`), igual que las variables de entorno.

| Rama | Ambiente | Dominio |
|---|---|---|
| `develop` | dev | `dev.chapatuventa.shop` y `*.dev.chapatuventa.shop` |

- Cada push a la rama despliega. El build es `amplify.yml`.
- Amplify solo expone las variables en el build: las que el servidor lee en runtime (`STORE_API_URL`, `ROOT_DOMAIN`, `CART_ENABLED`, `LOGIN_ENABLED`, `STORE_THEME`) se copian a `.env.production` en `amplify.yml`. Si se agrega otra variable de servidor (sin `NEXT_PUBLIC_`), hay que sumarla ahí.
- El middleware es `middleware.ts` (runtime Edge): Amplify acepta `proxy.ts` solo desde Next 16.2.
- El DNS de `chapatuventa.shop` está en Namecheap: el dominio y el comodín son CNAME al dominio de CloudFront que da Amplify.
- Logs del servidor: CloudWatch, grupos `/aws/amplify/<app-id>`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
