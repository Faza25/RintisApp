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
    <AuthForm register={register}>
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
    </AuthForm>
  );
}

export { AuthLayout } from "./auth-layout";
