"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Dog } from "@/interfaces/dogs";
import { apiFetch } from "@/lib/api-client";

export async function removeDogPhoto(dogId: string, photoId: string): Promise<ApiResult<Dog>> {
  return apiFetch<Dog>(`/dogs/${encodeURIComponent(dogId)}/photos/${encodeURIComponent(photoId)}`, { method: "DELETE" });
}
