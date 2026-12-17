import Link from "next/link";
import { TrailIcon } from "@/components/ui/icons";
import { supportEmail } from "@/config/support";

export function SiteFooter() {
  return (
    <>
      <div className="flex justify-center pb-10 text-accent-ink" aria-hidden="true">
        <TrailIcon className="size-10 shrink-0" aria-hidden="true" />
      </div>
      <footer>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-ink-2 md:flex-row md:items-center md:justify-between md:px-10">
          <p>
            <span className="font-bold text-ink">DogMatch</span> conecta dueños. No reemplaza el criterio de tu veterinario.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link href="/terms" className="text-ink-2 hover:text-ink">
              Términos
            </Link>
            <Link href="/privacy" className="text-ink-2 hover:text-ink">
              Tratamiento de datos
            </Link>
            <a href={`mailto:${supportEmail()}`} className="text-ink-2 hover:text-ink">
              Contacto
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
