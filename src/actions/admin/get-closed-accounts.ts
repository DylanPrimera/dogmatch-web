"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { ClosedAccount } from "@/interfaces/moderation";
import { apiFetch } from "@/lib/api-client";

export async function getClosedAccounts(): Promise<ApiResult<ClosedAccount[]>> {
  return apiFetch<ClosedAccount[]>("/admin/users?status=closed");
}
