export function LegalPlaceholder({ children }: { children: string }) {
  return <mark className="rounded bg-accent-soft px-1 font-semibold text-accent-ink">{children}</mark>;
}
