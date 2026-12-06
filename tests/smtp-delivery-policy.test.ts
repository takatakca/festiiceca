import assert from "node:assert/strict";
import test from "node:test";
import { smtpTransportConfigured, approvedOrderMatches } from "../src/lib/smtp-delivery-policy.ts";
const env = {
  FESTIICE_SMTP_ENABLED: "true",
  FESTIICE_OUTBOUND_EMAIL_ENABLED: "true",
  FESTIICE_MATT_MASTER_REF: "matt-master-ref",
  FESTIICE_SMTP_HOST: "mail.festiice.ca",
  FESTIICE_SMTP_PORT: "465",
  FESTIICE_SMTP_USERNAME: "synthetic-user",
  FESTIICE_SMTP_PASSWORD: "synthetic-pass",
  FESTIICE_TICKET_FROM_EMAIL: "billets@festiice.ca",
};
test("SMTP is disabled unless every explicit safety setting is present", () => {
  assert.equal(smtpTransportConfigured(env), true);
  for (const key of Object.keys(env)) {
    const missing = { ...env, [key]: undefined };
    assert.equal(smtpTransportConfigured(missing), false, key);
  }
  assert.equal(smtpTransportConfigured({ ...env, FESTIICE_SMTP_PORT: "25" }), false);
  assert.equal(smtpTransportConfigured({ ...env, FESTIICE_SMTP_HOST: "bad/path" }), false);
  assert.equal(smtpTransportConfigured({ ...env, FESTIICE_SMTP_ENABLED: "TRUE" }), false);
});
test("only exact Matt-approved order and recipient are eligible", () => {
  const orderId = "11111111-1111-4111-8111-111111111111";
  const recipient = "visitor@example.ca";
  const approved = {
    order_id: orderId, approved_recipient: recipient, approved_by: "matt-master-ref",
    approved_at: new Date(Date.now() - 1000).toISOString(),
    valid_until: new Date(Date.now() + 300000).toISOString(),
    claimed_at: null, sent_at: null,
  };
  assert.equal(approvedOrderMatches(approved,orderId,recipient,"matt-master-ref"),true);
  assert.equal(approvedOrderMatches(approved,orderId,"different@example.ca","matt-master-ref"),false);
  assert.equal(approvedOrderMatches(approved,"11111111-1111-4111-8111-222222222222",recipient,"matt-master-ref"),false);
  assert.equal(approvedOrderMatches(approved,orderId,recipient,"other-master-ref"),false);
  assert.equal(approvedOrderMatches({...approved,claimed_at:new Date().toISOString()},orderId,recipient,"matt-master-ref"),false);
  assert.equal(approvedOrderMatches({...approved,sent_at:new Date().toISOString()},orderId,recipient,"matt-master-ref"),false);
  assert.equal(approvedOrderMatches({...approved,valid_until:new Date(Date.now()-1).toISOString()},orderId,recipient,"matt-master-ref"),false);
  assert.equal(approvedOrderMatches(null,orderId,recipient,"matt-master-ref"),false);
});
