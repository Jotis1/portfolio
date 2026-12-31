import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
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
	const lang = await pageLang(params);
	return (
		<PageShell lang={lang} path="/">
			<HomePage lang={lang} />
		</PageShell>
	);
}
