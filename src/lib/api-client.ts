import "server-only";
import { auth } from "@clerk/nextjs/server";
import type { ApiError, ApiResult } from "@/interfaces/api-error";

const fallbackError: ApiError = {
  statusCode: 500,
  code: "INTERNAL_ERROR",
  message: "Unexpected API response",
  details: [],
};

function toApiError(status: number, body: unknown): ApiError {
  if (typeof body === "object" && body !== null && "code" in body && typeof body.code === "string") {
    const value = body as Partial<ApiError>;
    return {
      statusCode: typeof value.statusCode === "number" ? value.statusCode : status,
      code: body.code,
      message: typeof value.message === "string" ? value.message : "",
      details: Array.isArray(value.details) ? value.details : [],
    };
  }
  return { ...fallbackError, statusCode: status };
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<ApiResult<T>> {
  const baseUrl = process.env.API_URL;
  if (!baseUrl) throw new Error("Missing required environment variables: API_URL");
  const { getToken } = await auth();
  const token = await getToken();
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body !== undefined) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/v1${path}`, { ...init, headers, cache: "no-store" });
  } catch {
    return { ok: false, error: { ...fallbackError, statusCode: 503, code: "API_UNAVAILABLE" } };
  }
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) return { ok: false, error: toApiError(response.status, body) };
  return { ok: true, data: body as T };
}
