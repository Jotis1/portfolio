import type { MetadataRoute } from "next";
import { LANGS, localizedPath } from "@/lib/lang";
import { PATHS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return PATHS.flatMap((path) => {
		const [es, en] = LANGS.map((lang) => new URL(localizedPath(lang, path), SITE_URL).href);
		return [es, en].map((url) => ({ url: url ?? "", alternates: { languages: { es, en } } }));
	});
}
