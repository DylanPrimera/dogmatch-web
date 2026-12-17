"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function unblockOwner(userId: string): Promise<ApiResult<null>> {
  return apiFetch<null>(`/blocks/${encodeURIComponent(userId)}`, { method: "DELETE" });
}
