import { Button, Container, EmptyState } from "@jotis-me/react";
import { PageShell } from "@/components/page-shell";
import { localizedPath } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { type LangParams, pageLang } from "@/lib/page-lang";

/**
 * Any other address. The 404 status comes from `proxy.ts`: with `notFound()`, under a root layout with a dynamic
 * segment, Next sends an empty page that only fills in the browser, without the theme or the language.
 */
export default async function Page({ params }: LangParams) {
	const lang = await pageLang(params);
	const t = messagesFor(lang).notFound;
	return (
		<PageShell lang={lang}>
			{/* Next leaves out `generateMetadata` when the proxy sets the 404; React moves this one to <head> */}
			<title>{`${t.title} - jotis.me`}</title>
			<Container className="py-24">
				<EmptyState
					size="lg"
					headingLevel={1}
					title={t.title}
					description={t.description}
					actions={<Button href={localizedPath(lang, "/")}>{t.action}</Button>}
				/>
			</Container>
		</PageShell>
	);
}
