"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ReportInput } from "@/interfaces/moderation";
import { apiFetch } from "@/lib/api-client";

export async function reportOwner(input: ReportInput): Promise<ApiResult<{ id: string }>> {
  return apiFetch<{ id: string }>("/reports", { method: "POST", body: JSON.stringify(input) });
}
