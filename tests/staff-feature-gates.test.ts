import assert from "node:assert/strict";
import test from "node:test";
import { staffFeatureEnabled, type StaffFeature } from "../src/lib/staff-feature-gates.ts";

const FEATURES: StaffFeature[] = [
  "operations-read", "operations-write",
  "finance-read", "finance-write", "gate-scan",
];
const allowed: Record<string,string> = {
  FESTIICE_STAFF_ACCESS_ENABLED: "true",
  FESTIICE_OPERATIONS_WRITES_ENABLED: "true",
  FESTIICE_FINANCE_REVIEW_READS_ENABLED: "true",
  FESTIICE_FINANCE_REVIEW_WRITES_ENABLED: "true",
  FESTIICE_GATE_SCANNING_ENABLED: "true",
};

test("all staff APIs remain disabled with missing master release interlock", () => {
  for (const feature of FEATURES) {
    assert.equal(staffFeatureEnabled(feature, {}), false, feature);
    assert.equal(staffFeatureEnabled(feature, {
      ...allowed, FESTIICE_STAFF_ACCESS_ENABLED: "false",
    }), false, feature);
    assert.equal(staffFeatureEnabled(feature, {
      ...allowed, FESTIICE_STAFF_ACCESS_ENABLED: "TRUE",
    }), false, feature);
  }
});
test("individual destructive and sensitive capabilities stay off by default", () => {
  const scoped = { FESTIICE_STAFF_ACCESS_ENABLED: "true" };
  assert.equal(staffFeatureEnabled("operations-read", scoped), true);
  assert.equal(staffFeatureEnabled("operations-write", scoped), false);
  assert.equal(staffFeatureEnabled("finance-read", scoped), false);
  assert.equal(staffFeatureEnabled("finance-write", scoped), false);
  assert.equal(staffFeatureEnabled("gate-scan", scoped), false);
});
test("each privileged action requires exactly its explicit release flag", () => {
  for (const [feature, flag] of [
    ["operations-write", "FESTIICE_OPERATIONS_WRITES_ENABLED"],
    ["finance-read", "FESTIICE_FINANCE_REVIEW_READS_ENABLED"],
    ["finance-write", "FESTIICE_FINANCE_REVIEW_WRITES_ENABLED"],
    ["gate-scan", "FESTIICE_GATE_SCANNING_ENABLED"],
  ] as const) {
    assert.equal(staffFeatureEnabled(feature, {
      FESTIICE_STAFF_ACCESS_ENABLED:"true", [flag]:"true",
    }), true);
    assert.equal(staffFeatureEnabled(feature, {
      FESTIICE_STAFF_ACCESS_ENABLED:"true", [flag]:"false",
    }), false);
  }
});
test("release interlocks are configuration only; handlers must also validate JWT and role", () => {
  for (const feature of FEATURES)
    assert.equal(staffFeatureEnabled(feature, allowed), true);
});
