import type { OnboardingStep } from "@/interfaces/user";

export const onboardingPaths: Record<OnboardingStep, string> = {
  LEGAL: "/onboarding/legal",
  PROFILE: "/onboarding/profile",
  DOG: "/onboarding/dog",
  DONE: "/discover",
};

export const onboardingSteps = ["Legal", "Tú", "Tu perro", "Fotos", "Verificación"] as const;
