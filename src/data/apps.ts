/** The apps the home page shows. Their texts are in the catalogues, by `id`. */
export interface App {
	id: "regula" | "iter" | "scaena" | "ornatus" | "licences" | "mandatum";
	/** Its public address. Without it, the app cannot be visited. */
	href?: `https://${string}`;
	/** It has screenshots in `public/images/apps`, taken by `scripts/capture-apps.ts`. */
	captured?: true;
}

export const APPS: readonly App[] = [
	{ id: "regula", href: "https://regula.jotis.me", captured: true },
	{ id: "iter", href: "https://iter.jotis.me", captured: true },
	{ id: "scaena", href: "https://scaena.jotis.me", captured: true },
	{ id: "ornatus", href: "https://ornatus.jotis.me" },
	{ id: "licences" },
	{ id: "mandatum" },
];
