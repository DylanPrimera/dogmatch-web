"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { LikeQuota } from "@/interfaces/discovery";
import { apiFetch } from "@/lib/api-client";

export async function getLikeQuota(): Promise<ApiResult<LikeQuota>> {
  return apiFetch<LikeQuota>("/likes/quota");
}
