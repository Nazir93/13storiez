/**
 * API URL helpers + authenticated fetch.
 * Browser: relative `/api/...` via Next.js rewrites (cookies included).
 * Server (SSR/RSC): absolute URL from env.
 */

export function getApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "";
  }

  const url =
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "";

  if (!url) {
    if (process.env.NODE_ENV === "production") {
      console.warn(
        "[api] API_INTERNAL_URL is not set; SSR API calls will fail"
      );
    }
    return "http://localhost:5000";
  }

  return url;
}

export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalized}`;
}

export type ApiErrorBody = {
  error?: string;
  code?: string;
  details?: unknown;
  requestId?: string;
};

export class ApiError extends Error {
  status: number;
  code?: string;
  details?: unknown;
  requestId?: string;

  constructor(
    message: string,
    opts: { status: number; code?: string; details?: unknown; requestId?: string }
  ) {
    super(message);
    this.name = "ApiError";
    this.status = opts.status;
    this.code = opts.code;
    this.details = opts.details;
    this.requestId = opts.requestId;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const headers = new Headers(init.headers || {});
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(apiUrl(path), {
    ...init,
    headers,
    credentials: "include",
  });

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json() : null;

  if (!response.ok) {
    const body = (payload || {}) as ApiErrorBody;
    throw new ApiError(body.error || `HTTP ${response.status}`, {
      status: response.status,
      code: body.code,
      details: body.details,
      requestId: body.requestId,
    });
  }

  return payload as T;
}

/** Normalize list endpoints that may return `{ items }` or a bare array. */
export function unwrapList<T>(data: T[] | { items: T[] }): T[] {
  if (Array.isArray(data)) return data;
  return data?.items ?? [];
}
