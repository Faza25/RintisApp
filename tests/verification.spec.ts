import { expect, test } from "@playwright/test";

test("Mode uji Resend dijelaskan tanpa membocorkan email pemilik", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.75" });
  await page.goto("/register");
  await page.getByLabel("Nama panggilan").fill("Rani");
  await page.getByLabel("Email").fill("mode-uji@example.com");
  await page.getByLabel("Kata sandi").fill("kata-sandi-baru");
  await page.getByText("Buat akun", { exact: true }).click();
  const alert = page.locator("form").getByRole("alert");
  await expect(alert).toContainText("mode uji");
  const response = page.waitForResponse("**/email-otp/send-verification-otp");
  await page.getByText("Kirim ulang kode").click();
  expect(await (await response).text()).not.toContain("pemilik@example.com");
  await expect(alert).toContainText("mode uji");
  expect(await (await page.request.get("/api/auth/get-session")).json()).toBeNull();
});

test("Kode dibutuhkan sebelum masuk, bisa dikirim ulang dan hanya berlaku sekali", async ({ page }) => {
  const email = "verifikasi@example.com";
  const password = "kata-sandi-baru";
  const headers = { "x-forwarded-for": "192.0.2.73" };
  await page.setExtraHTTPHeaders(headers);
  const api = page.request;
  const inbox = async () => (await (await api.get("/__test/inbox", { params: { email } })).json()).otp;
  const session = async () => (await api.get("/api/auth/get-session")).json();
  const signup = await api.post("/api/auth/sign-up/email", { data: { email, password, name: "Rani" } });
  expect(signup.ok()).toBeTruthy();
  expect(await session()).toBeNull();
  await page.goto("/minat");
  await expect(page).toHaveURL(/\/login$/);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Kata sandi").fill(password);
  await page.getByRole("button", { name: "Masuk", exact: true }).click();
  const input = page.getByLabel("Kode verifikasi");
  await expect(input).toBeVisible();
  expect(await session()).toBeNull();
  await input.fill("12a");
  await input.press("Enter");
  await expect(page.locator("form").getByRole("alert")).toContainText("enam angka");
  const previous = await inbox();
  await page.getByText("Kirim ulang kode").click();
  await expect(page.getByRole("status")).toContainText("Kode baru");
  const otp = await inbox();
  await input.fill(previous === otp ? (otp === "000000" ? "111111" : "000000") : previous);
  await input.press("Enter");
  await expect(page.locator("form").getByRole("alert")).toContainText("Kode salah");
  expect(await session()).toBeNull();
  await input.fill(otp);
  await input.press("Enter");
  await expect(page).toHaveURL(/\/minat$/);
  expect((await session()).user.emailVerified).toBe(true);
  await page.getByRole("button", { name: "Keluar" }).click();
  await expect(page).toHaveURL(/\/login$/);
  const replay = await api.post("/api/auth/email-otp/verify-email", { headers, data: { email, otp } });
  expect(replay.status()).toBe(400);
  expect(await session()).toBeNull();
});

test("Pengiriman gagal bisa diulangi tanpa membuat akun lagi", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.74" });
  const email = "gangguan@example.com";
  await page.goto("/register");
  await page.getByLabel("Nama panggilan").fill("Dina");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Kata sandi").fill("kata-sandi-baru");
  await page.getByText("Buat akun", { exact: true }).click();
  await expect(page.locator("form").getByRole("alert")).toContainText("Kode gagal dikirim");
  await page.getByText("Kirim ulang kode").click();
  await expect(page.getByRole("status")).toContainText("Kode baru");
  const { otp } = await (await page.request.get("/__test/inbox", { params: { email } })).json();
  await page.getByLabel("Kode verifikasi").fill(otp);
  await page.getByText("Verifikasi dan masuk").click();
  await expect(page).toHaveURL(/\/minat$/);
});

test("Kode kedaluwarsa atau melewati tiga percobaan tidak membuka sesi", async ({ request }) => {
  for (const [index, email] of ["kedaluwarsa@example.com", "batas@example.com"].entries()) {
    const headers = { "x-forwarded-for": "192.0.2." + (80 + index) };
    const signup = await request.post("/api/auth/sign-up/email", {
      headers, data: { email, name: "Rani", password: "kata-sandi-baru" },
    });
    expect(signup.ok()).toBeTruthy();
    const { otp } = await (await request.get("/__test/inbox", { params: { email } })).json();
    const verify = (code: string, ip: string) => request.post("/api/auth/email-otp/verify-email", {
      headers: { "x-forwarded-for": ip }, data: { email, otp: code },
    });
    if (index === 1) {
      for (let attempt = 0; attempt < 3; attempt++) {
        const wrong = await verify(otp === "000000" ? "111111" : "000000", "192.0.2.82");
        expect((await wrong.json()).code).toBe("INVALID_OTP");
      }
    }
    const result = await verify(otp, headers["x-forwarded-for"]);
    expect(result.ok()).toBe(false);
    if (index === 1) expect((await result.json()).code).toBe("TOO_MANY_ATTEMPTS");
    expect(await (await request.get("/api/auth/get-session")).json()).toBeNull();
  }
});
