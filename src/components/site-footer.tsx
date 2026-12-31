import { Footer } from "@jotis-me/react";
import type { Lang } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { CONTACT } from "@/lib/site";
import { Brand } from "./brand";

export function SiteFooter({ lang }: { lang: Lang }) {
	return (
		<Footer
			variant="compact-links"
			brand={<Brand lang={lang} />}
			links={[
				{ label: "LinkedIn", href: CONTACT.linkedin },
				{ label: "GitHub", href: CONTACT.github },
				{ label: messagesFor(lang).contact.email, href: `mailto:${CONTACT.email}` },
			]}
		/>
	);
}
