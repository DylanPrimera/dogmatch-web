type ParamValue = string | number | boolean | null | undefined;

export function createPageUrl(pathname: string, current: URLSearchParams, updates: Record<string, ParamValue>): string {
  const params = new URLSearchParams(current);
  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === undefined || value === "" || value === false) params.delete(key);
    else params.set(key, String(value));
  }
  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
