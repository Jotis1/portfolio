import type { Localized } from "@/lib/lang";

interface AppBase {
	/** Its name in `AppIcon`, which brings its letters and its hue. */
	id: "regula" | "iter" | "scaena";
	name: string;
	description: Localized;
}

/** An app that can be opened has an address; one in development does not. */
export type App = AppBase &
	({ status: "open" | "private"; url: `https://${string}` } | { status: "building"; url?: undefined });

/** The catalogue of the hub, in the order it is shown. */
export const APPS: readonly App[] = [
	{
		id: "iter",
		name: "Iter",
		status: "open",
		url: "https://iter.jotis.me",
		description: {
			es: "Estudia haciendo, no releyendo: lecciones cortas con actividades.",
			en: "Study by doing, not rereading: short lessons with activities.",
		},
	},
	{
		id: "scaena",
		name: "Scaena",
		status: "open",
		url: "https://scaena.jotis.me",
		description: {
			es: "Mi canal de Twitch: la web, las alertas y las escenas del directo.",
			en: "My Twitch channel: its website, alerts and stream scenes.",
		},
	},
	{
		id: "regula",
		name: "Regula",
		status: "open",
		url: "https://regula.jotis.me",
		description: {
			es: "El sistema de diseño de todas ellas, también de esta web.",
			en: "The design system behind them all, this site included.",
		},
	},
];
