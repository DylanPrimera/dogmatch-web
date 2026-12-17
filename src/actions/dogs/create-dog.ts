"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { CreateDogInput, Dog } from "@/interfaces/dogs";
import { apiFetch } from "@/lib/api-client";

export async function createDog(input: CreateDogInput): Promise<ApiResult<Dog>> {
  return apiFetch<Dog>("/dogs", { method: "POST", body: JSON.stringify(input) });
}
