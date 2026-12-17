"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { VerificationKind } from "@/interfaces/discovery";
import type { DocumentSummary } from "@/interfaces/verification";
import { apiFetch } from "@/lib/api-client";

export async function submitDocument(dogId: string, type: VerificationKind, uploadId: string): Promise<ApiResult<DocumentSummary[]>> {
  return apiFetch<DocumentSummary[]>(`/dogs/${encodeURIComponent(dogId)}/documents`, {
    method: "POST",
    body: JSON.stringify({ type, uploadId }),
  });
}
