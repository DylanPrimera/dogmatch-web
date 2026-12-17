"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ReviewInput, VerificationQueueItem } from "@/interfaces/verification";
import { apiFetch } from "@/lib/api-client";

export async function reviewDocument(documentId: string, input: ReviewInput): Promise<ApiResult<VerificationQueueItem>> {
  return apiFetch<VerificationQueueItem>(`/admin/verification/${encodeURIComponent(documentId)}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}
