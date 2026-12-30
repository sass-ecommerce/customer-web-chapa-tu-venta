import type { ComponentType, ReactNode } from "react";

// Lo único que la tienda le pasa a una pieza.
export type ThemeSlotProps = { storeName: string };

// Espacios de la tienda donde encaja una pieza. Para abrir uno nuevo: se agrega
// aquí y se coloca <ThemeSlot name="…" /> en el componente de la tienda.
export type ThemeSlotName =
  // Cinta de la barra superior (36px de alto, una línea).
  | "announcement"
  // Adorno sobre el logo de la cabecera (el contenedor es `relative`).
  | "logoAdornment"
  // Fondo de la portada, detrás del texto (contenedor `relative`).
  | "heroDecoration"
  // Etiqueta corta sobre el título de la portada.
  | "heroBadge"
  // Frase bajo el nombre de la tienda en el pie.
  | "footerMessage"
  // Efecto sobre toda la página. No debe capturar clics.
  | "overlay";

export type StoreTheme = {
  // Valor de STORE_THEME que la activa y de [data-store-theme] en su CSS.
  id: string;
  // Todas las piezas son opcionales: sin pieza, la tienda queda como siempre.
  slots: Partial<Record<ThemeSlotName, ComponentType<ThemeSlotProps>>>;
};

export type ThemeSlotElementProps = ThemeSlotProps & {
  name: ThemeSlotName;
  // Lo que se muestra cuando la apariencia activa no trae esta pieza.
  fallback?: ReactNode;
};
