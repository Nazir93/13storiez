/**
 * API URL helpers.
 * Browser: relative `/api/...` via Next.js rewrites.
 * Server (SSR/RSC): absolute URL from env.
 */

export function getApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    return "";
  }

  return (
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"
  );
}

/** Build a full API path, e.g. apiUrl('/api/products/1') */
export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = getApiBaseUrl();
  return `${base}${normalized}`;
}
