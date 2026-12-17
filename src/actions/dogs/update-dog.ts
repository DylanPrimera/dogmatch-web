"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Dog, UpdateDogInput } from "@/interfaces/dogs";
import { apiFetch } from "@/lib/api-client";

export async function updateDog(dogId: string, input: UpdateDogInput): Promise<ApiResult<Dog>> {
  return apiFetch<Dog>(`/dogs/${encodeURIComponent(dogId)}`, { method: "PATCH", body: JSON.stringify(input) });
}
