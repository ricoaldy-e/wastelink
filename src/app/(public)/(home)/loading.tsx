// Layar tunggu beranda. Sengaja bukan di app/: Suspense di root membuat halaman detail yang tidak ada berstatus 200, bukan 404.
// Menutupi header juga: header beranda berteks putih (untuk di atas foto), jadi tak terbaca di layar putih.
export default function Loading() {
  // Pembungkus setinggi layar menahan footer di bawah lipatan, supaya tidak melompat saat konten datang.
  return (
    <div className="min-h-svh">
      <div role="status" className="fixed inset-0 z-[60] flex items-center justify-center gap-2 bg-bg">
        {[0, 150, 300].map((delay) => (
          <span key={delay} aria-hidden="true" className="dot-pulse size-2.5 rounded-full bg-primary" style={{ animationDelay: `${delay}ms` }} />
        ))}
        <span className="sr-only">Memuat halaman</span>
      </div>
    </div>
  );
}
