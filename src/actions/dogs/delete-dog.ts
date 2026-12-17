"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function deleteDog(dogId: string, nextActiveDogId?: string): Promise<ApiResult<null>> {
  return apiFetch<null>(`/dogs/${encodeURIComponent(dogId)}`, {
    method: "DELETE",
    body: JSON.stringify(nextActiveDogId ? { nextActiveDogId } : {}),
  });
}
