import type { ReactNode } from "react";
import { LEGAL_DOCUMENTS_VERSION } from "@/config/legal";
import { longDate } from "@/utils/moderation-dates";

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalDocumentProps {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
}

export function LegalDocument({ title, intro, sections }: LegalDocumentProps) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-6 md:px-10 md:pt-10">
      <h1 className="text-[2.25rem] font-bold leading-[1.1] tracking-[-0.03em] text-headline md:text-[3rem]">{title}</h1>
      <p className="mt-3 text-sm text-ink-2">Versión del {longDate(LEGAL_DOCUMENTS_VERSION)}</p>
      <p role="note" className="notice mt-6">
        Plantilla en revisión. Los datos marcados se completan antes del lanzamiento.
      </p>
      <div className="mt-8 text-[17px] leading-relaxed text-ink-2">{intro}</div>
      <nav aria-label="Contenido" className="mt-8 rounded-2xl border border-line p-5">
        <ol className="grid list-decimal gap-1.5 pl-5 text-[15px]">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="text-ink underline decoration-ink/30 hover:decoration-ink">
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {sections.map((section, index) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-10 scroll-mt-6">
          <h2 id={`${section.id}-title`} className="text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
            {index + 1}. {section.title}
          </h2>
          <div className="mt-3 grid gap-3 text-[17px] leading-relaxed text-ink-2">{section.content}</div>
        </section>
      ))}
    </article>
  );
}
