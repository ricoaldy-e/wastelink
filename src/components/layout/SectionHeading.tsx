/** Kepala bagian: label (boleh bernomor), judul kapital tebal, satu kalimat penjelas. */
export function SectionHeading({
  label,
  title,
  children,
  light = false,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`font-display text-small font-bold uppercase tracking-[0.08em] ${light ? 'text-white/75' : 'text-subtle'}`}>{label}</p>
      <h2 className={`mt-2 text-h2 uppercase ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {children && <p className={`mt-4 max-w-[54ch] text-body-lg ${light ? 'text-white/90' : 'text-muted'}`}>{children}</p>}
    </div>
  );
}
