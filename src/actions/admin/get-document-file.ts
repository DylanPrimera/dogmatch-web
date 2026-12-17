"use server";

import type { ApiResult } from "@/interfaces/api-error";
import type { DocumentFile } from "@/interfaces/verification";
import { apiFetch } from "@/lib/api-client";

export async function getDocumentFile(documentId: string): Promise<ApiResult<DocumentFile>> {
  return apiFetch<DocumentFile>(`/admin/verification/${encodeURIComponent(documentId)}/file`);
}
