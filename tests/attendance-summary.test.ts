import assert from "node:assert/strict";
import test from "node:test";
import { normalizeSlotAttendance } from "../src/lib/attendance-summary.ts";

const one="00000000-0000-0000-0000-000000000003";
const two="00000000-0000-0000-0000-000000000004";
test("attendance totals are bounded and missing slots are correctly zero", () => {
 const rows=normalizeSlotAttendance([{slot_id:one,issued:8,admitted:3,awaiting:5}],[one,two]);
 assert.deepEqual(rows,[
   {slotId:one,issued:8,admitted:3,awaiting:5},
   {slotId:two,issued:0,admitted:0,awaiting:0},
 ]);
});
test("attendance count fields may be SQL bigint strings", () => {
 assert.deepEqual(normalizeSlotAttendance([{slot_id:one,issued:"2",admitted:"1",awaiting:"1"}],[one]),[
   {slotId:one,issued:2,admitted:1,awaiting:1}
 ]);
});
test("fail closed on inconsistent totals, unknown slots and invalid numbers", () => {
 for (const row of [
   {slot_id:one,issued:4,admitted:3,awaiting:3},
   {slot_id:one,issued:-1,admitted:0,awaiting:0},
   {slot_id:one,issued:"9999999999999999999999",admitted:0,awaiting:0},
   {slot_id:two,issued:1,admitted:0,awaiting:1},
 ]) assert.throws(()=>normalizeSlotAttendance([row],[one]));
 assert.throws(()=>normalizeSlotAttendance([{slot_id:one,issued:1,admitted:0,awaiting:1},
                                          {slot_id:one,issued:1,admitted:0,awaiting:1}],[one]));
 assert.throws(()=>normalizeSlotAttendance(null,[one]));
});
