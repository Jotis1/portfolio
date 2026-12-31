import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const PATHS = ["/", "/en"];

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
			await expect(page.locator("main")).toHaveCount(1);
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
	await page.goto("/");
	await expect(page.locator("html")).toHaveAttribute("lang", "es");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Soy Juan M. Cuellar");
	await page.getByRole("link", { name: "English" }).click();
	await expect(page).toHaveURL("/en");
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("I'm Juan M. Cuellar");
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.jotis.me/en");
	await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);
	const old = await request.get("/es", { maxRedirects: 0 });
	expect(old.status()).toBe(308);
});

test("the browser's language does not change the page", async ({ request }) => {
	const html = await (await request.get("/", { headers: { "Accept-Language": "en" } })).text();
	expect(html).toContain('<html lang="es"');
});

test("what does not exist is a 404, in the language of its address", async ({ page, request }) => {
	for (const path of ["/cv", "/cv.pdf", "/blog", "/wiki/naming-standard"])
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

test("the side menu marks the section on screen and takes you to it", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/");
	const nav = page.getByRole("navigation", { name: "Secciones" });
	await nav.getByRole("link", { name: "Proyectos" }).click();
	await expect(page).toHaveURL("/#projects");
	await expect(page.getByRole("heading", { name: "Mis proyectos" })).toBeInViewport();
	await expect(nav.getByRole("link", { name: "Proyectos" })).toHaveAttribute("aria-current", "location");
});

test("the page does not jump while it loads (PRF-003)", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 780 });
	await page.goto("/");
	await page.waitForLoadState("networkidle");
	const shift = await page.evaluate(
		() =>
			new Promise<number>((resolve) => {
				let total = 0;
				new PerformanceObserver((list) => {
					for (const entry of list.getEntries())
						total += (entry as unknown as { value: number }).value;
				}).observe({ type: "layout-shift", buffered: true });
				setTimeout(() => resolve(total), 500);
			}),
	);
	expect(shift).toBeLessThan(0.1);
});

test("nothing moves on its own", async ({ page }) => {
	await page.goto("/");
	await page.waitForLoadState("networkidle");
	expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
