/** Normalize media paths for next/image and <img>. */
export function normalizeMediaUrl(
  path: string | null | undefined,
  fallback = "/images/placeholder.jpg"
): string {
  if (!path || typeof path !== "string") return fallback;
  const trimmed = path.trim();
  if (!trimmed) return fallback;
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith("data:")) {
    return trimmed;
  }
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}
