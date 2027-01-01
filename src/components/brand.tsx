import Link from "next/link";
import { type Lang, localizedPath } from "@/lib/lang";

/** The name of the site, as every app of the suite writes it (BRA-001). */
export function Brand({ lang }: { lang: Lang }) {
	return (
		<Link
			href={localizedPath(lang, "/")}
			className="rounded-md font-display text-display-xs font-bold text-primary outline-none focus-visible:shadow-focus-ring"
		>
			jotis.me
		</Link>
	);
}
