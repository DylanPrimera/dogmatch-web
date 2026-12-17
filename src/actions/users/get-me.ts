"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Me } from "@/interfaces/user";
import { apiFetch } from "@/lib/api-client";

export async function getMe(): Promise<ApiResult<Me>> {
  return apiFetch<Me>("/users/me");
}
