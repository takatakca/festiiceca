import assert from "node:assert/strict";
import test from "node:test";
import { withSecurityHeaders } from "../src/lib/security-headers.ts";

test("adds baseline and framing headers to a normal HTML response", () => {
  const response = withSecurityHeaders(new Response("<p>ok</p>", {
    headers: { "content-type": "text/html; charset=utf-8" },
  }));
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(response.headers.get("permissions-policy"), "camera=(self), microphone=(), geolocation=()");
  assert.equal(response.headers.get("content-security-policy"), "frame-ancestors 'self'");
  assert.equal(response.headers.get("x-frame-options"), "SAMEORIGIN");
  assert.equal(response.headers.get("content-type"), "text/html; charset=utf-8");
});

test("development keeps framing open for the Lovable editor preview", () => {
  const response = withSecurityHeaders(new Response("ok"), { allowFraming: true });
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.has("content-security-policy"), false);
  assert.equal(response.headers.has("x-frame-options"), false);
});

test("never overrides a header a route already chose", () => {
  const response = withSecurityHeaders(new Response("ok", {
    headers: { "Referrer-Policy": "no-referrer", "Content-Security-Policy": "default-src 'none'" },
  }));
  assert.equal(response.headers.get("referrer-policy"), "no-referrer");
  assert.equal(response.headers.get("content-security-policy"), "default-src 'none'");
});

test("immutable redirect responses are copied, keeping status and location", () => {
  const redirect = Response.redirect("https://example.test/billets", 302);
  const response = withSecurityHeaders(redirect);
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), "https://example.test/billets");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
});
