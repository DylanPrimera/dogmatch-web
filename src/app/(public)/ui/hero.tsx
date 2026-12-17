import Image from "next/image";
import Link from "next/link";
import { IconArrowDown, IconArrowRight, IconMapPin } from "@tabler/icons-react";
import { VerifiedIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-4 md:grid-cols-12 md:gap-8 md:px-10 md:pb-20 md:pt-10">
      <div className="md:col-span-6 md:pt-6">
        <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-[-0.035em] text-headline md:text-[4.25rem]">Pareja para tu perro<span className="-ml-[0.06em]">,</span> de su misma raza<span className="-ml-[0.06em]">.</span></h1>
        <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-ink-2 md:text-xl">Perros verificados y un chat seguro dentro de la app. Tu WhatsApp solo se comparte si los dos dueños aceptan.</p>
        <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
          <Link href="/auth/register" className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-4 text-base font-semibold text-on-accent no-underline shadow-[0_6px_18px_-8px_rgba(43,26,31,.45)] transition-[background-color,transform] duration-200 hover:bg-accent-hover active:translate-y-px sm:w-auto">Crear el perfil de mi perro <IconArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" aria-hidden="true" /></Link>
          <a href="#como-funciona" className="inline-flex items-center gap-1.5 text-base font-semibold text-ink underline decoration-ink/30 hover:decoration-ink">Cómo funciona <IconArrowDown className="size-[18px] shrink-0" aria-hidden="true" /></a>
        </div>
        <p className="mt-4 text-sm text-ink-2">Gratis. Entras con Google o con tu correo.</p>
      </div>

      <figure className="hero-fig relative md:col-span-6 md:col-start-7">
        <div className="relative overflow-hidden rounded-2xl bg-line">
          <Image src="/images/golden-3.jpg" alt="Golden Retriever de pelo claro mirando hacia la derecha, foto de ejemplo" className="aspect-[4/5] w-full object-cover object-[88%_45%] md:aspect-[5/6]" width={1400} height={1050} sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw" priority />
          <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold tracking-wide text-paper backdrop-blur-sm">Ejemplo</span>
        </div>
        <figcaption className="relative -mt-24 mx-4 rounded-2xl bg-paper p-5 shadow-[0_18px_40px_-18px_rgba(43,26,31,.45)] md:absolute md:-left-10 md:bottom-10 md:mx-0 md:mt-0 md:w-80">
          <p className="text-lg font-bold tracking-[-0.02em] text-ink">Luna <span className="font-medium text-ink-2">· Golden Retriever</span></p>
          <p className="mt-1 text-[15px] text-ink-2">Hembra · 3 años</p>
          <ul className="mt-4 grid gap-2 text-[15px]">
            <li className="flex items-center gap-2 text-ink"><IconMapPin className="size-[18px] text-ink-2 shrink-0" aria-hidden="true" /> A 5–10 km de ti</li>
            <li className="flex items-center gap-2 font-semibold text-moss"><VerifiedIcon className="size-[18px] shrink-0" aria-hidden="true" /> Vacunas verificadas</li>
          </ul>
        </figcaption>
      </figure>
    </section>
  );
}
