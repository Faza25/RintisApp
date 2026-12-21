import { AuthLayout } from "@/components/auth-page";
import RecoveryForm from "@/components/recovery-form";

export const metadata = { title: "Atur ulang kata sandi | Rintis", referrer: "no-referrer" as const };

export default async function Page({ searchParams }: {
  searchParams: Promise<{ token?: string | string[]; error?: string }>;
}) {
  const { token, error } = await searchParams;
  const valid = !error && typeof token === "string" && token;
  return (
    <AuthLayout title="Atur ulang kata sandi" description={valid ? "Gunakan minimal 8 karakter." : "Minta tautan baru untuk melanjutkan."}>
      <RecoveryForm token={valid || ""} />
    </AuthLayout>
  );
}
