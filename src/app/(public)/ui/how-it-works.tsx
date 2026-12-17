import { ConsentDemo } from "./consent-demo";
import { IconBrandWhatsapp, IconCircleCheck } from "@tabler/icons-react";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 md:scroll-mt-0 bg-ivory">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="min-w-0 md:col-span-5 md:sticky md:top-10 md:self-start">
          <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] md:text-[2.75rem]">Primero se conocen en la app. El WhatsApp, después.</h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-2">Así avanza cada conversación. Nadie recibe tu número sin que tú lo decidas.</p>
        </div>
        <ol className="relative grid min-w-0 gap-10 md:col-span-6 md:col-start-7">
          <li className="relative grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
            <span className="flex size-10 items-center justify-center rounded-full border border-ink/25 text-sm font-bold tabular-nums">1</span>
            <div className="min-w-0"><h3 className="text-xl font-bold tracking-[-0.02em]">Crea el perfil de tu perro</h3><p className="mt-2 leading-relaxed text-ink-2">Nombre, raza, sexo, fecha de nacimiento, tu municipio y de 2 a 6 fotos. Con el perfil completo ya apareces para otros dueños.</p></div>
          </li>
          <li className="relative grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
            <span className="flex size-10 items-center justify-center rounded-full border border-ink/25 text-sm font-bold tabular-nums">2</span>
            <div className="min-w-0"><h3 className="text-xl font-bold tracking-[-0.02em]">Descubre perros compatibles</h3><p className="mt-2 leading-relaxed text-ink-2">Ves perros de su misma raza, del sexo opuesto y de 12 meses o más. Primero los verificados, luego los más cercanos. Si das like y el otro dueño también, hay match.</p></div>
          </li>
          <li className="relative grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
            <span className="flex size-10 items-center justify-center rounded-full border border-ink/25 text-sm font-bold tabular-nums">3</span>
            <div className="min-w-0"><h3 className="text-xl font-bold tracking-[-0.02em]">Hablen en el chat de DogMatch</h3><p className="mt-2 leading-relaxed text-ink-2">El chat solo se abre con match. Si algo no te gusta, puedes deshacer el match, bloquear o reportar.</p></div>
          </li>
          <li className="relative grid min-w-0 grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
            <span className="flex size-10 items-center justify-center rounded-full bg-ink text-sm font-bold tabular-nums text-paper">4</span>
            <div className="min-w-0">
              <h3 className="text-xl font-bold tracking-[-0.02em]">Compartan el WhatsApp si los dos quieren</h3>
              <p className="mt-2 leading-relaxed text-ink-2">El número aparece solo cuando ambos aceptan. Y puedes retirarlo cuando quieras.</p>
              <ConsentDemo>
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink-2"><span className="rounded-full bg-ink/80 px-2 py-0.5 text-paper">Ejemplo</span> Chat con el dueño de Max</p>
                <ul className="grid gap-2 text-[15px]">
                  <li className="consent-row flex items-center justify-between gap-3 rounded-xl bg-ivory px-3 py-2.5"><span>Tú</span><span className="flex items-center gap-1.5 font-semibold text-moss"><IconCircleCheck className="size-[18px] shrink-0" aria-hidden="true" /> Aceptaste</span></li>
                  <li className="consent-row flex items-center justify-between gap-3 rounded-xl bg-ivory px-3 py-2.5"><span>Dueño de Max</span><span className="flex items-center gap-1.5 font-semibold text-moss"><IconCircleCheck className="size-[18px] shrink-0" aria-hidden="true" /> Aceptó</span></li>
                  <li className="consent-row consent-row--wa flex items-center gap-2 rounded-xl bg-moss px-3 py-2.5 font-semibold text-paper"><IconBrandWhatsapp className="size-5 shrink-0" aria-hidden="true" /> WhatsApp compartido</li>
                </ul>
              </ConsentDemo>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
