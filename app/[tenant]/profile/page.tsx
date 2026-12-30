import type { Metadata } from "next";
import { getStore } from "@/lib/api/tenants";
import RequireAuth from "@/components/auth/require-auth";
import { ProfileView } from "@/components/profile/profile-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { storeName } = await getStore((await params).tenant);
  return { title: `Mi cuenta | ${storeName}` };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const { storeName } = await getStore(tenant);
  return (
    <RequireAuth tenant={tenant}>
      <ProfileView tenant={tenant} storeName={storeName} />
    </RequireAuth>
  );
}
