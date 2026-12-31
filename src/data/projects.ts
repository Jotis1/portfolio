import type { Localized } from "@/lib/lang";

export interface Project {
	name: string;
	description: Localized;
	/** A picture in `public/images/projects`. Without it, the card says there is none. */
	image?: `/images/projects/${string}`;
	skills: readonly string[];
}

export const PROJECTS: readonly Project[] = [
	{
		name: "Byte & Slice",
		description: {
			es: "Un acortador de enlaces gratuito, sin límites y de código abierto, que no rastrea ni guarda registros ni usa cookies. Se monta en tu propio servidor con Docker en unos minutos.",
			en: "A free, unlimited, open-source link shortener with no tracking, no logs and no cookies. It runs on your own server with Docker in a few minutes.",
		},
		image: "/images/projects/byte-and-slice.png",
		skills: ["Tailwind CSS", "Next.js", "Bun"],
	},
	{
		name: "Becall App",
		description: {
			es: "Una aplicación móvil para que la plantilla de una empresa registre su horario, fiche a la entrada y a la salida y apunte sus descansos.",
			en: "A mobile app for the staff of a company to track their schedule, clock in and out and log their breaks.",
		},
		image: "/images/projects/becall-app.png",
		skills: ["Tailwind CSS", "Angular", "Android"],
	},
	{
		name: "Yorubot",
		description: { es: "Un bot de Discord.", en: "A Discord bot." },
		image: "/images/projects/yorubot.png",
		skills: ["TypeScript", "Bun"],
	},
	{
		name: "ScriptHub",
		description: {
			es: "Una aplicación web que sirve scripts de PowerShell de repositorios de GitLab como direcciones HTTP.",
			en: "A web app that serves PowerShell scripts from GitLab repositories as HTTP endpoints.",
		},
		skills: ["TypeScript", "Next.js", "Prisma"],
	},
];
