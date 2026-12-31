import type { Job, Month } from "@/data/jobs";
import type { Lang } from "./lang";

const LOCALES: Record<Lang, string> = { es: "es-ES", en: "en-GB" };

/** «septiembre de 2024», the same in every time zone. */
export function formatMonth(month: Month, lang: Lang): string {
	return new Intl.DateTimeFormat(LOCALES[lang], { month: "long", year: "numeric", timeZone: "UTC" }).format(
		new Date(`${month}-01T00:00:00Z`),
	);
}

/** From when to when, with `present` as the end of the current job. */
export function formatPeriod({ from, to }: Pick<Job, "from" | "to">, lang: Lang, present: string): string {
	return `${formatMonth(from, lang)} - ${to ? formatMonth(to, lang) : present}`;
}
