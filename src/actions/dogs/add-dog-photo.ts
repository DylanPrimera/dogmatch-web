"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Dog } from "@/interfaces/dogs";
import { apiFetch } from "@/lib/api-client";

export async function addDogPhoto(dogId: string, photoUploadId: string): Promise<ApiResult<Dog>> {
  return apiFetch<Dog>(`/dogs/${encodeURIComponent(dogId)}/photos`, {
    method: "POST",
    body: JSON.stringify({ photoUploadId }),
  });
}
