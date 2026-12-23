import { Section } from '@/components/layout/Section';
import { PageHeader } from '@/components/layout/PageHeader';
import { StateMessage } from '@/components/features/StateMessage';
import { createClient } from '@/lib/supabase/server';
import { getCategoryCounts } from '@/lib/category-counts';
import { CategoriesList } from '@/components/features/CategoriesList';
import { publicMetadata } from '@/lib/site';

export const metadata = publicMetadata('Kategori Limbah | WasteLink', 'Kategori limbah, cara mengelolanya, dan pengepul yang menerima masing-masing.', '/categories');

export default async function CategoriesPage() {
  const supabase = await createClient();

  const [{ data: categories, error }, counts] = await Promise.all([
    supabase.from('categories').select('id, name, description, image_url').order('name'),
    getCategoryCounts(supabase),
  ]);

  const sortedCategories = categories
    ? [...categories].sort((a, b) => a.name.localeCompare(b.name, 'id', { sensitivity: 'base' }))
    : [];

  return (
    <>
      <PageHeader
        label="Direktori"
        title="Kategori limbah"
        description="Pilih jenis yang Anda punya untuk melihat siapa yang menerimanya."
      />

      <Section className="pt-8 md:pt-10" contained>
        {error && (
          <StateMessage tone="error" title="Data kategori gagal dimuat">
            Muat ulang halaman ini. Kalau masih gagal, coba lagi beberapa menit lagi.
          </StateMessage>
        )}

        {!error && sortedCategories.length === 0 && (
          <StateMessage title="Belum ada kategori">
            Daftar ini akan terisi begitu pengelola menambahkan kategori.
          </StateMessage>
        )}

        {!error && sortedCategories.length > 0 && <CategoriesList categories={sortedCategories} counts={counts} />}
      </Section>
    </>
  );
}
