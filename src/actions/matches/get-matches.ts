"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { MatchSummary } from "@/interfaces/matches";
import { apiFetch } from "@/lib/api-client";

export async function getMatches(): Promise<ApiResult<MatchSummary[]>> {
  return apiFetch<MatchSummary[]>("/matches");
}
