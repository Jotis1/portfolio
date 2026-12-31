import { AppIcon, Button, Container } from "@jotis-me/react";
import { Mail01 } from "@untitledui/icons";
import Image from "next/image";
import { AppList } from "@/components/app-list";
import { APPS } from "@/data/apps";
import { type Lang, localizedPath } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";
import { CONTACT } from "@/lib/site";
import { Story } from "./story";

/** Who Jotis is and the way into the apps are in the first screen (CPS-001); the story comes below. */
export function HomePage({ lang }: { lang: Lang }) {
	const t = messagesFor(lang).home;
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
					<ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
						{APPS.map(
							(app) =>
								app.url && (
									<li key={app.id}>
										<a
											href={app.url}
											className="flex items-center gap-2 rounded-sm text-md font-semibold text-secondary outline-none hover:underline focus-visible:shadow-focus-ring"
										>
											<AppIcon app={app.id} size={32} label="" />
											{app.name}
										</a>
									</li>
								),
						)}
					</ul>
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

			<Container className="flex flex-col gap-12 pt-12 pb-20 lg:gap-16 lg:pt-20 lg:pb-32">
				<p className="font-display text-display-sm font-semibold text-primary lg:text-display-lg">
					{t.storyHeading}
				</p>
				<Story lang={lang} />
			</Container>

			<div className="bg-secondary">
				<Container
					as="section"
					aria-labelledby="apps"
					className="flex flex-col gap-10 py-16 lg:py-24"
				>
					<div className="flex flex-col gap-2">
						<h2
							id="apps"
							className="font-display text-display-md font-semibold text-primary lg:text-display-lg"
						>
							{t.appsHeading}
						</h2>
						<p className="text-lg text-tertiary">{t.appsText}</p>
					</div>
					<AppList lang={lang} />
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
