"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ReportQueueItem, ReportStatus } from "@/interfaces/moderation";
import { apiFetch } from "@/lib/api-client";

export async function getReports(status: ReportStatus): Promise<ApiResult<ReportQueueItem[]>> {
  return apiFetch<ReportQueueItem[]>(`/admin/reports?status=${status}`);
}
