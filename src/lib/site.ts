/** Where the site is published. Vercel redirects the bare domain to `www`. */
export const SITE_URL = new URL("https://www.jotis.me");

/** How to reach Jotis: the home page and the footer show the same. */
export const CONTACT = {
	email: "business@jotis.me",
	github: "https://github.com/jotis1",
	linkedin: "https://www.linkedin.com/in/jotis-cuellar",
} as const;

/** Every indexable page, as its Spanish path. */
export const PATHS = ["/", "/apps", "/experience"] as const;

export type SitePath = (typeof PATHS)[number];
