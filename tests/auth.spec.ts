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
    await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2." + (width % 100) });
    await page.setViewportSize({ width, height: 810 });
    async function checkEdges() {
      if (width !== 768) return;
      for (const w of [320, 1024]) {
        await page.setViewportSize({ width: w, height: 650 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(w);
      }
      await page.setViewportSize({ width, height: 810 });
    }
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
      if (register) {
        const field = page.getByLabel("Kode verifikasi");
        await expect(field).toBeFocused();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        const inbox = await page.request.get("/__test/inbox", { params: { email: `faza${width}@example.com` } });
        await field.fill((await inbox.json()).otp);
        await field.press("Enter");
      }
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
    const current = page.locator('main [aria-current="step"]');
    await expect(current).toContainText("Eksplorasi minat");
    await checkEdges();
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
    await expect(page).toHaveURL(/\/proyek$/);
    await expect(current).toContainText("Pilihan proyek");
    await checkEdges();
    const cards = page.getByRole("radio");
    await expect(cards).toHaveCount(3);
    await expect(cards.first()).toHaveAccessibleName(/Bahan.*Minecraft/);
    await expect(cards.first()).toBeChecked();
    await expect(page.getByText("Dipilih")).toHaveCount(1);
    await page.screenshot({ path: testInfo.outputPath("Proyek.png"), fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const choose = page.getByRole("button", { name: "Pilih proyek" });
    await choose.click();
    await expect(page).toHaveURL(/\/kemampuan-awal$/);
    await expect(current).toContainText("Kemampuan awal");
    await checkEdges();
    await expect(page.getByRole("heading", { name: /membuat daftar bahan dengan HTML/ })).toBeVisible();
    await expect(cards.first()).toBeChecked();
    await page.screenshot({ path: testInfo.outputPath("Kemampuan.png"), fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const roadmap = page.getByRole("button", { name: "Susun roadmap" });
    if (checkLogin) await cards.last().press("Space");
    await roadmap.click();
    await expect(page).toHaveURL(/\/roadmap$/);
    await expect(page.getByRole("listitem")).toHaveCount(3);
    await expect(page.getByRole("listitem").first()).toContainText(checkLogin ? "CSS" : "Struktur Dasar HTML");
    await expect(page.getByRole("progressbar")).toHaveAttribute("value", "0");
    await expect(current).toContainText("Misi 1");
    await checkEdges();
    if (width === 360) await expect(page.getByRole("link", { name: "Mulai misi pertama" })).toBeInViewport();
    await page.screenshot({ path: testInfo.outputPath("Roadmap.png"), fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const projects = page.getByRole("link", { name: "Lihat kembali pilihan proyek" });
    await projects.click();
    await expect(cards.first()).toHaveAccessibleName(/Bahan.*Minecraft/);
    await expect(cards.first()).toBeChecked();
    const edit = page.getByRole("link", { name: /Tambah konteks/ });
    await edit.click();
    await expect(story).toHaveValue("Aku suka main Minecraft");
    await page.getByRole("button", { name: "Minta saran lain" }).click();
    await expect(cards.first()).toHaveAccessibleName(/Kalkulator Bahan Crafting/);
    await edit.click();
    await story.fill("Mencatat pengeluaran");
    await submit.click();
    await expect(cards.first()).toHaveAccessibleName(/Pengeluaran/);
    await cards.first().press("ArrowDown");
    await expect(cards.nth(1)).toBeChecked();
    await choose.click();
    await expect(page).toHaveURL(/\/kemampuan-awal$/);
    await expect(page.getByRole("heading", { name: /anggaran belanja/ })).toBeVisible();
    await expect(cards.first()).toBeChecked();
    await expect(page.getByRole("progressbar")).toHaveCount(0);
    await cards.first().press("ArrowDown");
    await roadmap.click();
    await expect(page).toHaveURL(/\/roadmap$/);
    await expect(page.getByRole("listitem").first()).toContainText("anggaran belanja");
    await page.getByRole("link", { name: "Mulai misi pertama" }).click();
    const finish = page.getByRole("button", { name: "Tandai misi selesai" });
    await expect(finish).toBeDisabled();
    await page.getByRole("checkbox").check();
    const submitted = page.waitForRequest(req => req.method() === "POST" && req.url().includes("/roadmap"));
    await finish.click();
    const action = await submitted;
    await expect(page).toHaveURL(/\/roadmap$/);
    await expect(page.getByText(/1 dari 3 misi selesai/)).toBeVisible();
    const duplicate = await page.request.fetch(action);
    expect(duplicate.ok()).toBeTruthy();
    await page.reload();
    await expect(page.getByRole("progressbar")).toHaveAttribute("value", "1");
    await expect(current).toContainText("Misi 2");
    await expect(page.getByText("33%", { exact: true })).toBeVisible();
    const resume = page.getByRole("link", { name: "Lanjutkan misi" });
    await expect(resume).toHaveAttribute("href", "/roadmap?misi=2");
    if (checkLogin) {
      await page.getByRole("button", { name: "Keluar" }).click();
      await expect(page).toHaveURL(/\/login$/);
      await page.goto("/proyek");
      await expect(page).toHaveURL(/\/login$/);
      await page.getByLabel("Email").fill(`faza${width}@example.com`);
      await page.getByLabel("Kata sandi").fill("testambahan");
      await page.getByRole("button", { name: "Masuk", exact: true }).click();
      await expect(page).toHaveURL(/\/roadmap$/);
      for (const number of [2, 3]) {
        await resume.click();
        await expect(page).toHaveURL(new RegExp("misi=" + number + "$"));
        await page.getByRole("checkbox").check();
        await finish.click();
        await expect(page.getByText(new RegExp(number + " dari 3 misi selesai"))).toBeVisible();
      }
      await expect(page.getByRole("heading", { name: "Ringkasan proyek" })).toBeVisible();
      await expect(resume).toHaveCount(0);
      await projects.click();
      await expect(page.getByRole("radio", { name: /Anggaran/ })).toBeChecked();
    }
  });
}
