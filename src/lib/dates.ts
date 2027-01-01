import type { Month } from "@/data/jobs";

/** The year of a month, as it is written. */
export const yearOf = (month: Month): string => month.slice(0, 4);
