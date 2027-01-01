import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const PATHS = ["/", "/en", "/?view=security", "/en?view=security"];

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
	await expect(page.getByRole("heading", { level: 1 })).toContainText("Soy Jotis.");
	await page.getByRole("link", { name: "English" }).click();
	await expect(page).toHaveURL("/en");
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	await expect(page.getByRole("heading", { level: 1 })).toContainText("I'm Jotis.");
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

test("the two sides share the page, and each has its address", async ({ page }) => {
	await page.goto("/");
	const sides = page.getByRole("navigation", { name: "Qué quieres ver" });
	await expect(sides.getByRole("link", { name: "Desarrollo" })).toHaveAttribute("aria-current", "page");
	await expect(page.getByRole("heading", { name: "Lo que he hecho" })).toBeVisible();
	const top = (await sides.boundingBox())?.y;
	await sides.getByRole("link", { name: "Ciberseguridad" }).click();
	await expect(page).toHaveURL("/?view=security");
	await expect(page.getByRole("heading", { name: "Cosas que han pasado" })).toBeVisible();
	await expect(page.getByRole("heading", { name: "Lo que he hecho" })).toHaveCount(0);
	await expect(page.getByRole("heading", { name: "Experiencia" })).toBeVisible();
	// CPS-010: the switch stays where it was
	expect((await sides.boundingBox())?.y).toBe(top);
	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.jotis.me");
});

test("the language link keeps the side, and an unknown side is development", async ({ page }) => {
	await page.goto("/?view=security");
	await page.getByRole("link", { name: "English" }).click();
	await expect(page).toHaveURL("/en?view=security");
	await expect(page.getByRole("heading", { name: "Things that have happened" })).toBeVisible();
	await page.goto("/?view=otra");
	await expect(page.getByRole("heading", { name: "Lo que he hecho" })).toBeVisible();
});

test("changing side keeps the chosen theme", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "dark" });
	await page.goto("/");
	await page.getByRole("button", { name: "Cambiar el tema" }).click();
	await page.getByRole("menuitemradio", { name: "Claro" }).click();
	await page.getByRole("link", { name: "Ciberseguridad" }).click();
	await expect(page).toHaveURL("/?view=security");
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
});

test("the Regula screen plays alone and can be stopped (STA-007)", async ({ page }) => {
	await page.clock.install();
	await page.goto("/");
	const screen = page.locator("[data-demo][inert]");
	await expect(page.getByRole("button", { name: "Parar" })).toBeVisible();
	await page.clock.runFor(3300);
	await expect(screen.locator('[aria-pressed="true"]')).toHaveText("Año");
	await page.getByRole("button", { name: "Parar" }).click();
	await page.clock.runFor(6000);
	await expect(screen.locator('[aria-pressed="true"]')).toHaveText("Año");
	await expect(page.getByRole("button", { name: "Reproducir" })).toBeVisible();
});

test("on a phone the Regula screen shrinks whole", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 780 });
	await page.goto("/");
	expect((await page.locator("[data-demo]").boundingBox())?.height).toBeLessThan(260);
});

test("with reduced motion nothing starts alone", async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.clock.install();
	await page.goto("/");
	await expect(page.getByRole("button", { name: "Reproducir" })).toBeVisible();
	// More than one turn of the demo
	await page.clock.runFor(6000);
	await expect(page.locator('[data-demo] [aria-pressed="true"]')).toHaveText("Mes");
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

test("the contact is on the first screen of a phone, and the long list opens", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/?view=security");
	await expect(page.getByRole("link", { name: "Escríbeme" })).toBeInViewport();
	const last = page.getByText("El correo, caído tras una migración de DNS.");
	await expect(last).toBeHidden();
	await page.getByText("Ver las otras 6").click();
	await expect(last).toBeVisible();
});

test("each language has its own image to share", async ({ page, request }) => {
	for (const [path, lang] of [
		["/", "es"],
		["/en", "en"],
	] as const) {
		await page.goto(path);
		const image = await page.locator('meta[property="og:image"]').getAttribute("content");
		const { pathname, search } = new URL(image ?? "");
		expect(pathname).toBe(`/images/share-${lang}.jpg`);
		expect((await request.get(pathname + search)).headers()["content-type"]).toBe("image/jpeg");
	}
});

test("nothing moves on its own on the security side", async ({ page }) => {
	await page.goto("/?view=security");
	await page.waitForLoadState("networkidle");
	expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
