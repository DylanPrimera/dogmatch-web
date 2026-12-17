import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getBreeds } from "@/actions/breeds/get-breeds";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { Stepper } from "@/components/ui/stepper/stepper";
import { onboardingDogFlow } from "@/config/dog-flows";
import { onboardingPaths } from "@/config/onboarding";
import { requireMe } from "@/lib/require-me";
import { DogStep } from "./ui/dog-step";

export const metadata: Metadata = { title: "Registro · Tu perro" };

export default async function DogStepPage() {
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  if (me.onboardingStep !== "DOG") redirect(onboardingPaths[me.onboardingStep]);
  const breeds = await getBreeds();
  if (!breeds.ok) return <ApiErrorPanel error={breeds.error} />;
  return (
    <div className="mx-auto max-w-2xl">
      <Stepper current={3} />
      <div className="card step-enter p-6 sm:p-8">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Cuéntanos de tu perro</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">Podrás agregar más perros después, desde tu perfil.</p>
        <DogStep breeds={breeds.data} flow={onboardingDogFlow} />
      </div>
    </div>
  );
}
