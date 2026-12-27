import { test } from "node:test";
import assert from "node:assert/strict";
import { initialRoom, matchesCommand, updateRoom } from "../app/bedienung/livingRoomState.ts";

for (const device of ["tv", "tablet"]) {
  for (const control of ["touch", "voice", "dial", "photo", "card"]) {
    test(`${device}: ${control} starts a practice call and ending restores the original screen`, () => {
      const idle = updateRoom({ ...initialRoom, device }, { type: "control", control });
      const start = { type: "start", control };
      if (control === "dial") assert.equal(updateRoom(idle, start).calling, false);
      const ready = control === "dial" ? updateRoom(idle, { type: "turn" }) : idle;
      const call = updateRoom(ready, start);
      assert.equal(call.calling, true);
      assert.deepEqual(updateRoom(call, { type: "end" }), idle);
    });
  }
}

test("moving an NFC call from tablet to TV preserves the card until it is lifted", () => {
  const call = updateRoom({ ...initialRoom, device: "tablet" }, { type: "start", control: "card" });
  const onTV = updateRoom(call, { type: "device", device: "tv" });
  assert.equal(onTV.calling, true);
  assert.deepEqual(updateRoom(onTV, { type: "end" }), initialRoom);
});

test("voice commands in both languages and stale input", () => {
  for (const words of ["Anna anrufen!", "Hallo Inge, ruf Anna an.", "Call Anna"]) assert.ok(matchesCommand(words));
  for (const words of ["Call Ben", "Nicht Anna anrufen", ""]) assert.equal(matchesCommand(words), false);
  assert.equal(updateRoom(initialRoom, { type: "start", control: "voice" }).calling, false);
});
