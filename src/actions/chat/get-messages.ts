"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { MessagePage } from "@/interfaces/chat";
import { apiFetch } from "@/lib/api-client";

export async function getMessages(matchId: string, cursor?: string): Promise<ApiResult<MessagePage>> {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";
  return apiFetch<MessagePage>(`/matches/${encodeURIComponent(matchId)}/messages${query}`);
}
