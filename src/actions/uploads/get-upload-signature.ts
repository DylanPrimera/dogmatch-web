"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { UploadKind, UploadSignature } from "@/interfaces/uploads";
import { apiFetch } from "@/lib/api-client";

export async function getUploadSignature(kind: UploadKind): Promise<ApiResult<UploadSignature>> {
  return apiFetch<UploadSignature>("/uploads/signature", { method: "POST", body: JSON.stringify({ kind }) });
}
