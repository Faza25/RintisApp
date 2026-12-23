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
