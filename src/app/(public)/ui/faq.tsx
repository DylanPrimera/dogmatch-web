import { IconChevronDown } from "@tabler/icons-react";

export function Faq() {
  return (
    <section id="preguntas" className="scroll-mt-20 md:scroll-mt-0 mx-auto max-w-3xl px-5 py-20 md:px-10 md:py-28">
      <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] md:text-[2.75rem]">Preguntas frecuentes</h2>
      <div className="mt-10 divide-y divide-line border-y border-line">
        <details className="disclosure group py-5" open><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">¿Cuánto cuesta?<IconChevronDown className="size-5 text-ink-2 transition-transform group-open:rotate-180 shrink-0" aria-hidden="true" /></summary><p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">Nada. DogMatch es gratis.</p></details>
        <details className="disclosure group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">¿Qué razas hay?<IconChevronDown className="size-5 text-ink-2 transition-transform group-open:rotate-180 shrink-0" aria-hidden="true" /></summary><p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">Empezamos con 20 razas: Golden Retriever, Labrador, Pastor Alemán, Bulldog Francés, Beagle, Border Collie, Boxer, Husky Siberiano, Bernés de la Montaña, Shih Tzu, Yorkshire, Pug, Bulldog Inglés, Caniche, Schnauzer, Cocker Spaniel, Salchicha, Chihuahua, Pastor Australiano y Corgi. Los mestizos tienen su propia categoría.</p></details>
        <details className="disclosure group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">¿Puedo registrar varios perros?<IconChevronDown className="size-5 text-ink-2 transition-transform group-open:rotate-180 shrink-0" aria-hidden="true" /></summary><p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">Sí. Eliges con cuál perro buscas en cada momento y todos comparten tu municipio.</p></details>
        <details className="disclosure group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">¿Quién ve mi número de WhatsApp?<IconChevronDown className="size-5 text-ink-2 transition-transform group-open:rotate-180 shrink-0" aria-hidden="true" /></summary><p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">Solo el dueño con el que tienes match, y solo si los dos aceptan compartirlo. Puedes retirarlo cuando quieras.</p></details>
        <details className="disclosure group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">¿DogMatch reemplaza al veterinario?<IconChevronDown className="size-5 text-ink-2 transition-transform group-open:rotate-180 shrink-0" aria-hidden="true" /></summary><p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">No. Solo conectamos dueños. Antes de un cruce, consulta a tu veterinario.</p></details>
      </div>
    </section>
  );
}
