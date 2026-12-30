// The page a person with Claude lands on: the address that works, what is free, and no promise.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const page = readFileSync(new URL("../src/pages/claude.astro", import.meta.url), "utf8");
test("the page names the server address, the free limits and that no order is placed", () => {
  for (const s of ["https://api.n0brains.com/mcp/", "3 trade checks a day", "21 of the 48 tools", "places no orders", "Analytical content, not financial advice.", "n0brains is independent of it"]) assert.ok(page.includes(s), s);
});
test("no win rate, grade or return is promised", () => {
  assert.doesNotMatch(page, /win rate|accura|guarantee|profit|grade|chance of winning|read-only/i);
});
