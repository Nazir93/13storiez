/**
 * Cookie helpers for JWT auth.
 * COOKIE_SECURE=false explicitly disables Secure even when NODE_ENV=production
 * (needed for local Docker over HTTP).
 */
export const AUTH_COOKIE_NAME = "auth_token";

export function getAuthCookieOptions() {
  const secureEnv = process.env.COOKIE_SECURE;
  const secure =
    secureEnv === "true"
      ? true
      : secureEnv === "false"
        ? false
        : process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export function setAuthCookie(res, token) {
  res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
}

export function clearAuthCookie(res) {
  res.clearCookie(AUTH_COOKIE_NAME, {
    ...getAuthCookieOptions(),
    maxAge: 0,
  });
}

export function extractToken(req) {
  const header = req.header("Authorization") || "";
  if (header.startsWith("Bearer ")) {
    const bearer = header.slice(7).trim();
    if (bearer) return bearer;
  }
  const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
  if (cookieToken) return cookieToken;
  return null;
}
