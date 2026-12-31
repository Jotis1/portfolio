import type { Metadata } from "next";
import { AppList } from "@/components/app-list";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { messagesFor } from "@/lib/messages";
import { pageMetadata } from "@/lib/metadata";
import { type LangParams, pageLang } from "@/lib/page-lang";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
	const lang = await pageLang(params);
	const t = messagesFor(lang).apps;
	return pageMetadata(lang, "/apps", t.title, t.description);
}

export default async function Page({ params }: LangParams) {
	const lang = await pageLang(params);
	const t = messagesFor(lang).apps;
	return (
		<PageShell lang={lang} path="/apps">
			<PageIntro heading={t.heading} text={t.intro}>
				<AppList lang={lang} showOpen />
			</PageIntro>
		</PageShell>
	);
}
