import assert from "node:assert/strict";
import test from "node:test";
import {
  fulfillmentConfigured,
  paymentConfigured,
  paymentProcessingConfigured,
  type CheckoutEnvironment,
} from "../src/lib/payment-readiness.ts";

const base: CheckoutEnvironment = {
  FESTIICE_APPROVED_SUPABASE_PROJECT_REF: "abcdefghijklmnopqrst",
  SUPABASE_URL: "https://abcdefghijklmnopqrst.supabase.co",
  SUPABASE_SERVICE_ROLE_KEY: "service-only",
  SUPABASE_PUBLISHABLE_KEY: "publishable",
  FESTIICE_CANONICAL_ORIGIN: "https://festiice.ca",
  STRIPE_SECRET_KEY: "sk_live_example",
  STRIPE_WEBHOOK_SECRET: "whsec_example",
  FESTIICE_PAYMENT_MODE: "live",
  FESTIICE_SMTP_ENABLED: "true",
  FESTIICE_OUTBOUND_EMAIL_ENABLED: "true",
  FESTIICE_MATT_MASTER_REF: "owner-takatak",
  FESTIICE_SMTP_HOST: "mail.festiice.ca",
  FESTIICE_SMTP_PORT: "465",
  FESTIICE_SMTP_USERNAME: "smtp-user",
  FESTIICE_SMTP_PASSWORD: "synthetic-not-real",

  FESTIICE_TICKET_FROM_EMAIL: "billets@festiice.ca",
  FESTIICE_CHECKOUT_ENABLED: "true",
};

test("valid approved LIVE environment enables checkout and fulfillment", () => {
  assert.equal(paymentConfigured(base), true);
  assert.equal(fulfillmentConfigured(base), true);
});

test("paused sales still process paid-session notifications", () => {
  const env = { ...base, FESTIICE_CHECKOUT_ENABLED: "false" };
  assert.equal(paymentConfigured(env), false);
  assert.equal(fulfillmentConfigured(env), true);
});

test("unapproved and wrong Supabase project fail closed", () => {
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_APPROVED_SUPABASE_PROJECT_REF: undefined }), false);
  assert.equal(fulfillmentConfigured({ ...base, SUPABASE_URL: "https://other.supabase.co" }), false);
});

test("missing webhook or ticket email service fails closed", () => {
  assert.equal(fulfillmentConfigured({ ...base, STRIPE_WEBHOOK_SECRET: undefined }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_SMTP_ENABLED: undefined }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_OUTBOUND_EMAIL_ENABLED: undefined }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_SMTP_PASSWORD: undefined }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_MATT_MASTER_REF: undefined }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_TICKET_FROM_EMAIL: "not-email" }), false);
});

test("Stripe TEST mode and test keys are always rejected", () => {
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_PAYMENT_MODE: "test", STRIPE_SECRET_KEY: "sk_test_example" }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_PAYMENT_MODE: "live", STRIPE_SECRET_KEY: "sk_test_example" }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_PAYMENT_MODE: "test", STRIPE_SECRET_KEY: "sk_live_example" }), false);
  assert.equal(fulfillmentConfigured({ ...base, FESTIICE_PAYMENT_MODE: undefined }), false);
  assert.equal(fulfillmentConfigured(base), true);
});

test("invalid origins cannot activate checkout", () => {
  assert.equal(paymentConfigured({ ...base, FESTIICE_CANONICAL_ORIGIN: "http://festiice.ca" }), false);
  assert.equal(paymentConfigured({ ...base, FESTIICE_CANONICAL_ORIGIN: "https://festiice.ca/path" }), false);
  assert.equal(paymentConfigured({ ...base, FESTIICE_CANONICAL_ORIGIN: "https://festiice.ca?x=1" }), false);
});

test("paid events still process when email sending is unavailable", () => {
  const mailOutage = { ...base, FESTIICE_SMTP_PASSWORD: undefined, FESTIICE_CHECKOUT_ENABLED: "false" };
  assert.equal(paymentConfigured(mailOutage), false);
  assert.equal(fulfillmentConfigured(mailOutage), false);
  assert.equal(paymentProcessingConfigured(mailOutage), true);
});

test("no Stripe webhook signature or unapproved database rejects all payment events", () => {
  assert.equal(paymentProcessingConfigured({ ...base, STRIPE_WEBHOOK_SECRET: undefined }), false);
  assert.equal(paymentProcessingConfigured({ ...base, SUPABASE_URL: "https://wrong.supabase.co" }), false);
});

test("payment settlement authorization is independent of email availability", () => {
  const env = {
    ...base, FESTIICE_SMTP_PASSWORD: undefined, FESTIICE_CHECKOUT_ENABLED: "false",
  };
  assert.equal(paymentProcessingConfigured(env), true);
  assert.equal(fulfillmentConfigured(env), false);
  assert.equal(paymentConfigured(env), false);
});

test("Resend credentials never enable outbound email", () => {
  assert.equal(fulfillmentConfigured({
    ...base, FESTIICE_SMTP_ENABLED: undefined,
    RESEND_API_KEY: "re_legacy",
  }), false);
});
