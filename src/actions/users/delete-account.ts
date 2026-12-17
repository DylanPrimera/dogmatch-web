"use server";

import type { ApiResult } from "@/interfaces/api-error";
import { apiFetch } from "@/lib/api-client";

export async function deleteAccount(): Promise<ApiResult<null>> {
  return apiFetch<null>("/users/me", { method: "DELETE" });
}
