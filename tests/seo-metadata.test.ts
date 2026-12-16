import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

import { SITE_ORIGIN, siteUrl } from "../src/lib/seo.ts";

test("canonical site URLs are stable and query-free", () => {
  assert.equal(SITE_ORIGIN, "https://festiice.ca");
  assert.equal(siteUrl("/"), "https://festiice.ca/");
  assert.equal(siteUrl("/billets"), "https://festiice.ca/billets");
});

test("robots advertises the public sitemap and sitemap excludes private routes", () => {
  const robots = fs.readFileSync(new URL("../public/robots.txt", import.meta.url), "utf8");
  const sitemap = fs.readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.match(robots, /Sitemap: https:\/\/festiice\.ca\/sitemap\.xml/);
  assert.match(sitemap, /https:\/\/festiice\.ca\//);
  assert.match(sitemap, /https:\/\/festiice\.ca\/billets/);
  assert.doesNotMatch(sitemap, /personnel|operations|\/api\//);
});
