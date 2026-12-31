import { Button, Container, EmptyState } from "@jotis-me/react";
import { PageControls } from "@/components/page-controls";
import { SiteFooter } from "@/components/site-footer";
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
		<div className="flex min-h-dvh flex-col">
			{/* Next leaves out `generateMetadata` when the proxy sets the 404; React moves this one to <head> */}
			<title>{`${t.title} - jotis.me`}</title>
			<main id="content" className="flex-1">
				<Container className="flex flex-col gap-12 pt-6 pb-24">
					<div className="flex justify-end">
						<PageControls lang={lang} />
					</div>
					<EmptyState
						size="lg"
						headingLevel={1}
						title={t.title}
						description={t.description}
						actions={<Button href={localizedPath(lang, "/")}>{t.action}</Button>}
					/>
				</Container>
			</main>
			<SiteFooter lang={lang} />
		</div>
	);
}
