export interface ApiError {
  statusCode: number;
  code: string;
  message: string;
  details: unknown[];
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };
