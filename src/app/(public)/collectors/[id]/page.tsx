import { ViewTransition } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { BackLink } from '@/components/ui/back-link';
import { Container } from '@/components/ui/container';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { buttonClass } from '@/components/ui/button-styles';
import { Section } from '@/components/layout/Section';
import { createClient } from '@/lib/supabase/server';
import { publicMetadata, COLLECTOR_DISCLAIMER } from '@/lib/site';
import { formatHours, mapsHref, waHref } from '@/lib/collector';

interface CollectorDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CollectorDetailPageProps) {
  const resolvedParams = await params;
  const supabase = await createClient();
  const { data: collector } = await supabase
    .from('collectors')
    .select('name, description')
    .eq('id', resolvedParams.id)
    .eq('status', true)
    .single();

  if (!collector) {
    notFound();
  }

  return publicMetadata(`${collector.name} | WasteLink`, `Kontak, lokasi, dan jam buka ${collector.name}.`, `/collectors/${encodeURIComponent(resolvedParams.id)}`);
}

function InfoRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[8rem_minmax(0,1fr)] items-baseline gap-4 border-b border-border py-4">
      <dt className="text-small text-muted">{label}</dt>
      <dd className="text-body font-medium text-ink">{children}</dd>
    </div>
  );
}

const Missing = () => <span className="font-normal text-muted">Belum dicantumkan</span>;

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default async function CollectorDetailPage({ params }: CollectorDetailPageProps) {
  const resolvedParams = await params;
  const supabase = await createClient();

  const { data: collector, error } = await supabase
    .from('collectors')
    .select(`
      *,
      categories (
        name
      )
    `)
    .eq('id', resolvedParams.id)
    .single();

  if (error || !collector || collector.status !== true) {
    notFound();
  }

  const category: string | undefined = collector.categories?.name;
  const wa = waHref(collector.whatsapp, collector.name, category);
  const map = mapsHref(collector.address);

  const waContent = (
    <>
      <WhatsAppIcon />
      Hubungi via WhatsApp
      <span className="sr-only">(membuka tab baru)</span>
    </>
  );

  return (
    <Section className="pt-6 md:pt-8" contained={false}>
      <Container>
        <BackLink href="/collectors">Semua pengepul</BackLink>

        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ViewTransition name={`collector-image-${collector.id}`} share="morph">
              {/* contain: foto tidak boleh terpotong; salinan buram mengisi sisi kosong foto potret */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-bg-alt">
                {collector.image_url ? (
                  <>
                  <Image src={collector.image_url} alt="" aria-hidden="true" fill sizes="64px" className="scale-110 object-cover opacity-70 blur-2xl" />
                  <Image
                    src={collector.image_url}
                    alt={`Foto ${collector.name}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    quality={90}
                    className="object-contain"
                  />
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-small text-muted">Belum ada foto</div>
                )}
              </div>
            </ViewTransition>
          </div>

          <div className="lg:col-span-5">
            <h1 className="break-words text-h2 text-ink">{collector.name}</h1>
            {category && <p className="mt-3 text-body-lg font-semibold text-primary">Menerima limbah {category.toLowerCase()}</p>}
            {collector.description && <p className="mt-3 max-w-[56ch] text-body text-muted">{collector.description}</p>}

            {(wa || map) && (
              <div className="mt-6 flex flex-wrap gap-3">
                {wa && (
                  <a href={wa} {...external} className={buttonClass('primary', 'md', 'max-md:hidden')}>
                    {waContent}
                  </a>
                )}
                {map && (
                  <a href={map} {...external} className={buttonClass('secondary', 'md', 'max-md:w-full')}>
                    Rute di Google Maps
                    <span className="sr-only">(membuka tab baru)</span>
                  </a>
                )}
              </div>
            )}

            <dl className="mt-8 border-t border-border">
              <InfoRow label="Jam buka">
                {collector.operational_hours ? <span className="whitespace-pre-line tabular-nums">{formatHours(collector.operational_hours)}</span> : <Missing />}
              </InfoRow>
              <InfoRow label="WhatsApp">
                {collector.whatsapp ? <span className="tabular-nums">{collector.whatsapp}</span> : <Missing />}
              </InfoRow>
              <InfoRow label="Lokasi">{map ? 'Tersedia di Google Maps' : <Missing />}</InfoRow>
            </dl>
            <p className="mt-5 max-w-prose text-small text-muted">{COLLECTOR_DISCLAIMER}</p>
          </div>
        </div>
      </Container>

      {/* Mobile: tombol menempel di dasar layar selama bagian ini terlihat, lalu berhenti di ujungnya
          (sticky di dalam Section, bukan fixed, jadi tidak menutupi footer). */}
      {wa && (
        <div className="sticky bottom-0 z-30 mt-8 border-t border-border bg-surface px-6 py-3 md:hidden">
          <a href={wa} {...external} className={buttonClass('primary', 'md', 'w-full')}>
            {waContent}
          </a>
        </div>
      )}
    </Section>
  );
}
