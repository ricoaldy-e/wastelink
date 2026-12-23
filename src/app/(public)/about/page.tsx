import Image from 'next/image';
import { Section } from '@/components/layout/Section';
import { PageHeader } from '@/components/layout/PageHeader';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { ButtonLink } from '@/components/ui/button-link';
import { ArrowIcon } from '@/components/ui/arrow-icon';
import { Reveal } from '@/components/ui/reveal';
import { publicMetadata } from '@/lib/site';

export const metadata = publicMetadata('Tentang | WasteLink', 'Apa itu WasteLink, apa yang bisa Anda lakukan di sini, dan batas layanannya.', '/about');

const can = [
  'Mencari pengepul menurut nama atau jenis limbah.',
  'Melihat jam buka, nomor WhatsApp, dan rute ke lokasi bila dicantumkan.',
  'Membaca cara mengelola tiap kategori limbah.',
  'Menghubungi pengepul langsung, tanpa akun dan tanpa biaya.',
];

const cannot = [
  'Tidak memproses pembayaran atau transaksi.',
  'Tidak mengatur penjemputan atau pengiriman.',
  'Belum memeriksa kelayakan pengepul, dan belum ada ulasan pengguna.',
];

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="h-full rounded-lg border border-border bg-surface p-6 md:p-8">
      <h3 className="text-h4 text-ink">{title}</h3>
      <ul className="mt-4">
        {items.map((item) => (
          <li key={item} className="border-t border-border py-3 text-body text-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader label="Tentang kami" title="Tentang WasteLink" description="Buku alamat pengepul limbah yang bisa dibuka siapa saja." />

      <Section contained>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading label="01 · Latar belakang" title="Sudah memilah, lalu dibawa ke mana?">
            Banyak orang mau memilah sampah, tetapi tidak tahu siapa yang menerimanya. WasteLink mengumpulkan informasi pengepul di satu tempat. Datanya dikelola oleh pengelola WasteLink.
          </SectionHeading>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/pengepul-pilah.jpg"
              alt="Seorang pengepul lanjut usia menarik gerobaknya di jalan"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={90}
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <Section className="bg-bg-alt" contained>
        <SectionHeading label="02 · Layanan" title="Apa yang kami lakukan, dan tidak" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal>
            <List title="Yang bisa Anda lakukan" items={can} />
          </Reveal>
          <Reveal delay={90}>
            <List title="Yang tidak kami lakukan" items={cannot} />
          </Reveal>
        </div>
        <ButtonLink href="/terms" variant="dark" className="mt-8">
          Ketentuan penggunaan
          <ArrowIcon />
        </ButtonLink>
      </Section>

      <Section contained>
        <SectionHeading label="03 · Mulai" title="Punya barang yang sudah dipilah?" />
        <ButtonLink href="/collectors" className="mt-8">
          Cari pengepul
          <ArrowIcon />
        </ButtonLink>
      </Section>
    </>
  );
}
