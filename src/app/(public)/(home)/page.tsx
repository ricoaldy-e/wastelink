import Form from 'next/form';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon } from '@/components/ui/arrow-icon';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { ButtonLink } from '@/components/ui/button-link';
import { buttonClass } from '@/components/ui/button-styles';
import { CategoryCard } from '@/components/features/CategoryCard';
import { CollectorCard, collectorGridClass } from '@/components/features/CollectorCard';
import { SectionHeading } from '@/components/layout/SectionHeading';
import { LeafPattern } from '@/components/layout/LeafPattern';
import { Section } from '@/components/layout/Section';
import { createClient } from '@/lib/supabase/server';
import { getCategoryCounts } from '@/lib/category-counts';
import { publicMetadata, SITE_DESCRIPTION, COLLECTOR_DISCLAIMER } from '@/lib/site';

export const metadata = publicMetadata('WasteLink | Direktori Pengepul Limbah', SITE_DESCRIPTION, '/');

const steps = [
  { title: 'Pilah di rumah', desc: 'Pisahkan botol, kardus, atau cangkang dari sampah lain. Jaga tetap kering dan bebas sisa makanan.' },
  { title: 'Pilih pengepul', desc: 'Cari yang menerima jenis limbah Anda, lalu periksa jam buka dan lokasinya.' },
  { title: 'Hubungi langsung', desc: 'Tanyakan harga dan cara serah terima lewat WhatsApp. Keduanya Anda sepakati dengan pengepul.' },
];

const facts = ['Gratis, tanpa perlu membuat akun', 'Hubungi pengepul langsung, tanpa perantara', 'Data dicatat dan diperbarui oleh pengelola WasteLink'];

export default async function HomePage() {
  const supabase = await createClient();
  const [{ data: categories }, { data: collectors }, { count: collectorsCount }, counts] = await Promise.all([
    supabase.from('categories').select('id, name, description, image_url').order('name').limit(4),
    supabase
      .from('collectors')
      .select('id, name, description, address, image_url, whatsapp, operational_hours, categories ( name )')
      .eq('status', true)
      .order('created_at', { ascending: false })
      .limit(4),
    supabase.from('collectors').select('*', { count: 'exact', head: true }).eq('status', true),
    getCategoryCounts(supabase),
  ]);

  return (
    <>
      {/* Hero selayar penuh di bawah header transparan. Gelap hanya di sisi teks dan tepi atas (keterbacaan). */}
      <section data-hero className="relative isolate flex min-h-[min(52rem,100svh)] items-end overflow-hidden bg-ink text-white [&_:focus-visible]:outline-white">
        <Image
          src="/images/pengepul-hero.jpg"
          alt="Seorang pengepul tersenyum sambil menarik gerobak penuh karung limbah di jalan permukiman"
          fill
          priority
          sizes="(min-width: 1024px) 100vw, 180vw"
          quality={90}
          className="hero-zoom -z-20 object-cover object-[76%_25%]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/60 to-ink/10 lg:bg-linear-to-r lg:from-ink/90 lg:via-ink/55 lg:to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-ink/60 to-transparent" />

        <Container className="pb-12 pt-32 md:pb-20">
          <h1 className="rise max-w-[20ch] text-[length:clamp(2.125rem,1.3rem_+_2.9vw,3.75rem)] uppercase leading-[1.1] tracking-[-0.01em]">
            Temukan pengepul untuk sampah terpilah Anda
          </h1>
          <p className="rise mt-5 max-w-[46ch] text-body-lg text-white/90 [--d:120ms]">
            Cari menurut jenis limbah, periksa jam bukanya, lalu hubungi lewat WhatsApp. Gratis, tanpa akun.
          </p>
          <Form action="/collectors" role="search" className="rise mt-8 flex max-w-xl items-center gap-1 rounded-full bg-white p-1.5 shadow-lg [--d:240ms]">
            <input
              name="q"
              type="search"
              aria-label="Cari nama pengepul atau jenis limbah"
              placeholder="Kardus, botol, atau pengepul…"
              autoComplete="off"
              enterKeyHint="search"
              className="h-11 min-w-0 flex-1 rounded-full px-4 text-body text-ink placeholder:text-subtle focus-visible:outline-primary! sm:px-5"
            />
            <button type="submit" aria-label="Cari pengepul" className={buttonClass('primary', 'md', 'shrink-0 focus-visible:outline-primary! max-sm:w-11 max-sm:px-0!')}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" className="size-5 sm:hidden">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="max-sm:hidden">Cari pengepul</span>
            </button>
          </Form>
          {categories && categories.length > 0 && (
            <ul aria-label="Cari menurut kategori" className="rise mt-4 flex flex-wrap gap-2 [--d:360ms]">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/collectors?kategori=${encodeURIComponent(cat.name)}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-white/45 px-5 text-small font-bold text-white transition-colors duration-150 hover:bg-white hover:text-ink"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {categories && categories.length > 0 && (
        <Section contained>
            <SectionHeading label="01 · Jenis limbah" title="Apa yang Anda punya?">
              Pilih jenisnya untuk melihat cara mengelolanya dan siapa yang menerimanya.
            </SectionHeading>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {categories.map((cat, i) => (
                <Reveal as="li" key={cat.id} delay={i * 90}>
                  <CategoryCard category={cat} count={counts[cat.id] ?? 0} />
                </Reveal>
              ))}
            </ul>
        </Section>
      )}

      {collectors && collectors.length > 0 && (
        <Section className="bg-bg-alt" contained>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading label="02 · Pengepul" title="Hubungi mereka langsung" />
            <ButtonLink href="/collectors" variant="dark">
              Lihat semua {collectorsCount ?? collectors.length} pengepul
              <ArrowIcon />
            </ButtonLink>
          </div>

          <ul className={`mt-10 ${collectorGridClass}`}>
            {collectors.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 90}>
                <CollectorCard collector={c} categoryName={(Array.isArray(c.categories) ? c.categories[0] : c.categories)?.name} />
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 max-w-prose text-small text-muted">{COLLECTOR_DISCLAIMER}</p>
        </Section>
      )}
      <section className="relative isolate overflow-hidden bg-primary text-white [&_:focus-visible]:outline-white">
        <LeafPattern />
        <Container className="py-[clamp(3rem,2rem_+_4vw,6rem)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading label="03 · Cara kerja" title="Tiga langkah, tanpa perantara" light />
            <ButtonLink href="/collectors" variant="light">
              Cari pengepul
              <ArrowIcon />
            </ButtonLink>
          </div>
          <ol className="-mx-4 mt-10 border-t border-white/20">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90} className="grid gap-3 border-b border-white/20 px-4 py-8 md:grid-cols-12 md:items-baseline md:gap-6">
                <h3 className="font-display text-[1.375rem] font-bold uppercase leading-tight md:col-span-5">
                  <span className="me-4 inline-block text-[2.5rem] font-extrabold leading-none text-accent">{i + 1}</span>
                  {step.title}
                </h3>
                <p className="max-w-[56ch] text-body-lg text-white/90 md:col-span-7">{step.desc}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <Section contained>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading label="04 · Tentang" title="Memilah jadi lebih mudah untuk semua">
              WasteLink mempertemukan warga dengan pengepul limbah. Anda mendapat uang dari barang yang biasanya terbuang, pengepul mendapat pasokan dan penghasilan, dan lebih sedikit yang berakhir di tempat pembuangan.
            </SectionHeading>
            <ul className="mt-6 border-t border-border">
              {facts.map((fact) => (
                <li key={fact} className="border-b border-border py-3 text-body font-bold text-ink">
                  {fact}
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="dark" className="mt-8">
              Selengkapnya
              <ArrowIcon />
            </ButtonLink>
          </Reveal>
          <Reveal delay={90}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/pengepul-pilah.jpg"
                alt="Seorang pengepul lanjut usia menarik gerobaknya di jalan, bertumpu pada pegangan gerobak"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

    </>
  );
}
