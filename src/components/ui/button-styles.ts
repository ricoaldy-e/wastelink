/**
 * Gaya tombol bersama, dipakai <Button> dan <ButtonLink>. Berupa string (bukan komponen client),
 * jadi aman diimpor dari server component. docs/DESIGN.md §7–8.
 * Pakai `not-disabled:` (bukan `enabled:`) supaya juga berlaku pada <a>.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'light' | 'ghost' | 'danger' | 'danger-ghost';
export type ButtonSize = 'md' | 'sm';

const base = [
  'inline-flex items-center justify-center gap-2',
  'transition-[color,background-color,border-color,translate,scale] duration-150 ease-out',
  'not-disabled:motion-safe:active:scale-[0.97]',
  'not-disabled:active:translate-y-px',
  'disabled:cursor-not-allowed',
].join(' ');

const color: Record<ButtonVariant, string> = {
  dark: 'bg-ink text-white hover:bg-primary',
  light: 'bg-white text-ink hover:bg-primary-subtle',
  primary: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-border disabled:text-border-strong',
  secondary:
    'border border-primary bg-transparent text-primary not-disabled:hover:bg-primary-subtle disabled:border-border disabled:text-border-strong',
  ghost: 'bg-transparent text-primary not-disabled:hover:bg-primary-subtle disabled:text-border-strong',
  danger: 'bg-error text-white hover:bg-error-hover active:bg-error-pressed disabled:bg-border disabled:text-border-strong',
  'danger-ghost':
    'bg-transparent text-error underline decoration-transparent hover:text-error-hover hover:decoration-current active:text-error-pressed disabled:text-border-strong disabled:decoration-transparent',
};

const filled = { md: 'h-11 rounded-full px-6 text-small font-bold', sm: 'h-10 rounded-full px-4 text-small font-bold' };
const ghost = { md: 'rounded-full px-3 py-2 text-small font-bold', sm: 'min-h-10 rounded-full px-3 text-small font-bold' };

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra = '') {
  const isGhost = variant === 'ghost' || variant === 'danger-ghost';
  return [base, color[variant], (isGhost ? ghost : filled)[size], extra].filter(Boolean).join(' ');
}
