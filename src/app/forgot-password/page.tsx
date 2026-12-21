import { AuthLayout } from "@/components/auth-page";
import RecoveryForm from "@/components/recovery-form";

export const metadata = { title: "Lupa kata sandi | Rintis" };

export default function Page() {
  return (
    <AuthLayout title="Lupa kata sandi?" description="Masukkan email akun Rintis untuk menerima tautan pemulihan.">
      <RecoveryForm />
    </AuthLayout>
  );
}
