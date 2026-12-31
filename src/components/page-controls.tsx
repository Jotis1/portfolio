import { Button } from "@jotis-me/react";
import { type Lang, localizedPath, otherLang } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import type { SitePath } from "@/lib/site";
import { ThemeMenu } from "./theme-menu";

/** The other language and the theme. The site has no header, so they sit in a corner of each page. */
export function PageControls({ lang, path = "/" }: { lang: Lang; path?: SitePath }) {
	const t = messagesFor(lang);
	const other = otherLang(lang);
	return (
		<div className="flex items-center gap-1">
			<Button
				hierarchy="tertiary"
				size="sm"
				href={localizedPath(other, path)}
				hrefLang={other}
				lang={other}
			>
				{t.language.label}
			</Button>
			<ThemeMenu texts={t.theme} />
		</div>
	);
}
