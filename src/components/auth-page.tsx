import Link from "next/link";
import AuthForm from "./auth-form";
import { currentSession, getAuth } from "@/lib/auth";
import SocialLogin from "./social-login";
import { redirect } from "next/navigation";

export default async function AuthPage({ mode }: { mode: "login" | "register" }) {
  if (await currentSession()) redirect("/minat");
  const register = mode === "register";
  const providers = getAuth()?.options.socialProviders;

  return (
    <AuthLayout register={register}
      title={register ? "Daftar" : "Masuk"}
      description={register ? "Mulai langkah pertamamu sekarang." : "Masuk ke akunmu untuk melanjutkan proyek web."}
    >
      <AuthForm register={register} />
      <SocialLogin register={register} enabled={{
        google: !!providers?.google,
        github: !!providers?.github,
        facebook: !!providers?.facebook,
      }} />
      <p className="mt-5 text-center text-[15px] text-[#435574]">
        {register ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <Link href={register ? "/login" : "/register"}>
          {register ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </AuthLayout>
  );
}

export function AuthLayout({ register, title, description, children }: {
  register?: boolean;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="auth">
      <header className="brand">
        <div className="flex items-center gap-3 font-bold">
          <span className="logo" aria-hidden="true" />
          Rintis
        </div>
        <div className="intro hidden lg:block">
          <p className="font-bold">
            {register ? <>Ubah minat menjadi <span>proyek nyata.</span></> : <>Lanjutkan misi <span>belajarmu.</span></>}
          </p>
          <p>
            {register
              ? "Selesaikan proyek pertamamu lewat misi kecil yang terarah."
              : "Pantau progres proyek dan selesaikan langkah berikutnya."}
          </p>
        </div>
      </header>
      <main className="grid place-items-center px-5 py-10 sm:px-6">
        <div className="w-full max-w-[424px]">
          <h1 className="text-center font-bold">{title}</h1>
          <p className="mt-2 mb-8 text-center text-balance text-[#435574]">
            {description}
          </p>
          {children}
        </div>
      </main>
    </div>
  );
}
