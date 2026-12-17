import { redirect } from "next/navigation";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { onboardingPaths } from "@/config/onboarding";
import { requireMe } from "@/lib/require-me";

export default async function OnboardingPage() {
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  redirect(onboardingPaths[me.onboardingStep]);
}
