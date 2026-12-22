import { test, expect } from "@playwright/test";

test("Keyboard control, low-powered mobile and independent project studies", async ({
  page,
  context,
}) => {
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".cutIntro")).toBeHidden();
  await page.locator(".instrument").scrollIntoViewIfNeeded();
  const rotation = page.getByRole("slider");
  await expect(rotation).toBeVisible();
  await rotation.press("ArrowRight");
  await expect(rotation).toHaveValue("1");
  for (const [side, result] of [
    ["signal", "ESP32"],
    ["network", "Agent graph"],
  ]) {
    await page.getByText("Trace the " + side).press("Enter");
    await expect(page.locator(".model output")).toContainText(result);
  }
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  for (const id of [
    "ecg",
    "launchpad",
    "traffic",
    "gurukul",
    "forge",
    "synergia",
    "mednav",
  ]) {
    await page.goto("/projects/" + id);
    const radios = page.getByRole("radio");
    await radios.first().press("ArrowRight");
    await expect(radios.nth(1)).toBeChecked();
    await expect(page.locator(".explain p:visible")).toHaveCount(1);
    await expect(page.locator(".display svg:visible")).toHaveCount(1);
    await expect(page.locator(".display svg").nth(1)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(361);
  }
  await page.goto("/recruiter");
  await expect(page.locator(".plate")).toHaveCount(0);
  await expect(page.locator(".jump a")).toHaveCount(3);
});
test("The intro is skippable and never repeats in a session", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.keyboard.press("Escape");
  await expect(page.locator(".cutIntro")).toBeHidden();
  await page.reload();
  await expect(page.locator("body")).not.toHaveClass(/play/);
});
