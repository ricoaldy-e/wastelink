/** Pola daun dari bentuk logo, sangat tipis. Induknya harus `relative isolate overflow-hidden`. */
export function LeafPattern({ className = '-right-20 -top-10 w-[34rem]' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 400" fill="currentColor" className={`pointer-events-none absolute -z-10 text-white/[0.06] ${className}`}>
      <path d="M0 200C0 90 90 0 200 0c0 110-90 200-200 200ZM200 200c0-110 90-200 200-200 0 110-90 200-200 200ZM0 400c0-110 90-200 200-200 0 110-90 200-200 200ZM200 400c0-110 90-200 200-200 0 110-90 200-200 200Z" />
    </svg>
  );
}
