import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const PATHS = ["/", "/apps", "/experience", "/en", "/en/apps", "/en/experience"];

/** Opens `path` in a theme from the first paint. */
async function openIn(page: Page, path: string, theme: "light" | "dark") {
	await page.addInitScript((value) => localStorage.setItem("jotis-theme", value), theme);
	await page.goto(path);
	await expect(page.locator("html")).toHaveClass(theme === "dark" ? /dark-mode/ : /^(?!.*dark-mode)/);
}

for (const path of [...PATHS, "/nothing-here"])
	for (const theme of ["light", "dark"] as const)
		test(`${path} in ${theme}: axe, CSP and one h1`, async ({ page }) => {
			const errors: string[] = [];
			page.on("console", (message) => {
				// The 404 page logs its own status
				if (message.type() === "error" && !message.text().includes("404"))
					errors.push(message.text());
			});
			page.on("pageerror", (error) => errors.push(error.message));
			await openIn(page, path, theme);
			await expect(page.locator("h1")).toHaveCount(1);
			await page.waitForFunction(() =>
				document.getAnimations().every((a) => a.playState !== "running"),
			);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect(
				violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
			).toEqual([]);
			expect(errors).toEqual([]);
		});

for (const path of PATHS)
	test(`${path} fits in a 360 px phone`, async ({ page }) => {
		await page.setViewportSize({ width: 360, height: 780 });
		await page.goto(path);
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
	});

test("each language has its address, and Spanish has no prefix", async ({ page, request }) => {
	await page.goto("/experience");
	await expect(page.locator("html")).toHaveAttribute("lang", "es");
	await page.getByRole("link", { name: "English" }).click();
	await expect(page).toHaveURL("/en/experience");
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		"href",
		"https://www.jotis.me/en/experience",
	);
	await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
	const old = await request.get("/es/apps", { maxRedirects: 0 });
	expect(old.status()).toBe(308);
	expect(old.headers().location).toMatch(/\/apps$/);
});

test("the browser's language does not change the page", async ({ request }) => {
	const html = await (await request.get("/", { headers: { "Accept-Language": "en" } })).text();
	expect(html).toContain('<html lang="es"');
});

test("what was removed is a 404, in the language of its address", async ({ page, request }) => {
	for (const path of ["/cv", "/cv.pdf", "/wiki/naming-standard"])
		expect((await request.get(path)).status(), path).toBe(404);
	expect((await page.goto("/en/nothing-here"))?.status()).toBe(404);
	await page.getByRole("link", { name: "Go to the home page" }).click();
	await expect(page).toHaveURL("/en");
});

test("the security headers are there and the nonce is new each time", async ({ request }) => {
	const headers = (await request.get("/")).headers();
	const csp = headers["content-security-policy"] ?? "";
	expect(csp.match(/script-src[^;]*/)?.[0]).toMatch(/'nonce-[^']+' 'strict-dynamic'$/);
	expect(csp).toContain("frame-ancestors 'none'");
	expect(headers["x-content-type-options"]).toBe("nosniff");
	expect((await request.get("/")).headers()["content-security-policy"]).not.toBe(csp);
});

test("the chosen theme is kept, whatever the system says", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/");
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	await page.getByRole("button", { name: "Cambiar el tema" }).click();
	await page.getByRole("menuitemradio", { name: "Claro" }).click();
	await page.reload();
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
});

test("the first screen says who Jotis is and shows an app", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/");
	await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({ ratio: 1 });
	const iter = page.getByRole("link", { name: /^Iter/ }).first();
	await expect(iter).toBeInViewport({ ratio: 1 });
	await expect(iter).toHaveAttribute("href", "https://iter.jotis.me");
});

test("the story lets you change the colour of the whole page", async ({ page }) => {
	await page.goto("/");
	const apps = page.getByRole("link", { name: "Ver las aplicaciones" });
	const colour = () => apps.evaluate((link) => getComputedStyle(link).backgroundColor);
	const before = await colour();
	await page.getByRole("button", { name: "Naranja" }).click();
	await expect.poll(colour).toBe("rgb(194, 65, 12)");
	await page.getByRole("button", { name: "Índigo" }).click();
	await expect.poll(colour).toBe(before);
});

test("the question of the story says whether the answer is right", async ({ page }) => {
	await page.goto("/");
	await page.getByText("36 °C", { exact: true }).click({ timeout: 5000 });
	await expect(page.getByRole("status").filter({ hasText: "No es esa" })).toBeVisible();
	await page.getByText("38,5 °C", { exact: true }).click({ timeout: 5000 });
	await expect(page.getByRole("status").filter({ hasText: "Eso es" })).toBeVisible();
});

test("the menu of a phone leads to the sections", async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 780 });
	await page.goto("/");
	await page.getByRole("button", { name: "Abrir menú" }).click();
	await page.getByRole("link", { name: "Experiencia", exact: true }).click();
	await expect(page).toHaveURL("/experience");
	await expect(page.getByRole("listitem").filter({ hasText: "Becall" })).toHaveCount(2);
});
