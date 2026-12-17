import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { Stepper } from "@/components/ui/stepper/stepper";
import { onboardingPaths } from "@/config/onboarding";
import { requireMe } from "@/lib/require-me";
import { ProfileForm } from "./ui/profile-form";

export const metadata: Metadata = { title: "Registro · Tus datos" };

export default async function ProfilePage() {
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  if (me.onboardingStep === "LEGAL" || me.onboardingStep === "DONE") redirect(onboardingPaths[me.onboardingStep]);
  return (
    <div className="mx-auto max-w-2xl">
      <Stepper current={2} />
      <div className="card step-enter p-6 sm:p-8">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">¿Dónde vives?</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
          Tu ciudad es la de todos tus perros. Sirve para mostrarte perros cercanos.
        </p>
        <ProfileForm me={me} />
      </div>
    </div>
  );
}
