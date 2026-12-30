import type { Metadata } from "next";
import { getStore } from "@/lib/api/tenants";
import { AuthHeader } from "@/components/auth/auth-header";
import RegisterForm from "@/components/auth/register-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { storeName } = await getStore((await params).tenant);
  return { title: `Crear cuenta | ${storeName}` };
}

export default async function TenantRegisterPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const { branding, storeName } = await getStore(tenant);

  return (
    <div className="font-body text-brand-dark min-h-screen bg-gray-50">
      <main className="px-4 pt-28 pb-16">
        <div className="mx-auto max-w-md">
          <AuthHeader
            branding={branding}
            storeName={storeName}
            title="Crear cuenta"
            message="Regístrate para comprar en"
          />

          <RegisterForm tenant={tenant} />
        </div>
      </main>
    </div>
  );
}
