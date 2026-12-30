"use client";

import { CartSheet } from "./cart-sheet";
import { CartToast } from "./cart-toast";

export function CartRoot({
  storeName,
  children,
}: {
  storeName: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <CartSheet storeName={storeName} />
      <CartToast />
    </>
  );
}
