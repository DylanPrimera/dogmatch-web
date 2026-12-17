"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { VerificationQueueItem } from "@/interfaces/verification";
import { apiFetch } from "@/lib/api-client";

export async function getVerificationQueue(): Promise<ApiResult<VerificationQueueItem[]>> {
  return apiFetch<VerificationQueueItem[]>("/admin/verification?status=PENDING");
}
