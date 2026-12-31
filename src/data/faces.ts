/** The two sides of the home page. `dev` is the one without a parameter in the address. */
export const FACES = ["dev", "security"] as const;

export type Face = (typeof FACES)[number];

/** The value of `?view=` for the side that needs one (LNG-004). */
export const SECURITY_VIEW = "security";

/** The side an address asks for: anything but `security` is `dev`. */
export const faceOf = (view: unknown): Face => (view === SECURITY_VIEW ? "security" : "dev");

/** What Jotis works with on each side. They are names: the same in every language. */
export const TOOLS: Record<Face, readonly string[]> = {
	dev: ["Next.js", "Astro", "React", "TypeScript", "Tailwind CSS", "Postgres", "Bun", "Docker"],
	security: [
		"CrowdStrike Falcon (EDR, SIEM, SOAR)",
		"Microsoft Entra ID",
		"Purview",
		"Active Directory",
		"FortiGate",
		"Qualys",
		"Cloudflare",
		"Linux",
		"PowerShell",
		"Python",
	],
};
