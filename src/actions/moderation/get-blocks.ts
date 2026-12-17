"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { BlockedOwner } from "@/interfaces/moderation";
import { apiFetch } from "@/lib/api-client";

export async function getBlocks(): Promise<ApiResult<BlockedOwner[]>> {
  return apiFetch<BlockedOwner[]>("/blocks");
}
