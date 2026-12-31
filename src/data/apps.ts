/** The apps the home page shows. Their texts are in the catalogues, by `id`. */
export interface App {
	id: "regula" | "iter" | "scaena" | "ornatus" | "licences" | "mandatum";
	/** Its public address. Without it, the app cannot be visited. */
	href?: `https://${string}`;
	/** How the home page shows it: a screenshot of `scripts/capture-apps.ts`, or a piece of its own. */
	shown: "capture" | "live" | "scene" | "terminal";
	/** Its icon, if it is an app of the suite (BRA-002). */
	icon?: "regula" | "iter" | "scaena" | "ornatus";
}

export const APPS: readonly App[] = [
	{ id: "regula", href: "https://regula.jotis.me", shown: "live", icon: "regula" },
	{ id: "iter", href: "https://iter.jotis.me", shown: "capture", icon: "iter" },
	{ id: "scaena", href: "https://scaena.jotis.me", shown: "scene", icon: "scaena" },
	{ id: "ornatus", href: "https://ornatus.jotis.me", shown: "capture", icon: "ornatus" },
	{ id: "licences", href: "https://velacyl-licencias.vercel.app", shown: "capture" },
	{ id: "mandatum", shown: "terminal" },
];
