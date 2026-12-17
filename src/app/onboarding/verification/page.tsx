import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { Stepper } from "@/components/ui/stepper/stepper";
import { onboardingDogFlow } from "@/config/dog-flows";
import { onboardingPaths } from "@/config/onboarding";
import { requireMe } from "@/lib/require-me";
import { VerificationStep } from "./ui/verification-step";

export const metadata: Metadata = { title: "Registro · Verificación" };

export default async function VerificationStepPage() {
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  if (me.onboardingStep !== "DOG") redirect(onboardingPaths[me.onboardingStep]);
  return (
    <div className="mx-auto max-w-2xl">
      <Stepper current={5} />
      <div className="card step-enter p-6 sm:p-8">
        <VerificationStep flow={onboardingDogFlow} />
      </div>
    </div>
  );
}
