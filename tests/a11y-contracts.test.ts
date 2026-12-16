import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

function read(path: string) {
  return fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
}

test("hidden sticky CTA is unmounted instead of remaining focusable", () => {
  const source = read("src/components/site/StickyCta.tsx");
  assert.match(source, /if \(!visible\) return null/);
});

test("lightbox uses Radix dialog and restores focus", () => {
  const source = read("src/components/site/PhotoLightbox.tsx");
  assert.match(source, /@radix-ui\/react-dialog/);
  assert.match(source, /onCloseAutoFocus/);
  assert.match(source, /returnFocusRef\.current\?\.focus/);
});

test("gallery category controls are pressed buttons, not incomplete ARIA tabs", () => {
  const source = read("src/components/site/HavanaGallery.tsx");
  assert.match(source, /aria-pressed=\{i === catIndex\}/);
  assert.match(source, /requestAnimationFrame\(\(\) => lightboxTrigger\.current\?\.focus\(\)\)/);
  assert.doesNotMatch(source, /role="tab"/);
});

test("calendar, menu, map and steps expose state", () => {
  assert.match(read("src/routes/billets.tsx"), /availabilityLabel/);
  assert.match(read("src/routes/billets.tsx"), /aria-current=\{step === i \+ 1 \? "step"/);
  assert.match(read("src/components/site/Header.tsx"), /aria-controls="mobile-site-nav"/);
  assert.match(read("src/components/site/Header.tsx"), /event\.key !== "Escape"/);
  assert.match(read("src/components/site/HavanaMap.tsx"), /aria-pressed=\{active === p\.id\}/);
});
