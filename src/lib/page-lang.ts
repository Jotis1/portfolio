import { notFound } from "next/navigation";
import { isLang, type Lang } from "./lang";

export interface LangParams {
	params: Promise<{ lang: string }>;
}

/** The language of the page, or a 404 if the segment is not one. */
export async function pageLang(params: LangParams["params"]): Promise<Lang> {
	const { lang } = await params;
	return isLang(lang) ? lang : notFound();
}
