"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ReportDetail, ResolveReportInput } from "@/interfaces/moderation";
import { apiFetch } from "@/lib/api-client";

export async function resolveReport(reportId: string, input: ResolveReportInput): Promise<ApiResult<ReportDetail>> {
  return apiFetch<ReportDetail>(`/admin/reports/${encodeURIComponent(reportId)}`, { method: "PATCH", body: JSON.stringify(input) });
}
