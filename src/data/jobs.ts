import type { Localized } from "@/lib/lang";

/** Year and month, `2024-09`: a `Date` would read it in the time zone of whoever looks. */
export type Month = `${number}-${number}`;

export interface Job {
	company: string;
	role: Localized;
	description: Localized;
	from: Month;
	/** Without it, it is the current job. */
	to?: Month;
}

/** Newest first. */
export const JOBS: readonly [Job, Job, ...Job[]] = [
	{
		company: "Becall",
		role: {
			es: "Jefe de ciberseguridad en España y desarrollador sénior",
			en: "Head of Cybersecurity in Spain and Senior Software Developer",
		},
		description: {
			es: "Dirijo la estrategia de ciberseguridad y el desarrollo seguro: reducción de riesgos, respuesta a incidentes con Wazuh y cumplimiento del RGPD, NIS2 y el ENS.",
			en: "I lead cybersecurity strategy and secure development: risk mitigation, incident response with Wazuh, and GDPR, NIS2 and ENS compliance.",
		},
		from: "2024-09",
	},
	{
		company: "Becall",
		role: { es: "Desarrollador de software júnior", en: "Junior Software Developer" },
		description: {
			es: "Desarrollé aplicaciones multiplataforma y llevé la aplicación móvil con la que ficha la plantilla.",
			en: "I built cross-platform apps and looked after the mobile app staff use to clock in and out.",
		},
		from: "2023-09",
		to: "2024-09",
	},
];
