import { Button, Footer, HeaderNav } from "@jotis-me/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { type Lang, localizedPath, otherLang } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { CONTACT, type SitePath } from "@/lib/site";
import { ThemeMenu } from "./theme-menu";

interface PageShellProps {
	lang: Lang;
	/** The page, as its Spanish path. A page that does not exist has none. */
	path?: SitePath;
	children: ReactNode;
}

function Brand({ lang }: { lang: Lang }) {
	return (
		<Link
			href={localizedPath(lang, "/")}
			className="rounded-md font-display text-display-xs font-bold text-primary focus-visible:shadow-focus-ring focus-visible:outline-none"
		>
			jotis.me
		</Link>
	);
}

/** The header, the content and the footer of every page. */
export function PageShell({ lang, path, children }: PageShellProps) {
	const t = messagesFor(lang);
	const other = otherLang(lang);
	return (
		<div className="flex min-h-dvh flex-col">
			<HeaderNav
				brand={<Brand lang={lang} />}
				items={[
					{ label: t.nav.apps, href: localizedPath(lang, "/apps"), current: path === "/apps" },
					{
						label: t.nav.experience,
						href: localizedPath(lang, "/experience"),
						current: path === "/experience",
					},
				]}
				mobileActions
				actions={
					<>
						<Button
							hierarchy="tertiary"
							size="sm"
							href={localizedPath(other, path ?? "/")}
							hrefLang={other}
							lang={other}
						>
							{t.language.label}
						</Button>
						<ThemeMenu texts={t.theme} />
					</>
				}
			/>
			<main id="content" className="flex-1">
				{children}
			</main>
			<Footer
				variant="compact-links"
				brand={<Brand lang={lang} />}
				links={[
					{ label: t.contact.email, href: `mailto:${CONTACT.email}` },
					{ label: "GitHub", href: CONTACT.github },
					{ label: "LinkedIn", href: CONTACT.linkedin },
				]}
			/>
		</div>
	);
}
