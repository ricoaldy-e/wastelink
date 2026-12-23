import { Section } from '@/components/layout/Section';
import { PageHeader } from '@/components/layout/PageHeader';
import { StateMessage } from '@/components/features/StateMessage';
import { createClient } from '@/lib/supabase/server';
import { CollectorsList } from '@/components/features/CollectorsList';
import { publicMetadata } from '@/lib/site';

export const metadata = publicMetadata('Daftar Pengepul | WasteLink', 'Daftar pengepul limbah beserta jam buka, WhatsApp, dan rute. Cari menurut nama atau jenis limbah.', '/collectors');

const first = (v: string | string[] | undefined) => (typeof v === 'string' ? v.trim().slice(0, 100) : '');

export default async function CollectorsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; kategori?: string | string[] }>;
}) {
  const params = await searchParams;
  // Hanya dipakai sebagai nilai awal filter di klien; dibatasi panjangnya.
  const initialQuery = first(params.q);
  const initialCategory = first(params.kategori);
  const supabase = await createClient();

  const { data: collectors, error } = await supabase
    .from('collectors')
    .select(`
      id, name, description, address, status, image_url, whatsapp, operational_hours,
      categories (
        name
      )
    `)
    .eq('status', true)
    .order('name');

  const sortedCollectors = collectors
    ? [...collectors].sort((a, b) => a.name.localeCompare(b.name, 'id', { sensitivity: 'base' }))
    : [];

  const formattedCollectors = sortedCollectors.map(collector => ({
    ...collector,
    categories: Array.isArray(collector.categories)
      ? (collector.categories[0] || null)
      : (collector.categories || null)
  }));

  return (
    <>
      <PageHeader
        label="Direktori"
        title="Daftar pengepul"
        description="Cari menurut nama atau jenis limbah, lalu hubungi langsung dari daftar ini."
      />

      <Section className="pt-8 md:pt-10" contained>
        {error && (
          <StateMessage tone="error" title="Data pengepul gagal dimuat">
            Muat ulang halaman ini. Kalau masih gagal, coba lagi beberapa menit lagi.
          </StateMessage>
        )}

        {!error && formattedCollectors.length === 0 && (
          <StateMessage
            title="Belum ada pengepul terdaftar"
          >
            Daftar ini akan terisi begitu pengelola menambahkan pengepul.
          </StateMessage>
        )}

        {!error && formattedCollectors.length > 0 && (
          // key: navigasi klien ke ?q= / ?kategori= lain me-reset state filter
          <CollectorsList
            key={`${initialQuery}|${initialCategory}`}
            collectors={formattedCollectors}
            initialQuery={initialQuery}
            initialCategory={initialCategory}
          />
        )}
      </Section>
    </>
  );
}
