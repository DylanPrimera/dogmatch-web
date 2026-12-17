"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { PublicDog } from "@/interfaces/discovery";
import { apiFetch } from "@/lib/api-client";

export async function getDiscovery(dogId: string): Promise<ApiResult<PublicDog[]>> {
  return apiFetch<PublicDog[]>(`/discovery?dogId=${encodeURIComponent(dogId)}`);
}
