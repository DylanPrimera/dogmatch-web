import type { ReactNode } from "react";
import { SessionBadge } from "@/components/onboarding/session-badge/session-badge";
import { AuthShell } from "@/components/ui/auth-shell/auth-shell";
import { OnboardingDraftProvider } from "@/store/onboarding-draft-context";

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return (
    <AuthShell headRight={<SessionBadge />}>
      <OnboardingDraftProvider>{children}</OnboardingDraftProvider>
    </AuthShell>
  );
}
