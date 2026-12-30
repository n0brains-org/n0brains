// The owner's decisions of 2026-12-29: what the pages no longer sell or claim, and the one line every article ends with.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (f) => readFileSync(f, "utf8");
const all = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && /\.(astro|js|txt|json)$/.test(e.name)).map((e) => `${e.parentPath}/${e.name}`);

test("nothing sells the trade journal or a right to show the maps", () => {
  for (const f of [...all("src/pages"), ...all("src/components"), ...all("src/data"), "public/llms.txt", "public/llms-full.txt"]) {
    if (f.endsWith("privacy.astro") || f.endsWith("terms.astro")) continue;
    assert.doesNotMatch(read(f), /log_trade|get_journal|trade journal|inside your own product/i, f);
  }
  assert.match(read("src/pages/terms.astro"), /without written permission\. That includes showing liquidation maps/);
});

test("no backtest stands as proof, and pictures go to nobody else", () => {
  assert.doesNotMatch(read("src/pages/changelog.astro"), /backtest-proven/i);
  assert.doesNotMatch(read("src/pages/privacy.astro"), /Gemini/);
  assert.match(read("src/pages/terms.astro"), /people aged 18 and older/);
});

test("every article ends with the way to the check", () => {
  for (const f of ["src/pages/intel/[slug].astro", "src/pages/blog/[slug].astro"]) assert.match(read(f), /About to open a trade\? Check it first, no account needed\. <a href="\/check">/, f);
});
