import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the levels chart writes small prices, not $0", () => {
  const src = readFileSync(new URL("../src/pages/charts/levels.astro", import.meta.url), "utf8");
  const body = src.slice(src.indexOf("const fmtPx = "), src.indexOf("function banner("));
  const fmtPx = new Function(`${body}; return fmtPx;`)();
  assert.match(fmtPx(3.841e-6), /^\$0[.,]000003841$/);
  assert.match(fmtPx(0.18136), /^\$0[.,]1814$/);
  assert.match(fmtPx(2.34567), /^\$2[.,]3457$/);
  assert.match(fmtPx(49274), /^\$49[.,\s]?274$/);
});
