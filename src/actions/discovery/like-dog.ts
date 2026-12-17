"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { LikeResult, LikeSource } from "@/interfaces/discovery";
import { apiFetch } from "@/lib/api-client";

export async function likeDog(dogId: string, targetDogId: string, source: LikeSource): Promise<ApiResult<LikeResult>> {
  return apiFetch<LikeResult>(`/dogs/${encodeURIComponent(dogId)}/likes/${encodeURIComponent(targetDogId)}`, {
    method: "POST",
    body: JSON.stringify({ source }),
  });
}
