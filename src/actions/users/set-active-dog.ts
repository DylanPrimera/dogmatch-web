"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Me } from "@/interfaces/user";
import { apiFetch } from "@/lib/api-client";

export async function setActiveDog(dogId: string): Promise<ApiResult<Me>> {
  return apiFetch<Me>("/users/me", { method: "PATCH", body: JSON.stringify({ activeDogId: dogId }) });
}
