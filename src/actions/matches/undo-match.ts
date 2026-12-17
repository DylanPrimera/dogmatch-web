"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function undoMatch(matchId: string): Promise<ApiResult<null>> {
  return apiFetch<null>(`/matches/${encodeURIComponent(matchId)}`, { method: "DELETE" });
}
