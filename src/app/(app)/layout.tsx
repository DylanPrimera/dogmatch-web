import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { MatchNotices } from "@/components/matches/match-notices/match-notices";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { BottomNav } from "@/components/ui/bottom-nav/bottom-nav";
import { Sidebar } from "@/components/ui/sidebar/sidebar";
import { onboardingPaths } from "@/config/onboarding";
import { requireMe } from "@/lib/require-me";
import { ChatSocketProvider } from "@/store/chat-socket-context";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const { me, error } = await requireMe();
  if (me && me.onboardingStep !== "DONE") redirect(onboardingPaths[me.onboardingStep]);
  return (
    <ChatSocketProvider enabled={Boolean(me)}>
      <Sidebar />
      <BottomNav />
      <main id="content" className="lg:pl-64">
        {error ? (
          <div className="mx-auto max-w-6xl px-5 pb-28 pt-5 lg:px-10 lg:pb-12 lg:pt-10">
            <ApiErrorPanel error={error} />
          </div>
        ) : (
          children
        )}
      </main>
      {me ? <MatchNotices /> : null}
    </ChatSocketProvider>
  );
}
