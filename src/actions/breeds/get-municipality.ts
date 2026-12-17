"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Municipality } from "@/interfaces/user";
import { apiFetch } from "@/lib/api-client";

export async function getMunicipality(code: string): Promise<ApiResult<Municipality>> {
  return apiFetch<Municipality>(`/municipalities/${encodeURIComponent(code)}`);
}
