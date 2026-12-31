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

/** The year of a month, as it is written. */
export const yearOf = (month: Month): string => month.slice(0, 4);

/** Whole years since the first day of a month. */
export function yearsSince(month: Month, today = new Date()): number {
	const [year = 0, monthNumber = 1] = month.split("-").map(Number);
	const years = today.getUTCFullYear() - year - (today.getUTCMonth() + 1 < monthNumber ? 1 : 0);
	return Math.max(0, years);
}
