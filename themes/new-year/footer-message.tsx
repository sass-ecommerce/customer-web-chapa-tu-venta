import type { ThemeSlotProps } from "@/themes/types";
import { celebratedYear } from "./year";

export function NewYearFooterMessage({ storeName }: ThemeSlotProps) {
  return (
    <>
      Gracias por acompañarnos. {storeName} te desea un feliz {celebratedYear()}
      .
    </>
  );
}
