// The Confra mark: a C, and three lines meeting at one point inside it.
export function ConfraMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} fill="none" stroke="currentColor" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M47 13A24 24 0 1 0 47 51" strokeWidth="10" />
      <path d="M57 18L31 32M59 32L31 32M57 46L31 32" strokeWidth="7" />
      <circle cx="30" cy="32" r="7" fill="currentColor" stroke="none" />
    </svg>
  );
}
