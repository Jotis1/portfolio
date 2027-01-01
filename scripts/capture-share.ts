// Takes the image that chats and networks show with the link (SEO-007): the first screen of each language, 1200 x 630.
// Run it again whenever that screen changes. `test/data.test.ts` fails if its texts changed and the image did not.
// Usage, with the site running: bun run scripts/capture-share.ts [http://localhost:3000]
// (writes public/images/share-<lang>.jpg and src/data/share-stamps.json)
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { en } from "../src/data/messages/en";
import { es } from "../src/data/messages/es";

/** A fingerprint of the texts the image shows, per language. */
export const shareStamps = () => {
	const stamp = ({ home, contact }: typeof es) =>
		createHash("sha256")
			.update(
				JSON.stringify([
					home.heading,
					home.claim,
					home.intro,
					home.faces,
					home.chat.you,
					home.chat.sample,
					home.chat.dev,
					contact.write,
				]),
			)
			.digest("hex")
			.slice(0, 8);
	return { es: stamp(es), en: stamp(en) };
};

if (import.meta.main) {
	const { chromium } = await import("@playwright/test");
	const base = process.argv[2] ?? "http://localhost:3000";
	const browser = await chromium.launch();
	const page = await browser.newPage({
		viewport: { width: 1200, height: 630 },
		colorScheme: "light",
		reducedMotion: "reduce",
	});
	for (const [lang, path] of [
		["es", "/"],
		["en", "/en"],
	] as const) {
		await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });
		await page.screenshot({ path: `public/images/share-${lang}.jpg`, type: "jpeg", quality: 90 });
	}
	await browser.close();
	writeFileSync("src/data/share-stamps.json", `${JSON.stringify(shareStamps(), null, "\t")}\n`);
}
