import type { ThemeSlotProps } from "@/themes/types";
import { celebratedYear } from "./year";

export function NewYearAnnouncement({ storeName }: ThemeSlotProps) {
  return (
    <span className="ny-announcement">
      ✨ ¡Feliz {celebratedYear()}!{" "}
      <span className="ny-announcement-store">te desea {storeName}</span>
    </span>
  );
}
