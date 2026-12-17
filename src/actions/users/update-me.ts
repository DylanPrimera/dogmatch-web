"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { Me, UpdateMeInput } from "@/interfaces/user";
import { apiFetch } from "@/lib/api-client";

export async function updateMe(input: UpdateMeInput): Promise<ApiResult<Me>> {
  return apiFetch<Me>("/users/me", { method: "PATCH", body: JSON.stringify(input) });
}
