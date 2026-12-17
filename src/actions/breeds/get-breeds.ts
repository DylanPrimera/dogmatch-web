"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Breed } from "@/interfaces/dogs";
import { apiFetch } from "@/lib/api-client";

export async function getBreeds(): Promise<ApiResult<Breed[]>> {
  return apiFetch<Breed[]>("/breeds");
}
