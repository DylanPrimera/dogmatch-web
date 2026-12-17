"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function passDog(dogId: string, targetDogId: string): Promise<ApiResult<null>> {
  return apiFetch<null>(`/dogs/${encodeURIComponent(dogId)}/passes/${encodeURIComponent(targetDogId)}`, { method: "POST" });
}
