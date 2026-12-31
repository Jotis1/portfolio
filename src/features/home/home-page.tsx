import { Button, Container } from "@jotis-me/react";
import { ArrowRight, Mail01 } from "@untitledui/icons";
import Image from "next/image";
import { AppList } from "@/components/app-list";
import { JOBS } from "@/data/jobs";
import { formatPeriod } from "@/lib/dates";
import { type Lang, localizedPath } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { CONTACT } from "@/lib/site";

/** Whoever comes in wants to know who Jotis is and what he has built: both are in the first screen (CPS-001). */
export function HomePage({ lang }: { lang: Lang }) {
	const messages = messagesFor(lang);
	const t = messages.home;
	const [job] = JOBS;
	return (
		<>
			<Container className="flex flex-col-reverse gap-8 pt-8 pb-12 md:flex-row md:items-center md:justify-between lg:gap-16 lg:pt-12">
				<div className="flex flex-col gap-6">
					<h1 className="max-w-3xl text-balance font-display text-display-md font-semibold text-primary lg:text-display-xl">
						{t.heading}
					</h1>
					<p className="max-w-xl text-pretty text-lg text-tertiary lg:text-xl">{t.intro}</p>
					<div className="flex flex-wrap gap-3">
						<Button size="xl" href={localizedPath(lang, "/apps")}>
							{t.seeApps}
						</Button>
						<Button
							size="xl"
							hierarchy="secondary"
							iconLeading={Mail01}
							href={`mailto:${CONTACT.email}`}
						>
							{t.write}
						</Button>
					</div>
				</div>
				<div className="relative w-28 shrink-0 overflow-hidden rounded-2xl md:w-64 lg:w-72">
					<Image
						src="/images/jotis.jpg"
						alt={t.photo}
						width={880}
						height={1100}
						sizes="(min-width: 1024px) 288px, (min-width: 768px) 256px, 112px"
						preload
					/>
					<span className="absolute inset-0 rounded-2xl border border-alpha-black-10" />
				</div>
			</Container>

			<Container as="section" aria-labelledby="apps" className="flex flex-col gap-6 pb-16 lg:pb-24">
				<h2 id="apps" className="font-display text-display-xs font-semibold text-primary">
					{t.appsHeading}
				</h2>
				<AppList lang={lang} />
			</Container>

			<div className="bg-secondary">
				<Container className="grid gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
					<section aria-labelledby="now" className="flex flex-col items-start gap-4">
						<h2 id="now" className="font-display text-display-xs font-semibold text-primary">
							{t.nowHeading}
						</h2>
						<div className="flex flex-col gap-1">
							<p className="text-pretty text-lg font-semibold text-primary">{job.role[lang]}</p>
							<p className="text-md text-tertiary">
								{job.company}, {formatPeriod(job, lang, messages.experience.present)}
							</p>
						</div>
						<Button
							hierarchy="link-color"
							size="lg"
							iconTrailing={ArrowRight}
							href={localizedPath(lang, "/experience")}
						>
							{t.seeExperience}
						</Button>
					</section>
					<section aria-labelledby="about" className="flex flex-col gap-4">
						<h2 id="about" className="font-display text-display-xs font-semibold text-primary">
							{t.aboutHeading}
						</h2>
						<p className="max-w-paragraph text-pretty text-lg text-tertiary">{t.about}</p>
					</section>
				</Container>
			</div>

			<Container
				as="section"
				aria-labelledby="contact"
				className="flex flex-col items-start gap-6 py-16 lg:py-24"
			>
				<div className="flex flex-col gap-2">
					<h2 id="contact" className="font-display text-display-md font-semibold text-primary">
						{t.contactHeading}
					</h2>
					<p className="text-lg text-tertiary">{t.contactText}</p>
				</div>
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
					<Button size="lg" hierarchy="secondary" href={CONTACT.linkedin}>
						LinkedIn
					</Button>
				</div>
			</Container>
		</>
	);
}
