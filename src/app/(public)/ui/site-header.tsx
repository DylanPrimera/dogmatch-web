import Link from "next/link";
import { BrandIcon } from "@/components/ui/icons";

const sections = [
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/#verificacion", label: "Verificación" },
  { href: "/#preguntas", label: "Preguntas" },
];

export function SiteHeader({ showSections = false, stickyOnMobile = false }: { showSections?: boolean; stickyOnMobile?: boolean }) {
  return (
    <header
      className={
        stickyOnMobile
          ? "sticky top-0 z-40 border-b border-line bg-paper md:static md:border-b-0"
          : undefined
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-10 md:py-7">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-[-0.03em] text-ink no-underline">
          <BrandIcon className="size-7 text-accent-ink shrink-0" aria-hidden="true" />
          DogMatch
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-6 text-[15px] font-medium">
          {showSections
            ? sections.map((section) => (
                <a key={section.href} href={section.href.slice(1)} className="hidden text-ink-2 no-underline hover:text-ink md:inline">
                  {section.label}
                </a>
              ))
            : null}
          <Link
            href="/auth/login"
            className="rounded-full border border-ink/20 px-4 py-2 text-ink no-underline transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            Entrar
          </Link>
        </nav>
      </div>
    </header>
  );
}
