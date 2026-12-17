import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

export function ClosingCta() {
  return (
    <section className="px-5 pb-20 md:px-10 md:pb-28">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-2xl bg-cta-band px-6 py-12 text-cta-text md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
        <h2 className="max-w-[20ch] text-3xl font-bold leading-tight tracking-[-0.03em] md:text-4xl">Crea el perfil de tu perro en unos minutos.</h2>
        <Link href="/auth/register" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cta-btn px-7 py-4 font-semibold text-cta-btn-text no-underline transition-colors hover:bg-cta-btn-hover md:w-auto">Crear el perfil de mi perro <IconArrowRight className="size-5 shrink-0" aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
