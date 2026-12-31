import type { Month } from "@/data/jobs";

/** The year of a month, as it is written. */
export const yearOf = (month: Month): string => month.slice(0, 4);

/** Whole years since the first day of a month. */
export function yearsSince(month: Month, today = new Date()): number {
	const [year = 0, monthNumber = 1] = month.split("-").map(Number);
	const years = today.getUTCFullYear() - year - (today.getUTCMonth() + 1 < monthNumber ? 1 : 0);
	return Math.max(0, years);
}
