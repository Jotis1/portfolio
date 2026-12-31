import { PATHS } from "./site";

export const LANGS = ["es", "en"] as const;

export type Lang = (typeof LANGS)[number];

/** Spanish lives at the root, without a prefix (LOC-005). */
export const DEFAULT_LANG: Lang = "es";

/** A text in every language: leaving one out does not compile. */
export type Localized = Record<Lang, string>;

export const isLang = (value: unknown): value is Lang => LANGS.some((lang) => lang === value);

export const otherLang = (lang: Lang): Lang => (lang === "es" ? "en" : "es");

/** The public address of a path in a language: `/apps` is `/en/apps` in English. */
export function localizedPath(lang: Lang, path: string): string {
	if (lang === DEFAULT_LANG) return path;
	return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** What the proxy does with an address: go to its public form, or show the page of a language. */
export type Route = { redirect: string } | { rewrite: string; found: boolean };

export function routeFor(pathname: string): Route {
	if (pathname === "/es" || pathname.startsWith("/es/")) {
		// One slash only: `/es//evil.com` must not become an address of another site
		return { redirect: `/${pathname.slice(3).replace(/^\/+/, "")}` };
	}
	const english = pathname === "/en" || pathname.startsWith("/en/");
	const path = english ? pathname.slice(3) || "/" : pathname;
	return {
		rewrite: english ? pathname : `/es${path === "/" ? "" : path}`,
		// shortcut: the lab goes away with its route
		found: PATHS.some((known) => known === path) || /^\/lab\/[abc]$/.test(path),
	};
}
