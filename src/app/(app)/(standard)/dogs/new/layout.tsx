import type { ReactNode } from "react";
import { OnboardingDraftProvider } from "@/store/onboarding-draft-context";

export default function NewDogLayout({ children }: { children: ReactNode }) {
  return <OnboardingDraftProvider>{children}</OnboardingDraftProvider>;
}
