import type { Localized } from "@/lib/lang";

/** The two sides of the home page. `dev` is the one without a parameter in the address. */
export const FACES = ["dev", "security"] as const;

export type Face = (typeof FACES)[number];

/** The value of `?view=` for the side that needs one (LNG-004). */
export const SECURITY_VIEW = "security";

/** The side an address asks for: anything but `security` is `dev`. */
export const faceOf = (view: unknown): Face => (view === SECURITY_VIEW ? "security" : "dev");

/**
 * What Jotis works with on each side. On the security one, the kind of tool and not its brand: the page also says
 * where he works, and the two together would tell an attacker what protects the company.
 */
export const TOOLS: Record<Face, readonly (string | Localized)[]> = {
	dev: ["Next.js", "Astro", "React", "TypeScript", "Tailwind CSS", "Postgres", "Bun", "Docker"],
	security: [
		{ es: "EDR, SIEM y SOAR", en: "EDR, SIEM and SOAR" },
		{ es: "Gestión de identidades", en: "Identity management" },
		{ es: "Prevención de fugas de datos", en: "Data loss prevention" },
		{ es: "Cortafuegos", en: "Firewalls" },
		{ es: "Escaneo de vulnerabilidades", en: "Vulnerability scanning" },
		"Linux",
		"PowerShell",
		"Python",
	],
};
