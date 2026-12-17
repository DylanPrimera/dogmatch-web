"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { DocumentSummary } from "@/interfaces/verification";
import { apiFetch } from "@/lib/api-client";

export async function getDocuments(dogId: string): Promise<ApiResult<DocumentSummary[]>> {
  return apiFetch<DocumentSummary[]>(`/dogs/${encodeURIComponent(dogId)}/documents`);
}
