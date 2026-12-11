/**
 * Baseline HTTP security headers added to every response produced by the
 * SSR/API server entry (Vercel function and Node/Coolify server alike).
 *
 * - Never overrides a header a route already set.
 * - Camera stays allowed for this origin: the staff gate scanner (/personnel)
 *   reads QR codes through getUserMedia.
 * - Framing protection is skipped in development so the Lovable editor
 *   preview (a cross-origin iframe running the dev server) keeps working.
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
    // Some responses (e.g. Response.redirect or proxied fetch results) have
    // immutable headers: copy them into a new response instead.
    const headers = new Headers(response.headers);
    for (const [name, value] of missing) headers.set(name, value);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}
