import { ViewTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowIcon } from '@/components/ui/arrow-icon';

export interface CategoryCardData {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
}

/** Papan kategori: gambar penanda, nama, penjelasan singkat, dan jumlah pengepul. Dipakai Beranda dan daftar kategori. */
export function CategoryCard({ category, count }: { category: CategoryCardData; count: number }) {
  return (
    <Link
      href={`/categories/${category.id}`}
      className="group flex h-full items-stretch rounded-lg border border-border bg-surface card-hover"
    >
      <ViewTransition name={`category-image-${category.id}`} share="morph">
        <div className="relative min-h-32 w-28 shrink-0 border-r border-border md:min-h-44 md:w-44">
          {category.image_url && (
            // alt kosong: nama kategori sudah dibaca dari judul kartu
            <Image
              src={category.image_url}
              alt=""
              fill
              sizes="(min-width: 768px) 176px, 112px"
              className="object-contain p-4 md:p-6"
            />
          )}
        </div>
      </ViewTransition>

      <div className="flex min-w-0 flex-1 flex-col justify-center p-5 md:p-7">
        <h3 className="font-display text-[1.5rem] font-extrabold leading-tight text-ink">{category.name}</h3>
        <p className="mt-2 line-clamp-2 text-small text-muted">{category.description}</p>
        <p className="mt-3 flex items-center gap-2 text-small font-bold text-primary">
          <span className="tabular-nums">{count > 0 ? `Lihat ${count} pengepul` : 'Belum ada pengepul'}</span>
          <ArrowIcon />
        </p>
      </div>
    </Link>
  );
}
