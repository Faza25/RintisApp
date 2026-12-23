import { expect, test } from "@playwright/test";

const providers = [
  ["Google", "accounts.google.com"],
  ["GitHub", "github.com"],
  ["Facebook", "www.facebook.com"],
];

for (const [name, host] of providers) {
  test(name + " membuka penyedia dan kembali setelah izin dibatalkan", async ({ page, baseURL }) => {
    const provider = name.toLowerCase();
    const path = provider === "facebook" ? "/register" : "/login";
    await page.goto(path);
    const callback = baseURL + "/api/auth/callback/" + provider;
    await page.route("https://" + host + "/**", route => route.fulfill({ body: "OAuth" }));
    const button = page.getByRole("button", { name: "Lanjutkan dengan " + name });
    await expect(button).toHaveText("");
    await expect(button.locator("svg")).toBeVisible();
    await button.click();
    await page.waitForURL("https://" + host + "/**");
    const params = new URL(page.url()).searchParams;
    expect(params.get("client_id")).toBe(provider + "-test");
    expect(params.get("redirect_uri")).toBe(callback);
    expect(params.get("state")).toBeTruthy();
    await page.goto(callback + "?" + new URLSearchParams({
      state: params.get("state")!, error: "access_denied",
    }));
    expect(new URL(page.url()).pathname).toBe(path);
    await expect(page.getByRole("main").getByRole("alert")).toContainText("dibatalkan");
    await expect(page.getByLabel("Email")).toBeEditable();
  });
}

test("GitHub membuat akun, lalu masuk kembali ke akun yang sama", async ({ page, baseURL }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "192.0.2.30" });
  await page.route("https://github.com/**", route => route.fulfill({ body: "OAuth" }));
  let userId;
  for (const path of ["/register", "/login"]) {
    await page.goto(path);
    await page.getByRole("button", { name: "Lanjutkan dengan GitHub" }).click();
    await page.waitForURL("https://github.com/**");
    const state = new URL(page.url()).searchParams.get("state")!;
    await page.goto(baseURL + "/api/auth/callback/github?" + new URLSearchParams({ state, code: "test-code" }));
    await expect(page).toHaveURL(/\/minat$/);
    const { user } = await (await page.request.get("/api/auth/get-session")).json();
    expect(user.email).toBe("pelajar@example.com");
    if (userId) expect(user.id).toBe(userId);
    userId = user.id;
    await page.getByRole("button", { name: "Keluar" }).click();
    await expect(page).toHaveURL(/\/login$/);
  }
});
