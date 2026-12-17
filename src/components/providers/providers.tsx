"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { esMX } from "@clerk/localizations";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { clerkAppearance } from "@/config/clerk-appearance";
import { SessionUiProvider } from "@/store/session-ui-context";

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } }),
  );
  return (
    <ClerkProvider
      appearance={clerkAppearance}
      localization={esMX}
      signInFallbackRedirectUrl="/discover"
      signUpFallbackRedirectUrl="/onboarding/legal"
    >
      <QueryClientProvider client={queryClient}>
        <SessionUiProvider>{children}</SessionUiProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}
