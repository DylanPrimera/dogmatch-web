import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { Stepper } from "@/components/ui/stepper/stepper";
import { onboardingPaths } from "@/config/onboarding";
import { requireMe } from "@/lib/require-me";
import { LegalForm } from "./ui/legal-form";

export const metadata: Metadata = { title: "Registro · Declaraciones" };

export default async function LegalPage() {
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  if (me.onboardingStep === "DONE") redirect(onboardingPaths.DONE);
  return (
    <div className="mx-auto max-w-2xl">
      <Stepper current={1} />
      <div className="card step-enter p-6 sm:p-8">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Antes de empezar</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
          Necesitamos tres confirmaciones para crear tu perfil. Es obligatorio aceptarlas todas.
        </p>
        <LegalForm />
      </div>
    </div>
  );
}
