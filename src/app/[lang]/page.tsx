import type { Metadata } from "next";
import { faceOf } from "@/data/faces";
import { HomePage } from "@/features/home/home-page";
import { messagesFor } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { type LangParams, pageLang } from "@/lib/page-lang";

interface PageProps extends LangParams {
	searchParams: Promise<{ view?: string | string[] }>;
}

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
	const lang = await pageLang(params);
	const t = messagesFor(lang).home;
	return pageMetadata(lang, "/", t.title, t.description);
}

export default async function Page({ params, searchParams }: PageProps) {
	const { view } = await searchParams;
	return <HomePage lang={await pageLang(params)} face={faceOf(view)} />;
}
