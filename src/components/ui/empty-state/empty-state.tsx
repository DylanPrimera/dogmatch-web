import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <section className="flex flex-col items-center px-6 py-12 text-center">
      <span className="text-accent-ink">{icon}</span>
      <h2 className="mt-4 text-xl font-bold tracking-[-0.02em] text-ink">{title}</h2>
      {description ? <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-ink-2">{description}</p> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </section>
  );
}
