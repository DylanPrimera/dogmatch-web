"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function reopenAccount(userId: string): Promise<ApiResult<null>> {
  return apiFetch<null>(`/admin/users/${encodeURIComponent(userId)}/reopen`, { method: "POST" });
}
