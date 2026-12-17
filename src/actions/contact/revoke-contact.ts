"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ContactStatus } from "@/interfaces/chat";
import { apiFetch } from "@/lib/api-client";

export async function revokeContact(matchId: string): Promise<ApiResult<ContactStatus>> {
  return apiFetch<ContactStatus>(`/matches/${encodeURIComponent(matchId)}/contact-consent`, { method: "DELETE" });
}
