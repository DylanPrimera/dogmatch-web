"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { SearchResult } from "@/interfaces/discovery";
import { apiFetch } from "@/lib/api-client";

export async function searchDogs(query: string): Promise<ApiResult<SearchResult>> {
  return apiFetch<SearchResult>(`/search${query ? `?${query}` : ""}`);
}
