import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// The collection comes back by file name: until 2026-12-31 the feed began with a post of May.
test("the blog feed puts the newest post first", () => {
  const src = readFileSync(new URL("../src/pages/rss.xml.js", import.meta.url), "utf8");
  assert.match(src, /getCollection\("blog"\)\)\.sort\(\(a, b\) => b\.data\.pubDate\.valueOf\(\) - a\.data\.pubDate\.valueOf\(\)\)/);
});
