import type { ThemeSlotProps } from "@/themes/types";

export function BeachAnnouncement({ storeName }: ThemeSlotProps) {
  return (
    <>
      🏖️ ¡Llegó el verano
      <span className="bch-announcement-store"> a {storeName}</span>!
    </>
  );
}
