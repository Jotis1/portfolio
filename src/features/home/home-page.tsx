import underline from "@jotis-me/assets/hand-drawn/underline-01.svg";
import { BackgroundPattern, Button, Container, Tabs } from "@jotis-me/react";
import { Mail01 } from "@untitledui/icons";
import Image from "next/image";
import { Brand } from "@/components/brand";
import { PageControls } from "@/components/page-controls";
import { SiteFooter } from "@/components/site-footer";
import { type Face, SECURITY_VIEW, TOOLS } from "@/data/faces";
import { ICONS } from "@/data/icons";
import { JOBS } from "@/data/jobs";
import { yearOf } from "@/lib/dates";
import { type Lang, localizedPath } from "@/lib/lang";
import { fill, messagesFor } from "@/lib/messages";
import { CONTACT } from "@/lib/site";
import { DevFace } from "./dev-face";
import { HeroChat } from "./hero-chat";
import { Band, Milestones, Section, Tools } from "./section";
import { SecurityFace } from "./security-face";
import { Stroke } from "./stroke";

/** The whole site in one page: who Jotis is, one of his two jobs at a time, and what both share. */
export function HomePage({ lang, face }: { lang: Lang; face: Face }) {
	const { home: t, contact } = messagesFor(lang);
	const home = localizedPath(lang, "/");
	const query = face === "security" ? `?view=${SECURITY_VIEW}` : "";
	return (
		<>
			<main id="content">
				<section className="relative isolate overflow-hidden">
					{face === "dev" ? (
						<BackgroundPattern pattern="grid-check" className="-z-10" />
					) : (
						// To the side, so that the circles do not cross the text
						<div className="absolute inset-y-0 right-0 left-1/2 -z-10">
							<BackgroundPattern pattern="circles" />
						</div>
					)}
					<Container className="flex flex-col gap-12 pt-6 pb-14">
						<div className="flex items-center justify-between">
							<Brand lang={lang} />
							<PageControls lang={lang} query={query} />
						</div>
						<div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 pt-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
							<div className="flex max-w-paragraph flex-col items-start gap-6">
								<div className="flex flex-col gap-2 text-primary">
									<h1 className="text-balance font-display text-display-lg font-semibold lg:text-display-xl">
										<span className="block">{t.heading}</span>
										<span className="block">{t.claim}</span>
									</h1>
									<Stroke drawing={underline} className="w-40" />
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
								<div className="flex flex-wrap items-center gap-x-5 gap-y-3">
									<Button
										hierarchy="secondary"
										size="md"
										iconLeading={Mail01}
										href={`mailto:${CONTACT.email}`}
									>
										{contact.write}
									</Button>
									<Button hierarchy="link-gray" size="md" href={CONTACT.github}>
										GitHub
									</Button>
									<Button hierarchy="link-gray" size="md" href={CONTACT.linkedin}>
										LinkedIn
									</Button>
								</div>
							</div>
							<HeroChat texts={t.chat} face={face} />
						</div>
					</Container>
				</section>

				<div data-face={face}>
					{face === "dev" ? <DevFace texts={t.dev} /> : <SecurityFace texts={t.security} />}
					<Section heading={t.tools}>
						<Tools
							names={TOOLS[face].map((name) => (typeof name === "string" ? name : name[lang]))}
						/>
					</Section>
				</div>

				<Section heading={t.experience.heading}>
					<Milestones
						icons={ICONS.jobs}
						items={JOBS.map((job) => ({
							title: job.role[lang],
							place: job.company,
							detail: job.to
								? fill(t.experience.range, { from: yearOf(job.from), to: yearOf(job.to) })
								: fill(t.experience.since, { year: yearOf(job.from) }),
							now: !job.to,
						}))}
					/>
				</Section>

				<Section heading={t.education.heading}>
					<Milestones icons={ICONS.education} items={t.education.items} />
				</Section>

				<Band>
					<div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between lg:gap-16">
						<div className="flex max-w-paragraph flex-col gap-4">
							<h2 className="font-display text-display-sm font-semibold">{t.about.heading}</h2>
							{t.about.text.map((paragraph) => (
								<p key={paragraph} className="text-pretty text-lg text-tertiary">
									{paragraph}
								</p>
							))}
						</div>
						<div className="relative w-full max-w-90 shrink-0 overflow-hidden rounded-2xl md:w-72 lg:w-90">
							<Image
								src="/images/jotis.jpg"
								alt={t.about.photo}
								width={1200}
								height={1600}
								sizes="360px"
							/>
							<span className="absolute inset-0 rounded-2xl border border-alpha-black-10" />
						</div>
					</div>
				</Band>
			</main>
			<SiteFooter lang={lang} />
		</>
	);
}
