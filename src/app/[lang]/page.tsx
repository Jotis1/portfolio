import type { Metadata } from "next";
import { HomePage } from "@/features/home/home-page";
import { messagesFor } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { type LangParams, pageLang } from "@/lib/page-lang";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
	const lang = await pageLang(params);
	const t = messagesFor(lang).home;
	return pageMetadata(lang, "/", t.title, t.description);
}

export default async function Page({ params }: LangParams) {
	return <HomePage lang={await pageLang(params)} />;
}
