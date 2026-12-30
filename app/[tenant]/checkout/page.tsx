import type { Metadata } from "next";
import { getStore } from "@/lib/api/tenants";
import { CheckoutWizard } from "@/components/checkout/checkout-wizard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { storeName } = await getStore((await params).tenant);
  return { title: `Tu pedido | ${storeName}` };
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { storeName } = await getStore((await params).tenant);
  return <CheckoutWizard storeName={storeName} />;
}
