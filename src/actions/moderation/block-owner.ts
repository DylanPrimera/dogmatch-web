"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function blockOwner(userId: string): Promise<ApiResult<null>> {
  return apiFetch<null>("/blocks", { method: "POST", body: JSON.stringify({ userId }) });
}
