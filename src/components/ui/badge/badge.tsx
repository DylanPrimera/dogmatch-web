import type { ReactNode } from "react";

type Tone = "verified" | "pending" | "rejected";

export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
