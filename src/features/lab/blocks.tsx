import { AppIcon, Badge, Button, CheckItem, Container, LinkCard, Tabs, Terminal } from "@jotis-me/react";
import { ArrowRight, Mail01 } from "@untitledui/icons";
import type { ReactNode } from "react";
import { APPS } from "@/data/apps";
import { CONTACT } from "@/lib/site";
import { AppCapture } from "./app-capture";

export type Mode = "dev" | "security";

/** The colour of the security mode; development keeps the indigo of Regula. */
export const SECURITY_COLOR = "#047857";

// shortcut: the lab is only in Spanish, move the texts to `src/data/messages` when one option is chosen
export const TEXTS = {
	dev: {
		name: "Desarrollo",
		heading: "Soy Jotis. Construyo aplicaciones.",
		intro: "Desarrollador sénior en Becall. En mi tiempo libre hago mis propias aplicaciones, con un sistema de diseño que también es mío.",
		action: "Ver las aplicaciones",
		skillsHeading: "Lo que sé hacer",
		skills: [
			{
				title: "Frontend",
				text: "Interfaces accesibles y rápidas.",
				tools: "TypeScript, React, Next.js, Astro, Tailwind",
			},
			{
				title: "Backend",
				text: "APIs, datos y autenticación.",
				tools: "Node.js, Bun, Express, Firebase",
			},
			{ title: "Diseño", text: "Del boceto al sistema de diseño.", tools: "Figma, Regula" },
			{
				title: "Servidores",
				text: "Los monto y los mantengo yo.",
				tools: "Linux, Plesk, GitLab, Vercel",
			},
		],
		story: "Empecé con 15 años haciendo bots de Discord. Después vinieron las webs, mis propios servidores y, en 2023, Becall, donde entré de júnior y pasé a sénior en un año.",
	},
	security: {
		name: "Ciberseguridad",
		heading: "Soy Jotis. Protejo sistemas.",
		intro: "Jefe de ciberseguridad de Becall en España. Vengo del desarrollo, así que sé cómo se rompe lo que se construye.",
		action: "Ver qué hago",
		skillsHeading: "Lo que hago",
		skills: [
			{ title: "Respuesta a incidentes", text: "Detectar, contener y aprender.", tools: "Wazuh, SIEM" },
			{ title: "Cumplimiento", text: "Que la norma se cumpla de verdad.", tools: "RGPD, NIS2, ENS" },
			{
				title: "Desarrollo seguro",
				text: "La seguridad se revisa antes de publicar.",
				tools: "CSP, revisión de código, dependencias",
			},
			{
				title: "Reducción de riesgos",
				text: "Primero lo que más daño puede hacer.",
				tools: "Análisis de riesgos, bastionado",
			},
		],
		story: "Entré en Becall como desarrollador. Con el máster de ciberseguridad vi con otros ojos lo que yo mismo había hecho, y cerré una aplicación mía porque se podía usar para hacer daño. Hoy llevo la ciberseguridad en España.",
	},
} as const;

/** In security, the headings are in the fixed-width letter. */
export const headingFont = (mode: Mode) =>
	mode === "security" ? "font-mono tracking-tight" : "font-display";

export function ModeSwitch({ mode, base, className }: { mode: Mode; base: string; className?: string }) {
	return (
		<Tabs
			aria-label="Modo de la página"
			variant="button-border"
			size="md"
			value={mode}
			className={className}
			items={[
				{ id: "dev", label: TEXTS.dev.name, href: base },
				{ id: "security", label: TEXTS.security.name, href: `${base}?mode=security` },
			]}
		/>
	);
}

export function HeroText({ mode, children }: { mode: Mode; children?: ReactNode }) {
	const t = TEXTS[mode];
	return (
		<div className="flex flex-col items-start gap-6">
			{children}
			<h1
				className={`max-w-3xl text-balance text-display-md font-semibold text-primary lg:text-display-xl ${headingFont(mode)}`}
			>
				{t.heading}
			</h1>
			<p className="max-w-xl text-pretty text-lg text-tertiary lg:text-xl">{t.intro}</p>
			<div className="flex flex-wrap gap-3">
				<Button size="xl" href="#main">
					{t.action}
				</Button>
				<Button size="xl" hierarchy="secondary" iconLeading={Mail01} href={`mailto:${CONTACT.email}`}>
					Escríbeme
				</Button>
			</div>
		</div>
	);
}

/** The apps, each with a recording of itself that plays on hover. */
export function Apps({ apps = APPS }: { apps?: typeof APPS }) {
	return (
		<ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{apps.map((app) => (
				<LinkCard
					key={app.id}
					as="li"
					href={app.url ?? "#"}
					title={
						<span className="mb-2 flex items-center gap-3">
							<AppIcon app={app.id} size={32} label="" />
							{app.name}
						</span>
					}
					description={app.description.es}
					preview={
						<AppCapture
							id={app.id}
							className="aspect-16/10 w-full border-b border-secondary object-cover"
						/>
					}
				/>
			))}
		</ul>
	);
}

/** What this very site does, which anyone can check. */
export function Proof() {
	return (
		<Terminal
			title="jotis.me"
			lines={[
				{ command: "curl -I https://www.jotis.me" },
				{ success: "content-security-policy: script-src 'nonce-…' 'strict-dynamic'" },
				{ success: "strict-transport-security: max-age=63072000; preload" },
				{ success: "x-content-type-options: nosniff" },
				{ success: "frame-ancestors 'none'" },
				{ info: "Compruébalo: son las cabeceras de esta web." },
			]}
		/>
	);
}

export function Skills({ mode }: { mode: Mode }) {
	const t = TEXTS[mode];
	return (
		<section aria-labelledby="skills" className="flex flex-col gap-8">
			<h2 id="skills" className={`text-display-sm font-semibold text-primary ${headingFont(mode)}`}>
				{t.skillsHeading}
			</h2>
			<ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
				{t.skills.map((skill) => (
					<li key={skill.title} className="flex flex-col gap-2 border-t border-primary pt-4">
						<h3 className="text-lg font-semibold text-primary">{skill.title}</h3>
						<p className="text-md text-tertiary">{skill.text}</p>
						<p className="font-mono text-sm text-secondary">{skill.tools}</p>
					</li>
				))}
			</ul>
		</section>
	);
}

/** The story in four lines; the whole one will have its own page. */
export function Summary({ mode }: { mode: Mode }) {
	return (
		<section aria-labelledby="story" className="flex flex-col items-start gap-4">
			<h2 id="story" className={`text-display-sm font-semibold text-primary ${headingFont(mode)}`}>
				Cómo he llegado hasta aquí
			</h2>
			<p className="max-w-paragraph text-pretty text-lg text-tertiary">{TEXTS[mode].story}</p>
			<Button hierarchy="link-color" size="lg" iconTrailing={ArrowRight} href="/">
				Leer la historia entera
			</Button>
		</section>
	);
}

/** What comes under the first screen, the same in the three options so that only the first screen is compared. */
export function Rest({ mode, lead }: { mode: Mode; lead?: ReactNode }) {
	return (
		<>
			<Container id="main" className="flex scroll-mt-8 flex-col gap-16 py-16 lg:gap-24 lg:py-24">
				{lead}
				<Skills mode={mode} />
			</Container>
			<div className="bg-secondary">
				<Container className="grid gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
					<Summary mode={mode} />
					<section aria-labelledby="contact" className="flex flex-col items-start gap-4">
						<h2
							id="contact"
							className={`text-display-sm font-semibold text-primary ${headingFont(mode)}`}
						>
							¿Hablamos?
						</h2>
						<p className="text-lg text-tertiary">
							Escríbeme si quieres comentar algo de lo que has visto.
						</p>
						<div className="flex flex-wrap gap-3">
							<Button
								size="lg"
								hierarchy="secondary"
								iconLeading={Mail01}
								href={`mailto:${CONTACT.email}`}
							>
								{CONTACT.email}
							</Button>
							<Button size="lg" hierarchy="secondary" href={CONTACT.github}>
								GitHub
							</Button>
						</div>
					</section>
				</Container>
			</div>
		</>
	);
}

export function AppsSection({ mode }: { mode: Mode }) {
	return (
		<section aria-labelledby="apps" className="flex flex-col gap-8">
			<div className="flex flex-wrap items-center gap-3">
				<h2 id="apps" className={`text-display-sm font-semibold text-primary ${headingFont(mode)}`}>
					Mis aplicaciones
				</h2>
				<Badge color="brand">Pasa el ratón para verlas en marcha</Badge>
			</div>
			<Apps />
		</section>
	);
}

export function ProofSection({ mode }: { mode: Mode }) {
	return (
		<section aria-labelledby="proof" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
			<div className="flex flex-col gap-4">
				<h2 id="proof" className={`text-display-sm font-semibold text-primary ${headingFont(mode)}`}>
					Empiezo por mi casa
				</h2>
				<p className="max-w-paragraph text-pretty text-lg text-tertiary">
					Esta web aplica lo que pido a los demás. No hace falta que me creas: las cabeceras están a
					una orden de distancia.
				</p>
				<ul className="flex flex-col gap-3">
					<CheckItem>Ningún script se ejecuta sin su permiso de un solo uso</CheckItem>
					<CheckItem>No se puede incrustar en otra página</CheckItem>
					<CheckItem>Sin rastreadores ni galletas</CheckItem>
				</ul>
			</div>
			<Proof />
		</section>
	);
}
