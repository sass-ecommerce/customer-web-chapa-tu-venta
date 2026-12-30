import { getActiveTheme } from "@/themes/active-theme";
import type { ThemeSlotElementProps } from "@/themes/types";

// Solo para Server Components. A un componente cliente se le pasa como prop:
// ver `announcement` en app/[tenant]/layout.tsx.
export function ThemeSlot({
  name,
  storeName,
  fallback = null,
}: ThemeSlotElementProps) {
  const Piece = getActiveTheme()?.slots[name];
  return Piece ? <Piece storeName={storeName} /> : fallback;
}
