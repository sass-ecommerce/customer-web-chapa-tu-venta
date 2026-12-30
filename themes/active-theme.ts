import { THEMES } from "@/themes/registry";
import type { StoreTheme } from "@/themes/types";

// Único lugar que decide la apariencia. STORE_THEME es de servidor (sin
// NEXT_PUBLIC_): vacía o con un id desconocido, la tienda se ve normal.
export function getActiveTheme(): StoreTheme | null {
  const id = process.env.STORE_THEME?.trim();
  return THEMES.find((theme) => theme.id === id) ?? null;
}
