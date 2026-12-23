import { expect, test } from "@playwright/test";

// Pisahkan batas permintaan dari tes formulir akun yang berjalan bersamaan.
test.use({ extraHTTPHeaders: { "x-forwarded-for": "192.0.2.10" } });

test("Gangguan layanan pemulihan tidak menandai email valid sebagai salah", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.11" });
  await page.goto("/forgot-password");
  const email = page.getByLabel("Email");
  const submit = page.getByRole("button", { name: "Kirim tautan pemulihan" });
  const alert = page.getByRole("main").getByRole("alert");
  await email.fill("tes..rintis@example.com");
  await submit.click();
  await expect(alert).toContainText("Masukkan alamat email yang valid");
  await page.route("**/api/auth/request-password-reset", route =>
    route.fulfill({ status: 400, json: { code: "RESET_PASSWORD_DISABLED" } }),
    { times: 1 },
  );
  await email.fill("coba+lagi@example.com");
  await submit.click();
  await expect(alert).toContainText("Layanan pemulihan belum tersedia");
  await expect(email).toHaveAttribute("aria-invalid", "false");
  await expect(email).toHaveValue("coba+lagi@example.com");
  await submit.click();
  await expect(page.getByRole("status")).toContainText("Jika email terdaftar");
});

test("Pemulihan kata sandi lewat email dan pencabutan sesi lama", async ({ page, request }) => {
  const email = "pulih@example.com";
  const password = "kata-sandi-lama";
  const newPassword = "kata-sandi-baru";
  const signup = await request.post("/api/auth/sign-up/email", {
    data: { email, password, name: "Dina" },
  });
  expect(signup.ok()).toBeTruthy();
  const { otp } = await (await request.get("/__test/inbox", { params: { email } })).json();
  const verified = await request.post("/api/auth/email-otp/verify-email", { data: { email, otp } });
  expect(verified.ok()).toBeTruthy();
  expect((await (await request.get("/api/auth/get-session")).json()).user.emailVerified).toBe(true);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/login");
  await page.getByRole("link", { name: "Lupa kata sandi?" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Lupa kata sandi?" })).toBeVisible();
  const submit = page.locator("form").getByRole("button");
  await submit.click();
  await expect(page.getByLabel("Email")).toBeFocused();
  await page.getByLabel("Email").fill("belum-ada@example.com");
  await submit.click();
  await expect(page.getByRole("status")).toContainText("Jika email terdaftar");
  await page.getByLabel("Email").fill(email);
  await submit.click();
  await expect(page.getByRole("status")).toContainText("Jika email terdaftar");
  const inbox = async () => (await request.get("/__test/inbox", { params: { email } })).json();
  await expect.poll(async () => (await inbox())?.link).toBeTruthy();
  const { link, seconds } = await inbox();
  expect(seconds).toBeGreaterThan(1770);
  expect(seconds).toBeLessThanOrEqual(1801);
  await page.goto(link);
  await page.getByLabel("Kata sandi baru", { exact: true }).fill(newPassword);
  await submit.click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("belum sama");
  await page.getByLabel("Konfirmasi kata sandi baru").fill(newPassword);
  await submit.click();
  await expect(page.getByRole("status")).toContainText("berhasil diubah");
  expect(await (await request.get("/api/auth/get-session")).json()).toBeNull();
  await page.goto(link);
  await expect(page.getByRole("main").getByRole("alert")).toContainText("tidak valid");
  await page.getByText("Kembali ke halaman masuk").click();
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Kata sandi").fill(password);
  await submit.click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText("belum cocok");
  await page.getByLabel("Kata sandi").fill(newPassword);
  await submit.click();
  await expect(page).toHaveURL(/\/minat$/);
});

