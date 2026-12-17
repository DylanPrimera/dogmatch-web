"use client";

import { useQuery } from "@tanstack/react-query";
import { getMatches } from "@/actions/matches/get-matches";
import type { MatchSummary } from "@/interfaces/matches";
import { queryKeys } from "@/lib/query-keys";

export function useMatches(initialMatches: MatchSummary[]): MatchSummary[] {
  const { data = initialMatches } = useQuery({
    queryKey: queryKeys.matches,
    queryFn: async () => {
      const result = await getMatches();
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialData: initialMatches,
  });
  return data;
}
