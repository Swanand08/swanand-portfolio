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
  await page.getByRole("button", { name: "DSP", exact: true }).press("Enter");
  await expect(page.locator(".model output")).toContainText("Filters");
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  for (const id of [
    "ecg",
    "launchpad",
    "traffic",
    "gurukul",
    "forge",
    "synergia",
    "mednav",
    "packright",
    "atomquest",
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

test("Photo framing respects the source and keeps the cover face clear", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 701, 820, 1024, 1440]) {
    await page.setViewportSize({ width, height: 940 });
    for (const path of [
      "/",
      "/football",
      "/achievements",
      "/projects/ecg",
      "/about",
      "/beyond-engineering",
      "/leadership",
      "/journey",
    ]) {
      await page.goto(path);
      const problems = await page.evaluate(async () => {
        const failures: string[] = [];
        if (document.documentElement.scrollWidth > innerWidth + 1)
          failures.push("overflow");
        for (const photo of document.querySelectorAll<HTMLImageElement>(
          "main img:not(dialog img)",
        )) {
          photo.loading = "eager";
          await photo.decode();
          const box = photo.getBoundingClientRect(),
            style = getComputedStyle(photo);
          if (box.left < -1 || box.right > innerWidth + 1 || box.width < 1)
            failures.push(photo.alt);
          if (photo.dataset.view === "cover") {
            const faceBottom = box.top + box.height * 0.48;
            const insert = document
              .querySelector(".coverPhoto figure")
              ?.getBoundingClientRect();
            if (insert && insert.top < faceBottom)
              failures.push("inset too high");
          } else if (style.objectFit !== "contain")
            failures.push("cropped " + photo.alt);
        }
        return failures;
      });
      expect(problems, path + " " + width).toEqual([]);
    }
  }
});
