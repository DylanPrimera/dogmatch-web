import type { ReactNode } from "react";

export default function StandardLayout({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-6xl px-5 pb-28 pt-5 lg:px-10 lg:pb-12 lg:pt-10">{children}</div>;
}
