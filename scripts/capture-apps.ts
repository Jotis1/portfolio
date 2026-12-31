// Takes the screenshots of the apps the home page shows, one per theme (BKG-003): 1280 x 800, the 1.6 of
// `LaptopMockup` and more than twice its slot. They are public pages, opened without a session.
// Usage: bun run scripts/capture-apps.ts   (writes public/images/apps/<app>-<theme>.jpg)
import { chromium } from "@playwright/test";

/** The apps with a screenshot, and the address of each. */
export const CAPTURES = {
	regula: "https://regula.jotis.me/",
	iter: "https://iter.jotis.me/",
	scaena: "https://scaena.jotis.me/",
	ornatus: "https://ornatus.jotis.me/",
	licences: "https://velacyl-licencias.vercel.app/",
} as const;

if (import.meta.main) {
	const browser = await chromium.launch();
	for (const theme of ["light", "dark"] as const) {
		const context = await browser.newContext({
			viewport: { width: 1280, height: 800 },
			colorScheme: theme,
			reducedMotion: "reduce",
		});
		for (const [app, url] of Object.entries(CAPTURES)) {
			const page = await context.newPage();
			await page.goto(url, { waitUntil: "networkidle" });
			await page.screenshot({
				path: `public/images/apps/${app}-${theme}.jpg`,
				type: "jpeg",
				quality: 82,
			});
			await page.close();
		}
		await context.close();
	}
	await browser.close();
}
