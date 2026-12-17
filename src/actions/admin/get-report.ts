"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ReportDetail } from "@/interfaces/moderation";
import { apiFetch } from "@/lib/api-client";

export async function getReport(reportId: string): Promise<ApiResult<ReportDetail>> {
  return apiFetch<ReportDetail>(`/admin/reports/${encodeURIComponent(reportId)}`);
}
