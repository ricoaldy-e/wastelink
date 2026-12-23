import { Container } from '@/components/ui/container';
import { LeafPattern } from '@/components/layout/LeafPattern';

/**
 * Kepala halaman dalam. Teks statis, jadi loading.tsx memakai komponen yang sama persis dan tidak ada
 * layout shift saat data tiba. Tanpa animasi masuk sendiri (transisi halaman sudah cukup).
 */
export function PageHeader({ label, title, description }: { label?: string; title: string; description: string }) {
  return (
    <div className="relative isolate overflow-hidden bg-primary text-white">
      <LeafPattern />
      <Container className="py-8 md:py-11">
        {label && <p className="mb-2 font-display text-small font-bold uppercase tracking-[0.08em] text-white/75">{label}</p>}
        <h1 className="text-h1 uppercase">{title}</h1>
        <p className="mt-4 max-w-[56ch] text-body-lg text-white/90">{description}</p>
      </Container>
    </div>
  );
}
