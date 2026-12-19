import assert from "node:assert/strict";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:8081";
const browser = await chromium.launch({ headless: true });

// Focus moves are asynchronous (Radix autofocus, requestAnimationFrame in
// closeLightbox): poll for the expected focus instead of asserting in the
// same tick as the key press, which raced and flaked CI.
async function waitForFocusLabel(page, label) {
  await page.waitForFunction(
    (expected) => document.activeElement?.getAttribute("aria-label") === expected,
    label,
    { timeout: 5000 },
  );
}

try {
  for (const width of [320, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 812 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();

    for (const route of ["/", "/billets"]) {
      await page.goto(new URL(route, base).toString(), { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(250);
      const results = await new AxeBuilder({ page }).analyze();
      const blocking = results.violations.filter((violation) =>
        ["critical", "serious"].includes(violation.impact ?? ""),
      );
      if (blocking.length) {
        console.error(JSON.stringify(blocking, null, 2));
        throw new Error(`Axe blocking violations on ${route} at ${width}px`);
      }
    }

    await page.goto(new URL("/", base).toString(), { waitUntil: "domcontentloaded" });
    const sticky = page.locator("div.fixed.inset-x-0.bottom-0.z-40");
    assert.equal(await sticky.count(), 0, "hidden mobile CTA must not exist in focus order");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await sticky.waitFor({ state: "attached", timeout: 5000 });
    assert.equal(await sticky.count(), 1, "mobile CTA should mount after scroll");

    const menu = page.locator('button[aria-controls="mobile-site-nav"]');
    await menu.waitFor({ state: "visible" });
    assert.equal(await menu.getAttribute("aria-label"), "Ouvrir le menu");
    await menu.click();
    assert.equal(await menu.getAttribute("aria-expanded"), "true");
    assert.equal(await menu.getAttribute("aria-controls"), "mobile-site-nav");
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      () => document.querySelector('button[aria-controls="mobile-site-nav"]')?.getAttribute("aria-expanded") === "false",
      null,
      { timeout: 5000 },
    );
    await waitForFocusLabel(page, "Ouvrir le menu");

    const galleryTrigger = page.locator('button[aria-label^="Agrandir"]').first();
    await galleryTrigger.scrollIntoViewIfNeeded();
    await galleryTrigger.waitFor({ state: "visible" });
    await galleryTrigger.click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor({ state: "visible" });
    await waitForFocusLabel(page, "Fermer la galerie");
    for (let i = 0; i < 4; i += 1) {
      await page.keyboard.press("Tab");
      assert.equal(
        await page.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))),
        true,
        "focus must remain trapped in the lightbox",
      );
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForFunction(
      () => document.activeElement?.getAttribute("aria-label")?.startsWith("Agrandir") === true,
      null,
      { timeout: 5000 },
    );

    await page.goto(new URL("/billets", base).toString(), { waitUntil: "domcontentloaded" });
    assert.equal(await page.locator('[aria-current="step"]').count(), 1, "one checkout step must be current");
    const calendarLabels = await page.locator('button[aria-label*="—"]').evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("aria-label") ?? ""),
    );
    assert.equal(
      calendarLabels.some((label) =>
        ["date passée", "séance non publiée", "aucun créneau disponible", "séance publiée"].some((state) =>
          label.includes(state),
        ),
      ),
      true,
      "calendar buttons need explicit availability state",
    );

    await context.close();
  }

  console.log("Axe and keyboard gates passed");
} finally {
  await browser.close();
}
