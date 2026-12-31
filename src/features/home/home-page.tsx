import underline from "@jotis-me/assets/hand-drawn/underline-01.svg";
import { BackgroundPattern, Container, Tabs } from "@jotis-me/react";
import Image from "next/image";
import { Brand } from "@/components/brand";
import { PageControls } from "@/components/page-controls";
import { SiteFooter } from "@/components/site-footer";
import { type Face, SECURITY_VIEW, TOOLS } from "@/data/faces";
import { JOBS } from "@/data/jobs";
import { yearOf } from "@/lib/dates";
import { type Lang, localizedPath } from "@/lib/lang";
import { fill, messagesFor } from "@/lib/messages";
import { DevFace } from "./dev-face";
import { Section, Tools } from "./section";
import { SecurityFace } from "./security-face";
import { Stroke } from "./stroke";

/** The whole site in one page: who Jotis is, one of his two jobs at a time, and what both share. */
export function HomePage({ lang, face }: { lang: Lang; face: Face }) {
	const t = messagesFor(lang).home;
	const home = localizedPath(lang, "/");
	const query = face === "security" ? `?view=${SECURITY_VIEW}` : "";
	return (
		<>
			<main id="content">
				<section className="relative isolate overflow-hidden">
					{face === "dev" && <BackgroundPattern pattern="grid-check" className="-z-10" />}
					<Container className="flex flex-col gap-12 pt-6 pb-10">
						<div className="flex items-center justify-between">
							<Brand lang={lang} />
							<PageControls lang={lang} query={query} />
						</div>
						<div className="flex max-w-paragraph flex-col items-start gap-6 pt-8">
							<div className="flex flex-col gap-2 text-primary">
								<h1 className="text-balance font-display text-display-lg font-semibold lg:text-display-xl">
									{t.heading}
								</h1>
								{/* It keeps its place on the security side, so that nothing below moves (CPS-010) */}
								<Stroke
									drawing={underline}
									className={face === "dev" ? "w-40" : "invisible w-40"}
								/>
							</div>
							<p className="text-pretty text-xl text-tertiary">{t.intro}</p>
							<Tabs
								aria-label={t.faces.label}
								variant="button-border"
								size="md"
								value={face}
								items={[
									{ id: "dev", label: t.faces.dev, href: home },
									{
										id: "security",
										label: t.faces.security,
										href: `${home}?view=${SECURITY_VIEW}`,
									},
								]}
							/>
							<p className="text-pretty font-display text-display-xs text-primary">
								{t[face].phrase}
							</p>
						</div>
					</Container>
				</section>

				<div data-face={face}>
					{face === "dev" ? <DevFace texts={t.dev} /> : <SecurityFace texts={t.security} />}
					<Section heading={t.tools}>
						<Tools names={TOOLS[face]} />
					</Section>
				</div>

				<Section heading={t.experience.heading}>
					<ol className="flex flex-col gap-4">
						{JOBS.map((job) => (
							<li
								key={job.from}
								className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6"
							>
								<p className="w-40 shrink-0 text-sm text-tertiary">
									{job.to
										? fill(t.experience.range, {
												from: yearOf(job.from),
												to: yearOf(job.to),
											})
										: fill(t.experience.since, { year: yearOf(job.from) })}
								</p>
								<div>
									<h3 className="text-md font-semibold text-primary">{job.role[lang]}</h3>
									<p className="text-md text-tertiary">{job.company}</p>
								</div>
							</li>
						))}
					</ol>
				</Section>

				<Section heading={t.education.heading}>
					<ul className="flex flex-col gap-4">
						{t.education.items.map((item) => (
							<li key={item.title}>
								<h3 className="text-md font-semibold text-primary">{item.title}</h3>
								{item.place && <p className="text-md text-tertiary">{item.place}</p>}
							</li>
						))}
					</ul>
				</Section>

				<Section heading={t.about.heading}>
					<div className="flex flex-col gap-8 md:flex-row md:items-start">
						<div className="prose">
							{t.about.text.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
						<div className="relative w-56 shrink-0 overflow-hidden rounded-2xl">
							<Image
								src="/images/jotis.jpg"
								alt={t.about.photo}
								width={1200}
								height={1600}
								sizes="224px"
							/>
							<span className="absolute inset-0 rounded-2xl border border-alpha-black-10" />
						</div>
					</div>
				</Section>
			</main>
			<SiteFooter lang={lang} />
		</>
	);
}
