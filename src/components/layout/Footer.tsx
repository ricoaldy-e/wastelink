import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/container';
import { CONTACT_EMAIL, SITE_DESCRIPTION } from '@/lib/site';

/** Footer gelap. Outline fokus global (primary) tidak terlihat di sini, jadi diganti accent. */

const groups = [
  {
    id: 'footer-situs',
    title: 'Situs',
    links: [
      { href: '/', label: 'Beranda' },
      { href: '/collectors', label: 'Daftar pengepul' },
      { href: '/categories', label: 'Kategori limbah' },
      { href: '/about', label: 'Tentang WasteLink' },
    ],
  },
  {
    id: 'footer-informasi',
    title: 'Informasi',
    links: [
      { href: '/contact', label: 'Kontak' },
      { href: '/privacy', label: 'Kebijakan privasi' },
      { href: '/terms', label: 'Ketentuan penggunaan' },
    ],
  },
];

const linkClass = 'link-ui rounded-sm text-white/75 hover:text-white';

export const Footer = () => (
  <footer className="mt-auto bg-ink text-white [&_:focus-visible]:outline-accent">
    <Container className="pt-16 md:pt-20">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-12 md:gap-6">
        <div className="col-span-2 md:col-span-6">
          <p className="flex items-center gap-3">
            <Image src="/logo-mark.png" alt="" width={56} height={42} className="h-11 w-auto object-contain" />
            <span className="font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.02em]">WasteLink</span>
          </p>
          <p className="mt-5 max-w-[40ch] text-body text-white/75">{SITE_DESCRIPTION}</p>
          {CONTACT_EMAIL && (
            <a href={`mailto:${CONTACT_EMAIL}`} className={`mt-4 inline-block break-all text-body ${linkClass}`}>
              {CONTACT_EMAIL}
            </a>
          )}
        </div>

        {groups.map((group) => (
          <nav key={group.id} aria-labelledby={group.id} className="md:col-span-3">
            <h2 id={group.id} className="font-display text-body font-bold">
              {group.title}
            </h2>
            <ul className="mt-3 flex flex-col">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={`inline-flex min-h-11 items-center text-body ${linkClass}`}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-12 flex flex-col gap-2 border-t border-white/15 py-6 text-small text-white/65 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} WasteLink. Seluruh hak cipta dilindungi.</p>
        <Link href="/login" className="link-ui inline-flex min-h-11 items-center rounded-sm text-white/65 hover:text-white">
          Masuk admin
        </Link>
      </div>
    </Container>
  </footer>
);
