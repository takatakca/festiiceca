/**
 * Baseline HTTP security headers added to every response produced by the
 * SSR/API server entry.
 *
 * Route-defined headers always win. In particular, an existing CSP is left
 * untouched rather than being concatenated incorrectly. X-Frame-Options is
 * still added independently when framing is not explicitly allowed.
 */
export const BASE_SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(self), microphone=(), geolocation=()",
};

export const FRAMING_SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "Content-Security-Policy": "frame-ancestors 'self'",
  "X-Frame-Options": "SAMEORIGIN",
};

export type SecurityHeaderOptions = { allowFraming?: boolean };

export function securityHeadersFor(options: SecurityHeaderOptions = {}): Record<string, string> {
  return options.allowFraming
    ? { ...BASE_SECURITY_HEADERS }
    : { ...BASE_SECURITY_HEADERS, ...FRAMING_SECURITY_HEADERS };
}

export function withSecurityHeaders(
  response: Response,
  options: SecurityHeaderOptions = {},
): Response {
  const wanted = securityHeadersFor(options);
  const missing = Object.entries(wanted).filter(([name]) => !response.headers.has(name));
  if (missing.length === 0) return response;

  try {
    for (const [name, value] of missing) response.headers.set(name, value);
    return response;
  } catch {
    // Redirect/proxied responses can expose immutable Headers. Preserve the
    // original status/body/location and attach only missing headers on a copy.
    const headers = new Headers(response.headers);
    for (const [name, value] of missing) headers.set(name, value);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}
