import Image from "next/image";
import { IconCertificate, IconVaccine } from "@tabler/icons-react";
import { VerifiedIcon } from "@/components/ui/icons";

export function VerificationBand() {
  return (
    <section id="verificacion" className="scroll-mt-20 md:scroll-mt-0 bg-band text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-6">
          <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] md:text-[2.75rem]">Verificado quiere decir revisado por una persona.</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-band-text">Sube una foto o PDF del carné de vacunas o del pedigrí. Un administrador revisa que coincidan el nombre, la raza y la fecha. Si algo no cuadra, te decimos por qué.</p>
          <ul className="mt-8 grid gap-4 text-[17px]">
            <li className="flex gap-3"><IconVaccine className="size-6 mt-0.5 text-band-icon shrink-0" aria-hidden="true" /><span><strong className="font-semibold">Vacunas verificadas.</strong> <span className="text-band-text">Vale hasta la fecha que indica el carné.</span></span></li>
            <li className="flex gap-3"><IconCertificate className="size-6 mt-0.5 text-band-icon shrink-0" aria-hidden="true" /><span><strong className="font-semibold">Pedigrí verificado.</strong> <span className="text-band-text">La insignia dice exactamente qué se revisó.</span></span></li>
          </ul>
          <p className="mt-6 text-sm text-band-text-2">La verificación es opcional; los perros verificados aparecen primero.</p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <div className="overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_24px_50px_-24px_rgba(43,26,31,.6)]">
            <div className="relative">
              <Image src="/images/collie.jpg" alt="Border Collie blanco y marrón mirando a la cámara, foto de ejemplo" className="aspect-[4/3] w-full object-cover" width={1400} height={1342} sizes="(min-width: 1152px) 445px, (min-width: 768px) 42vw, 100vw" />
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold tracking-wide text-paper">Ejemplo</span>
            </div>
            <div className="p-5">
              <p className="text-lg font-bold tracking-[-0.02em]">Tango <span className="font-medium text-ink-2">· Border Collie</span></p>
              <p className="mt-1 text-[15px] text-ink-2">Macho · 4 años · Medellín</p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-soft px-3 py-1.5 text-moss"><VerifiedIcon className="size-4 shrink-0" aria-hidden="true" /> Vacunas</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-soft px-3 py-1.5 text-moss"><IconCertificate className="size-4 shrink-0" aria-hidden="true" /> Pedigrí</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
