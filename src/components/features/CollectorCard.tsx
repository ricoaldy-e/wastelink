import { ViewTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { WhatsAppIcon } from '@/components/ui/whatsapp-icon';
import { buttonClass } from '@/components/ui/button-styles';
import { formatHours, mapsHref, waHref } from '@/lib/collector';

export interface CollectorCardData {
  id: string;
  name: string;
  description: string | null;
  address: string | null;
  image_url: string | null;
  whatsapp?: string | null;
  operational_hours?: string | null;
}

/** Kelas grid untuk CollectorCard: satu kolom (foto kecil di samping) di ponsel, kartu foto mulai sm. */
export const collectorGridClass = 'grid gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4';

const boxClass = 'grid h-full grid-cols-[6rem_minmax(0,1fr)] content-start overflow-hidden rounded-lg border border-border bg-surface sm:flex sm:flex-col';
const photoClass = 'relative m-3 aspect-square self-start overflow-hidden bg-bg-alt sm:m-0 sm:aspect-[4/3] sm:w-full sm:self-auto';
const textClass = 'min-w-0 py-3 pr-3 sm:p-4';
const actionClass = 'col-span-2 border-t border-border p-3 sm:mt-auto';

/**
 * Foto, jenis, nama, jam buka, lalu tombol kontak supaya orang bisa bertindak tanpa membuka detail.
 * Seluruh kartu bisa diklik lewat ::after pada tautan nama; tombol kontak berada di atasnya.
 */
export function CollectorCard({
  collector,
  categoryName,
  showCategory = true,
}: {
  collector: CollectorCardData;
  categoryName?: string | null;
  showCategory?: boolean;
}) {
  const hours = collector.operational_hours?.split('\n')[0]?.trim();
  const wa = waHref(collector.whatsapp, collector.name, categoryName);
  const map = mapsHref(collector.address);
  const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <article className={`group relative card-hover ${boxClass}`}>
      {/* Nama sama dengan foto di collectors/[id] → morph saat navigasi */}
      <ViewTransition name={`collector-image-${collector.id}`} share="morph">
        <div className={photoClass}>
          {collector.image_url ? (
            // alt kosong: nama pengepul sudah dibaca dari judul kartu
            <Image
              src={collector.image_url}
              alt=""
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 96px"
              className="object-cover"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-center text-small text-muted">
              Belum ada foto
            </div>
          )}
        </div>
      </ViewTransition>

      <div className={textClass}>
        {showCategory && categoryName && <p className="mb-1 text-small font-bold text-primary">{categoryName}</p>}
        <h3 className="font-display text-body font-bold leading-snug text-ink">
          <Link
            href={`/collectors/${collector.id}`}
            className="line-clamp-2 rounded-sm text-ink after:absolute after:inset-0"
          >
            {collector.name}
          </Link>
        </h3>
        {hours && <p className="mt-2 text-small tabular-nums text-muted">Buka {formatHours(hours)}</p>}
      </div>

      {(wa || map) && (
        <div className={`relative z-10 flex flex-wrap items-center gap-2 ${actionClass}`}>
            {wa && (
              <a href={wa} {...external} className={buttonClass('secondary', 'md', 'flex-1 px-4!')}>
                <WhatsAppIcon />
                WhatsApp
                <span className="sr-only"> {collector.name} (membuka tab baru)</span>
              </a>
            )}
            {map && (
              <a href={map} {...external} className={buttonClass('ghost', 'md', 'min-h-11')}>
                Rute
                <span className="sr-only"> ke {collector.name} (membuka tab baru)</span>
              </a>
            )}
        </div>
      )}
    </article>
  );
}

/** Pasangan CollectorCard untuk collectors/(list)/loading.tsx. */
export function CollectorCardSkeleton() {
  return (
    <div className={boxClass}>
      <Skeleton className={`${photoClass} rounded-none!`} />
      <div className={textClass}>
        <div className="font-display text-body leading-snug"><Skeleton className="h-[2lh] w-4/5" /></div>
        <div className="mt-2 text-small"><Skeleton className="h-[1lh] w-1/2" /></div>
      </div>
      <div className={actionClass}>
        <Skeleton className="h-11 rounded-full!" />
      </div>
    </div>
  );
}
