import { test, expect } from "@playwright/test";
test("owner can submit a private résumé using the form", async ({
  page,
  request,
}) => {
  test.skip(!process.env.TEST_OWNER);
  const id = "pdf-" + Date.now();
  await page.goto("/admin");
  await page.getByLabel("Owner password").fill(process.env.TEST_OWNER!);
  await page.getByText("Sign in").click();
  await page.getByLabel("Collection").selectOption("resume");
  await page.locator("[name=id]").fill(id);
  await page.locator("[name=title]").fill(id);
  await page.locator("[name=file]").setInputFiles("media/software-cv.pdf");
  page.on("dialog", async (d) => {
    await d.accept();
  });
  const saved = page.waitForResponse((r) => r.url().endsWith("/api/save"), {
    timeout: 15000,
  });
  await page.getByRole("button", { name: "Save", exact: true }).click();
  expect((await saved).status()).toBe(200);
  await expect(page.locator("[name=id]")).toHaveValue("");
  await page.getByLabel("Collection").selectOption("resume");
  await expect(
    page.getByRole("button", { name: id, exact: true }),
  ).toBeVisible();
  expect((await request.get("/media/" + id)).status()).toBe(404);
  const pdf = await page.request.get("/media/" + id);
  expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF");
  expect(
    (
      await page.request.post("/api/delete", {
        headers: { origin: "http://localhost:3100" },
        multipart: { id },
      })
    ).ok(),
  ).toBeTruthy();
});
