import { Section } from "@/components/layout/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { Skeleton } from "@/components/ui/skeleton";

// Cermin categories/(list)/page.tsx + CategoriesList.tsx + CategoryCard.tsx: ubah bersamaan.
export default function PublicCategoriesLoading() {
  return (
    <>
      <PageHeader
        label="Direktori"
        title="Kategori limbah"
        description="Pilih jenis yang Anda punya untuk melihat siapa yang menerimanya."
      />

      <Section className="pt-8 md:pt-10" contained>
        <Skeleton className="h-11 w-full max-w-md" />

        <div className="mt-8 flex min-h-11 items-center">
          <div className="w-28 text-small">
            <Skeleton className="h-[1lh]" />
          </div>
        </div>

        <ul className="mt-2 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 2 }, (_, i) => (
            <li key={i}>
              <div className="flex h-full items-stretch rounded-lg border border-border bg-surface">
                <Skeleton className="min-h-32 w-28 shrink-0 rounded-none! md:min-h-44 md:w-44" />
                <div className="flex min-w-0 flex-1 flex-col justify-center p-5 md:p-7">
                  <Skeleton className="h-8 w-3/5 md:h-10" />
                  <div className="mt-2 text-small"><Skeleton className="h-[1lh]" /></div>
                  <div className="mt-4 text-small"><Skeleton className="h-[1lh] w-1/3" /></div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
