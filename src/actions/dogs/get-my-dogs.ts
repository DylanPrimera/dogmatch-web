"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Dog } from "@/interfaces/dogs";
import { apiFetch } from "@/lib/api-client";

export async function getMyDogs(): Promise<ApiResult<Dog[]>> {
  return apiFetch<Dog[]>("/dogs/mine");
}
