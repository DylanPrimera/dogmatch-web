import { IconMapPin, IconMessageCircle, IconUsers } from "@tabler/icons-react";
import { VerifiedIcon } from "@/components/ui/icons";

export function Benefits() {
  return (
    <section className="border-t border-line" aria-labelledby="beneficios-t">
      <h2 id="beneficios-t" className="sr-only">Por qué DogMatch</h2>
      <ul className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-2 md:grid-cols-4 md:gap-10 md:px-10 md:py-16">
        <li><span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink"><IconUsers className="size-6 shrink-0" aria-hidden="true" /></span><h3 className="mt-4 text-lg font-bold tracking-[-0.02em]">Solo tu raza</h3><p className="mt-1.5 leading-relaxed text-ink-2">Ves perros de la misma raza que el tuyo, adultos y de sexo opuesto.</p></li>
        <li><span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink"><VerifiedIcon className="size-6 shrink-0" aria-hidden="true" /></span><h3 className="mt-4 text-lg font-bold tracking-[-0.02em]">Perros verificados</h3><p className="mt-1.5 leading-relaxed text-ink-2">Un administrador revisa el carné de vacunas o el pedigrí.</p></li>
        <li><span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink"><IconMessageCircle className="size-6 shrink-0" aria-hidden="true" /></span><h3 className="mt-4 text-lg font-bold tracking-[-0.02em]">Chat seguro primero</h3><p className="mt-1.5 leading-relaxed text-ink-2">Hablan en la app. El WhatsApp se comparte si los dos aceptan.</p></li>
        <li><span className="flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-ink"><IconMapPin className="size-6 shrink-0" aria-hidden="true" /></span><h3 className="mt-4 text-lg font-bold tracking-[-0.02em]">Toda Colombia</h3><p className="mt-1.5 leading-relaxed text-ink-2">Todos los municipios del país, con distancia solo aproximada.</p></li>
      </ul>
    </section>
  );
}
