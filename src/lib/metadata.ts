import type { Metadata } from "next";
import { type Lang, localizedPath } from "./lang";
import type { SitePath } from "./site";

/** Title, description, canonical address and versions of a page (SEO-001, SEO-002, LOC-005). */
export function pageMetadata(lang: Lang, path: SitePath, title: string, description: string): Metadata {
	const url = localizedPath(lang, path);
	return {
		title,
		description,
		alternates: {
			canonical: url,
			languages: { es: path, en: localizedPath("en", path), "x-default": path },
		},
		openGraph: {
			title,
			description,
			url,
			siteName: "jotis.me",
			locale: lang === "es" ? "es_ES" : "en_GB",
			type: "website",
			images: [{ url: "/images/og.png", width: 1200, height: 630 }],
		},
		twitter: { card: "summary_large_image", title, description, images: ["/images/og.png"] },
	};
}
