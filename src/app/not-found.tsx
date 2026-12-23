import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { LeafPattern } from "@/components/layout/LeafPattern";

export const metadata = {
  title: "Halaman Tidak Ditemukan | WasteLink",
  description: "Halaman yang Anda cari tidak ada di WasteLink.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <main className="relative isolate flex min-h-screen items-center overflow-hidden bg-primary py-16 text-white [&_:focus-visible]:outline-white">
      <LeafPattern className="-right-24 -top-16 w-[44rem]" />
      <Container>
        <p aria-hidden="true" className="rise select-none font-display text-[length:clamp(6rem,3rem_+_16vw,13rem)] font-extrabold leading-[0.9] text-accent">
          404
        </p>
        <h1 className="mt-4 text-h2 uppercase">Halaman ini tidak ada</h1>
        <p className="mt-3 max-w-[48ch] text-body-lg text-white/90">Alamatnya mungkin salah ketik, atau datanya sudah dihapus.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/collectors" variant="light">Cari pengepul</ButtonLink>
          <ButtonLink href="/" variant="dark">Ke beranda</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
