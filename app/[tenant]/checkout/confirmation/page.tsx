import type { Metadata } from "next";
import { getStore } from "@/lib/api/tenants";
import { ConfirmationView } from "@/components/checkout/confirmation-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { storeName } = await getStore((await params).tenant);
  return { title: `Pedido confirmado | ${storeName}` };
}

export default async function ConfirmationPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { storeName } = await getStore((await params).tenant);
  return <ConfirmationView storeName={storeName} />;
}
