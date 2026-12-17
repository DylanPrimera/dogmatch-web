import type { Metadata } from "next";
import { getMatches } from "@/actions/matches/get-matches";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { MatchesView } from "./ui/matches-view";

export const metadata: Metadata = { title: "Matches" };

export default async function MatchesPage() {
  const matches = await getMatches();
  return (
    <div className="mx-auto max-w-3xl px-5 pb-28 pt-5 lg:flex lg:h-full lg:max-w-none lg:flex-col lg:px-8 lg:pb-6 lg:pt-6">
      {matches.ok ? <MatchesView initialMatches={matches.data} /> : <ApiErrorPanel error={matches.error} />}
    </div>
  );
}
