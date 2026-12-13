import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("README がある", () => {
  assert.match(readFileSync(new URL("../README.md", import.meta.url), "utf8"), /kurage-game/);
});
