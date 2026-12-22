import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
const origin = "http://localhost:3100";
test("public pages and recruiter paths", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toContainText("Swanand");
  await page.waitForTimeout(900);
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  console.log(
    "axe",
    audit.violations.map((x) => [x.id, x.nodes.map((n) => n.target.join())]),
  );
  const map = await (await request.get("/sitemap.xml")).text();
  const paths = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (x) => new URL(x[1]).pathname,
  );
  expect(paths.length).toBeGreaterThan(22);
  for (const path of paths) {
    const r = await request.get(path);
    expect(r.status(), path).toBe(200);
  }
  for (const t of ["software", "hardware"]) {
    const r = await request.get("/media/" + t + "-cv");
    expect(
      (await r.body()).equals(readFileSync("media/" + t + "-cv.pdf")),
    ).toBeTruthy();
    expect(r.headers()["content-disposition"]).toContain(
      t === "software"
        ? "swanand main resume.pdf"
        : "Swanand_Nalawade_ENTC_Resume.pdf",
    );
  }
  await page.getByLabel("Switch theme").click();
  await page
    .getByRole("link", { name: "Recruiter view", exact: true })
    .first()
    .click();
  await page.locator(".filters").getByText("Electronics & hardware").click();
  await expect(page).toHaveURL(/track=hardware/);
  await expect(page.locator(".project")).toHaveCount(3);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.goto("/football");
  await page.locator(".photos button").first().click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog[open]")).toContainText("Taking the ball");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog[open]")).not.toBeVisible();
  await page.locator(".certificates > button").first().click();
  await expect(page.locator("dialog[open]")).toContainText("Teqball India");
  await expect(
    page.getByText("Open full size").filter({ visible: true }),
  ).toHaveAttribute("href", "/media/68");
  await page.keyboard.press("Escape");
  await page.goto("/achievements");
  await expect(page.locator(".certificates > button")).toHaveCount(3);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of [
      "/",
      "/projects/ecg",
      "/achievements",
      "/projects/launchpad",
      "/recruiter",
      "/football",
      "/contact",
    ]) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + " " + width,
      ).toBeLessThanOrEqual(width + 1);
    }
  }
  expect(audit.violations.length).toBe(0);
});
test("private writes, inbox, draft isolation, image publication and removal", async ({
  page,
  request,
}) => {
  const password = process.env.TEST_OWNER;
  test.skip(!password, "Set TEST_OWNER for isolated local write tests");
  const post = (
    action: string,
    multipart: Record<
      string,
      string | { name: string; mimeType: string; buffer: Buffer }
    >,
  ) => page.request.post("/api/" + action, { headers: { origin }, multipart });
  expect((await post("export", { x: "x" })).status()).toBe(403);
  expect((await post("save", { id: "abc" })).status()).toBe(403);
  expect((await post("login", { password: "invalid" })).status()).toBe(403);
  const id = "check-" + Date.now(),
    message = {
      name: "Integration test",
      email: "check@example.org",
      purpose: "Hiring",
      message: id,
    };
  expect((await post("contact", { ...message, email: "bad" })).status()).toBe(
    400,
  );
  expect(
    (await post("contact", { ...message, website: "spam" })).status(),
  ).toBe(400);
  expect((await post("contact", message)).status()).toBe(200);
  expect((await post("contact", message)).status()).toBe(409);
  expect(
    (await post("contact", { ...message, website: "blocked" })).status(),
  ).toBe(400);
  expect((await post("contact", message)).status()).toBe(429);
  await page.goto("/admin");
  await expect(page.locator("body")).not.toContainText(id);
  await page.getByLabel("Owner password").fill(password!);
  await page.getByText("Sign in").click();
  await expect(page.locator("#inbox")).toBeVisible();
  await expect(page.locator("body")).toContainText(id);
  const data = await (await post("export", { x: "x" })).json();
  const msg = data.inbox.find(
    (x: { doc: string }) => JSON.parse(x.doc).message === id,
  );
  expect(msg).toBeTruthy();
  expect((await post("discard", { id: msg.id })).ok()).toBeTruthy();
  const doc = {
    section: "media",
    id,
    title: id,
    related: "football",
    creating: "yes",
  };
  const file = {
    name: "sample.webp",
    mimeType: "image/webp",
    buffer: readFileSync("media/50.webp"),
  };
  expect(
    (
      await post("save", { ...doc, file: { ...file, mimeType: "text/plain" } })
    ).status(),
  ).toBe(400);
  expect((await post("save", { ...doc, file })).status()).toBe(200);
  expect((await request.get("/media/" + id)).status()).toBe(404);
  expect(await (await request.get("/football")).text()).not.toContain(id);
  expect((await page.request.get("/media/" + id)).status()).toBe(200);
  const pub = { ...doc, creating: "no", published: "on" };
  expect((await post("save", pub)).status()).toBe(400);
  expect((await post("save", { ...pub, approved: "on" })).status()).toBe(200);
  expect((await request.get("/media/" + id)).status()).toBe(200);
  expect(await (await request.get("/football")).text()).toContain(id);
  expect((await post("delete", { id })).status()).toBe(200);
  expect((await request.get("/media/" + id)).status()).toBe(404);
  expect((await post("logout", { x: "x" })).status()).toBe(200);
  expect((await post("export", { x: "x" })).status()).toBe(403);
});

test("mobile overview uses native navigation and no framework bundles", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const assets: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "script")
      assets.push(new URL(request.url()).pathname);
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Swanand",
  );
  expect(assets).toEqual(["/navigation.js"]);
  await page.getByLabel("More pages").click();
  await expect(page.locator(".dropdown")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".dropdown")).toBeHidden();
  await page.getByLabel("Switch theme").click();
  await page.getByLabel("More pages").click();
  await page.locator(".dropdown").getByText("Contact", { exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Switch theme").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator(".brand").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
