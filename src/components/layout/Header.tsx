'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/container';

/**
 * Header – docs/DESIGN.md §8.
 * Krem di puncak halaman; setelah discroll jadi surface + border bawah (tanpa shadow).
 * Desktop: satu garis indikator yang bergeser ke link aktif.
 * Mobile: <dialog> modal native = fokus terkunci, Esc menutup, latar inert, fokus kembali ke tombol.
 */

const navLinks = [
  { href: '/categories', label: 'Kategori' },
  { href: '/collectors', label: 'Pengepul' },
  { href: '/about', label: 'Tentang Kami' },
];

const isActive = (pathname: string | null, href: string) =>
  pathname === href || !!pathname?.startsWith(href + '/');

const Wordmark = ({ light = false }: { light?: boolean }) => (
  <span translate="no" className={`transition-colors duration-200 font-display text-[1.375rem] font-extrabold leading-none tracking-[-0.02em] ${light ? 'text-white' : 'text-ink'}`}>
    WasteLink
  </span>
);

export const Header = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Tutup drawer saat pindah halaman (pola "adjust state during render", tanpa effect).
  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    setMobileOpen(false);
    setHidden(false);
  }

  // Sembunyi saat scroll ke bawah, muncul saat ke atas. Warna beranda (transparan atau putih) hanya
  // berganti di puncak atau saat header tak terlihat, supaya tidak berkedip di atas foto.
  useEffect(() => {
    let last = window.scrollY;
    // Muat ulang di tengah halaman: putih sejak awal.
    const raf = requestAnimationFrame(() => window.scrollY > 8 && setSolid(true));
    const onScroll = () => {
      // Dibatasi, supaya pantulan di dasar halaman (iOS) tidak terbaca sebagai scroll ke atas.
      const y = Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);
      if (y <= 8) {
        last = y;
        setSolid(false);
        setHidden(false);
        return;
      }
      if (Math.abs(y - last) < 10) return; // getaran jari diabaikan
      const down = y > last;
      last = y;
      setHidden(down && y > 72);
      if (!down && y > 72) setSolid(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Garis indikator: di bawah link aktif atau yang baru diklik. Ditulis langsung ke DOM agar tidak
  // re-render. Saat baru muncul, posisinya dipasang tanpa transisi supaya tidak "terbang" dari kiri.
  const moveBar = useCallback((target?: HTMLElement) => {
    const bar = barRef.current;
    const el = target ?? navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!bar) return;
    if (!el) {
      bar.style.opacity = '0';
      return;
    }
    const hidden = bar.style.opacity !== '1';
    if (hidden) bar.removeAttribute('data-ready');
    bar.style.translate = `${el.offsetLeft}px 0`;
    bar.style.width = `${el.offsetWidth}px`;
    if (hidden) {
      void bar.offsetWidth;
      bar.setAttribute('data-ready', '');
    }
    bar.style.opacity = '1';
  }, []);

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    moveBar();
    const ro = new ResizeObserver(() => moveBar()); // lebar link berubah saat font selesai dimuat
    ro.observe(nav);
    return () => ro.disconnect();
  }, [pathname, moveBar]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) dialog.showModal();
    if (!mobileOpen && dialog.open) dialog.close();
  }, [mobileOpen]);

  // Di puncak beranda header transparan di atas foto hero; selebihnya putih.
  const overlay = pathname === '/' && !solid;

  const scrollTopIfHome = (e: React.MouseEvent) => {
    if (pathname !== '/') return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <header
      onTransitionEnd={(e) => e.target === e.currentTarget && e.propertyName === 'translate' && hidden && setSolid(true)}
      className={`sticky top-0 z-50 h-18 border-b ease-out has-[:focus-visible]:translate-y-0 ${
        hidden ? '-translate-y-full' : ''
      } ${
        // Menurut halaman, bukan posisi scroll: kalau ikut scroll, seluruh isi meloncat 72px.
        pathname === '/' ? '-mb-18' : ''
      } ${
        overlay
          ? 'border-transparent bg-transparent transition-[translate,background-color,border-color] duration-200 [&_:focus-visible]:outline-white'
          : `bg-surface transition-[translate] duration-300 ${solid ? 'border-border' : 'border-transparent'}`
      }`}
    >
      <Container className="h-full flex items-center justify-between gap-6">
        <Link href="/" onClick={scrollTopIfHome} className="flex items-center gap-2 rounded-sm" aria-label="WasteLink, ke beranda">
          <Image src="/logo-mark.png" alt="" width={36} height={27} className="h-7 w-auto object-contain" />
          <Wordmark light={overlay} />
        </Link>

        <nav ref={navRef} aria-label="Utama" className="relative ms-auto hidden h-full items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                // Garis pindah begitu diklik, tanpa menunggu halaman selesai dimuat (kecuali buka di tab baru).
                onClick={(e) => !(e.metaKey || e.ctrlKey || e.shiftKey) && moveBar(e.currentTarget)}
                className={`inline-flex h-11 items-center rounded-sm px-3 text-body font-bold transition-colors duration-200 ${
                  overlay ? 'text-white/90 hover:text-white' : active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <span
            ref={barRef}
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-2 left-0 h-0.5 w-0 rounded-full opacity-0 ${overlay ? 'bg-white' : 'bg-primary'} data-ready:motion-safe:transition-[translate,width,opacity] data-ready:duration-300 data-ready:ease-out`}
          />
        </nav>

        <Link
          href="/collectors"
          className={`hidden h-10 items-center rounded-full px-5 text-small font-bold transition-colors duration-200 md:inline-flex ${
            overlay ? 'bg-white text-ink hover:bg-bg-alt' : 'bg-ink text-white hover:bg-primary'
          }`}
        >
          Cari pengepul
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className={`-mr-2 inline-flex size-11 items-center justify-center rounded-sm transition-colors duration-200 md:hidden ${overlay ? 'text-white hover:bg-white/15' : 'text-ink hover:bg-bg-alt'}`}
          aria-label="Buka menu"
          aria-haspopup="dialog"
          aria-expanded={mobileOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </Container>

      {/* Drawer mobile. Klik pada backdrop mengenai <dialog> itu sendiri (bukan isinya) → tutup. */}
      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => e.target === e.currentTarget && setMobileOpen(false)}
        className="md:hidden fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-[min(20rem,85vw)] max-w-none p-0 bg-bg text-ink border-l border-border overscroll-contain
          translate-x-full open:translate-x-0 starting:open:translate-x-full
          transition-[translate,display,overlay] transition-discrete duration-150 open:duration-200 ease-out
          backdrop:bg-ink/40"
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-6">
            <Wordmark />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="-mr-2 size-11 inline-flex items-center justify-center rounded-sm text-ink hover:bg-bg-alt transition-colors duration-150"
              aria-label="Tutup menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label="Utama" className="flex flex-col p-3">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-12 items-center rounded-sm border-l-2 px-4 text-h4 transition-colors duration-150 ${
                    active ? 'border-primary text-ink bg-bg-alt' : 'border-transparent text-muted hover:text-ink hover:bg-bg-alt'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/collectors"
            onClick={() => setMobileOpen(false)}
            className="mx-6 mb-6 mt-auto flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-5 text-body font-bold text-on-primary transition-colors duration-150 hover:bg-primary-hover"
          >
            Cari pengepul
          </Link>
        </div>
      </dialog>
    </header>
  );
};
