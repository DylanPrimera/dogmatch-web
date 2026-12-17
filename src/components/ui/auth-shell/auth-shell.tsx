import { IconLock } from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandIcon } from "@/components/ui/icons";

export function AuthShell({ headRight, children }: { headRight?: ReactNode; children: ReactNode }) {
  return (
    <>
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5 lg:px-10 lg:py-7">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-[-0.03em] text-ink no-underline">
          <BrandIcon className="size-7 shrink-0 text-accent-ink" />
          DogMatch
        </Link>
        {headRight}
      </header>
      <main id="content" className="mx-auto max-w-5xl px-5 pb-16 pt-4 lg:px-10 lg:pt-8">
        {children}
      </main>
      <footer className="mx-auto max-w-5xl px-5 pb-10 text-[13px] text-ink-2 lg:px-10">
        <Link href="/terms" className="text-ink-2 underline">
          Términos de uso
        </Link>
        <span aria-hidden="true"> · </span>
        <Link href="/privacy" className="text-ink-2 underline">
          Política de tratamiento de datos
        </Link>
      </footer>
    </>
  );
}

