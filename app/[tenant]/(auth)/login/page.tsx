import type { Metadata } from "next";
import { getStore } from "@/lib/api/tenants";
import { AuthHeader } from "@/components/auth/auth-header";
import { isLoginEnabled } from "@/lib/config/feature-flags";
import LoginForm from "@/components/auth/login-form";
import { FeatureUnavailable } from "@/components/shared/feature-unavailable";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { storeName } = await getStore((await params).tenant);
  return { title: `Iniciar sesión | ${storeName}` };
}

export default async function TenantLoginPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant } = await params;
  const { branding, storeName } = await getStore(tenant);
  const loginEnabled = isLoginEnabled();

  return (
    <div className="font-body text-brand-dark min-h-screen bg-gray-50">
      <main className="px-4 pt-28 pb-16">
        <div className="mx-auto max-w-md">
          {loginEnabled ? (
            <>
              <AuthHeader
                branding={branding}
                storeName={storeName}
                title="Iniciar sesión"
                message="Bienvenido de vuelta a"
              />

              <LoginForm tenant={tenant} />
            </>
          ) : (
            <FeatureUnavailable
              title="Inicio de sesión no disponible"
              message="Estamos realizando trabajos de mantenimiento. Vuelve a intentarlo más tarde."
            />
          )}
        </div>
      </main>
    </div>
  );
}
