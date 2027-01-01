import type { Localized } from "@/lib/lang";

/** Year and month, `2024-09`: a `Date` would read it in the time zone of whoever looks. */
export type Month = `${number}-${number}`;

export interface Job {
	company: string;
	role: Localized;
	from: Month;
	/** Without it, it is the current job. */
	to?: Month;
}

/** Newest first. */
export const JOBS: readonly [Job, ...Job[]] = [
	{
		company: "Becall",
		role: {
			es: "Cybersecurity Team Lead Spain y desarrollador sénior",
			en: "Cybersecurity Team Lead Spain and senior developer",
		},
		from: "2024-09",
	},
	{
		company: "Becall",
		role: { es: "Desarrollador full-stack júnior", en: "Junior full-stack developer" },
		from: "2023-09",
		to: "2024-09",
	},
];
