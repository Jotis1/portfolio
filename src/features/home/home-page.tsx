import arrow from "@jotis-me/assets/hand-drawn/arrow-01.svg";
import underline from "@jotis-me/assets/hand-drawn/underline-01.svg";
import { SocialGithubLogoGray, SocialLinkedinLogo } from "@jotis-me/assets/logos";
import { BackgroundPattern, Badge, BadgeGroup, Button, Card, Container } from "@jotis-me/react";
import { Clock, ImageX } from "@untitledui/icons";
import Image from "next/image";
import { Brand } from "@/components/brand";
import { PageControls } from "@/components/page-controls";
import { SiteFooter } from "@/components/site-footer";
import { JOBS } from "@/data/jobs";
import { PROJECTS } from "@/data/projects";
import { SKILLS } from "@/data/skills";
import { yearOf, yearsSince } from "@/lib/dates";
import type { Lang } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { CONTACT } from "@/lib/site";
import { Section } from "./section";
import { SectionNav } from "./section-nav";
import { Stroke } from "./stroke";

/** The whole site in one page: who Jotis is, what he works with, where he has worked and what he has made. */
export function HomePage({ lang }: { lang: Lang }) {
	const messages = messagesFor(lang);
	const t = messages.home;
	const firstJob = JOBS.reduce((first, job) => (job.from < first.from ? job : first));
	const stats = [
		{ value: PROJECTS.length, label: t.stats.projects },
		{ value: yearsSince(firstJob.from), label: t.stats.years },
	];
	return (
		<>
			<aside className="fixed top-8 left-8 z-10 hidden flex-col items-start gap-6 xl:flex">
				<Brand lang={lang} />
				<SectionNav texts={t.nav} />
			</aside>
			<main id="content">
				<section className="relative isolate overflow-hidden">
					<BackgroundPattern pattern="grid-check" className="-z-10" />
					<Container className="flex flex-col items-center gap-12 pt-6 pb-16 lg:pb-24">
						<div className="flex w-full items-center justify-between xl:justify-end">
							<Brand lang={lang} className="xl:hidden" />
							<PageControls lang={lang} />
						</div>
						<div className="flex flex-col items-center gap-6 text-center">
							<BadgeGroup variant="modern" badge={t.news.badge}>
								{t.news.text}
							</BadgeGroup>
							<div className="flex flex-col items-center gap-3 text-primary">
								<Badge color="gray">{t.alias}</Badge>
								<h1 className="text-balance font-display text-display-md font-semibold lg:text-display-xl">
									{t.heading}
								</h1>
								<p className="font-display text-display-xs text-secondary">{t.intro}</p>
								<Stroke drawing={underline} className="w-40" />
							</div>
							<div className="flex items-center gap-4">
								<Button
									hierarchy="secondary"
									size="lg"
									href={CONTACT.github}
									label={messages.contact.github}
									iconOnly={<SocialGithubLogoGray size={24} className="text-fg-primary" />}
								/>
								<Button
									hierarchy="secondary"
									size="lg"
									href={CONTACT.linkedin}
									label={messages.contact.linkedin}
									iconOnly={<SocialLinkedinLogo size={24} />}
								/>
							</div>
						</div>
						<dl className="flex w-full flex-wrap justify-center gap-y-8">
							{stats.map((stat) => (
								<div
									key={stat.label}
									className="flex w-full max-w-3xs flex-col-reverse items-center gap-2"
								>
									<dt className="text-lg text-tertiary">{stat.label}</dt>
									<dd className="font-display text-display-xl font-semibold text-brand-tertiary_alt tabular-nums">
										{stat.value}
									</dd>
								</div>
							))}
						</dl>
					</Container>
				</section>

				<Section id="skills" heading={t.skillsHeading} text={t.skillsText} band>
					<ul className="flex max-w-4xl flex-wrap justify-center gap-3">
						{SKILLS.map((skill) => (
							<li key={skill}>
								<Badge variant="modern" size="lg" color="gray">
									{skill}
								</Badge>
							</li>
						))}
					</ul>
				</Section>

				<Section id="experience" heading={t.experienceHeading} text={t.experienceText}>
					<ol className="flex w-full max-w-lg flex-col">
						{JOBS.map((job, index) => (
							<li
								key={`${job.company}-${job.from}`}
								className="flex flex-col items-center after:h-16 after:border-l after:border-secondary last:after:hidden"
							>
								<Card as="article" className={index === 0 ? "w-full border-brand" : "w-full"}>
									<p className="text-sm font-semibold text-brand-secondary">
										{job.company}
									</p>
									<h3 className="text-md font-semibold text-primary">{job.role[lang]}</h3>
									<p className="mt-2 mb-5 text-md text-tertiary">{job.description[lang]}</p>
									<p className="flex items-center gap-1.5 text-sm font-semibold text-tertiary">
										<Clock aria-hidden="true" className="size-5 text-fg-quaternary" />
										{yearOf(job.from)} - {job.to ? yearOf(job.to) : t.present}
									</p>
								</Card>
							</li>
						))}
					</ol>
				</Section>

				<Section id="projects" heading={t.projectsHeading} text={t.projectsText} band>
					<ul className="grid w-full max-w-4xl gap-8 md:grid-cols-2">
						{PROJECTS.map((project) => (
							<Card
								key={project.name}
								as="li"
								className="overflow-hidden"
								header={
									<div className="relative flex aspect-video items-center justify-center border-b border-secondary bg-tertiary">
										{project.image ? (
											<Image
												src={project.image}
												alt=""
												fill
												sizes="(min-width: 768px) 432px, 100vw"
												className="object-cover"
											/>
										) : (
											<span className="flex items-center gap-2 text-sm text-tertiary">
												<ImageX
													aria-hidden="true"
													className="size-5 text-fg-quaternary"
												/>
												{t.noImage}
											</span>
										)}
									</div>
								}
							>
								<div className="flex flex-col gap-6">
									<div className="flex flex-col gap-2">
										<h3 className="text-lg font-semibold text-primary">{project.name}</h3>
										<p className="text-pretty text-md text-tertiary">
											{project.description[lang]}
										</p>
									</div>
									<ul className="flex flex-wrap gap-2">
										{project.skills.map((skill) => (
											<li key={skill}>
												<Badge variant="modern" color="gray">
													{skill}
												</Badge>
											</li>
										))}
									</ul>
								</div>
							</Card>
						))}
					</ul>
					<p className="flex items-center gap-3 text-primary">
						<Stroke drawing={arrow} className="w-12" />
						<Button hierarchy="link-color" size="lg" href={CONTACT.github}>
							{t.seeGithub}
						</Button>
					</p>
				</Section>

				<Section id="about" heading={t.aboutHeading} text={t.aboutText}>
					<div className="flex w-full max-w-3xl flex-col items-center gap-8 md:flex-row">
						<div className="prose">
							{t.about.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
						<div className="relative w-56 shrink-0 overflow-hidden rounded-2xl">
							<Image
								src="/images/jotis.jpg"
								alt={t.photo}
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
