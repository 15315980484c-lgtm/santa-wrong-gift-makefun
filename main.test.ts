import assert from "node:assert/strict";
import { test } from "node:test";
import { LINE } from "./main.ts";

test("entry is a single line within the 1-200 char gate", () => {
  assert.equal(typeof LINE, "string");
  assert.ok(!LINE.includes("\n"), "must be one line");
  assert.ok(LINE.length >= 1 && LINE.length <= 200, `length ${LINE.length}`);
  assert.ok(LINE.length >= 100 && LINE.length <= 140, `target length ${LINE.length}`);
});

test("entry mentions Santa and the wrong-gift context", () => {
  assert.match(LINE, /Santa/);
  assert.match(LINE, /dentures|drone|gift/);
  assert.match(LINE, /Blitzen|reindeer|list/);
});
