import { expect, test } from "@playwright/test";

test("Pendaftaran membedakan email tidak valid dan email yang sudah terdaftar", async ({ page, request }) => {
  const headers = { "x-forwarded-for": "192.0.2.20" };
  await page.setExtraHTTPHeaders(headers);
  const email = "daftar@example.com";
  const data = { name: "Rani", email, password: "contoh-kata-sandi" };
  expect((await request.post("/api/auth/sign-up/email", { headers, data })).ok()).toBeTruthy();
  await page.goto("/register");
  const input = page.getByLabel("Email");
  await page.getByLabel("Nama panggilan").fill(data.name);
  await page.getByLabel("Kata sandi").fill(data.password);
  await input.fill("tes..rintis@example.com");
  await page.getByRole("button", { name: "Buat akun" }).click();
  await expect(input).toHaveAccessibleDescription(/email yang valid/);
  await input.fill(email);
  await page.getByRole("button", { name: "Buat akun" }).click();
  await expect(input).toHaveAccessibleDescription(/sudah terdaftar/);
  await expect(input).toBeFocused();
  await expect(page.getByLabel("Nama panggilan")).toHaveValue(data.name);
});

for (const width of [360, 768, 1440]) {
  test(`Formulir akun pada lebar ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 810 });
    await page.goto("/minat");
    await expect(page).toHaveURL(/\/login$/);
    await page.getByRole("link", { name: "Daftar" }).press("Enter");
    // Uji kredensial salah dan masuk ulang sekali per rangkaian.
    const checkLogin = width === 1440;
    for (const register of checkLogin ? [true, false] : [true]) {
      const title = register ? "Daftar" : "Masuk";
      await expect(page.getByRole("heading", { name: title })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: testInfo.outputPath(title + ".png"), fullPage: true });
      const first = page.getByLabel(register ? "Nama panggilan" : "Email");
      await page.keyboard.press("Tab");
      await expect(first).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(first).toBeFocused();
      const alerts = page.locator("form").getByRole("alert");
      await expect(alerts).toHaveCount(register ? 3 : 2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      if (register) {
        await page.keyboard.type("Faza");
        await page.keyboard.press("Tab");
      }
      await page.keyboard.type(`faza${width}@example.com`);
      await page.keyboard.press("Tab");
      await page.keyboard.type("tes");
      if (register) await expect(page.getByLabel("Kata sandi")).toHaveAccessibleDescription("Minimal 8 karakter.");
      await page.keyboard.press("Enter");
      await expect(alerts).toContainText(register ? "8 karakter" : "belum cocok");
      await page.keyboard.type("tambahan");
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name: register ? "Buat akun" : "Masuk" })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL(/\/minat$/);
      await expect(page.getByLabel("Ceritakan minatmu")).toBeVisible();
      const session = await page.request.get("/api/auth/get-session");
      expect((await session.json()).user.email).toBe(`faza${width}@example.com`);
      await page.goto("/login");
      await expect(page).toHaveURL(/\/minat$/);
      if (register && checkLogin) {
        await page.getByRole("button", { name: "Keluar" }).click();
        await expect(page).toHaveURL(/\/login$/);
        expect(await (await page.request.get("/api/auth/get-session")).json()).toBeNull();
        await page.goto("/minat");
        await expect(page).toHaveURL(/\/login$/);
      }
    }
    await page.goto("/minat");
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: testInfo.outputPath("Minat.png"), fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const story = page.getByLabel("Ceritakan minatmu");
    const submit = page.getByRole("button", { name: "Temukan ide proyek" });
    await submit.click();
    await expect(story).toBeFocused();
    await expect(story).toHaveAccessibleDescription(/Ceritakan dulu/);
    await story.fill("Minecraft");
    await submit.click();
    await expect(story).toHaveAccessibleDescription(/Apa yang ingin/);
    await story.fill("Aku suka main Minecraft");
    await submit.click();
    await expect(page.getByRole("list")).toContainText("bahan Minecraft");
    await story.fill("Mencatat pengeluaran");
    await expect(page.getByRole("list")).toHaveCount(0);
    await submit.click();
    await expect(page.getByRole("list")).toContainText("anggaran");
  });
}
