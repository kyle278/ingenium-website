import test from "node:test";
import assert from "node:assert/strict";
import {blank,example,summarise} from "../lib/first-shift.ts";

test("the fictional case and the decision brief agree", () => {
  assert.deepEqual(summarise(example), {
    compared:5, differences:2, outcomes:5, accepted:2, minutes:120,
    timed:5, invalid:false, priorities:[{key:"access",count:2}],
  });
});
test("blank and unknown fields do not lower acceptance or invent time", () => {
  const rows=blank();
  rows[0]={sales:"ready",operations:"unknown",minutes:"0",returned:"unknown"};
  rows[1]={sales:"owner",operations:"owner",minutes:"",returned:"yes"};
  const result=summarise(rows);
  assert.equal(result.compared,1);
  assert.equal(result.differences,0);
  assert.equal(result.timed,1);
  assert.equal(result.outcomes,1);
  assert.equal(result.accepted,0);
  assert.equal(summarise(blank()).timed,0);
});
test("ties retain both issues and malformed times are excluded", () => {
  const rows=blank();
  rows[0].operations="time";
  rows[1].operations="scope";
  ["-1","1.5","2e3","90","1"].forEach((value,i)=>rows[i].minutes=value);
  const result=summarise(rows);
  assert.equal(result.minutes,91);
  assert.equal(result.invalid,true);
  assert.equal(result.priorities.length,2);
});
