import { LaptopMockup, LinkCard } from "@jotis-me/react";
import { APPS } from "@/data/apps";
import type { Messages } from "@/data/messages/es";
import { fill } from "@/lib/messages";
import { Section, TitledList } from "./section";

/** The development side: the apps first, because they are what there is to see (CPS-005). */
export function DevFace({ texts }: { texts: Messages["home"]["dev"] }) {
	const shown = APPS.filter((app) => app.captured);
	const listed = APPS.filter((app) => !app.captured);
	return (
		<>
			<Section heading={texts.apps.heading}>
				<ul className="grid gap-6 md:grid-cols-3">
					{shown.map((app) => (
						<LinkCard
							key={app.id}
							as="li"
							href={app.href ?? ""}
							title={texts.apps[app.id].name}
							description={texts.apps[app.id].text}
							preview={
								<div className="bg-secondary px-6 pt-6 pb-2">
									<LaptopMockup
										shadow={false}
										loading="lazy"
										src={`/images/apps/${app.id}-light.jpg`}
										srcDark={`/images/apps/${app.id}-dark.jpg`}
										alt={fill(texts.apps.screenshot, { app: texts.apps[app.id].name })}
									/>
								</div>
							}
						/>
					))}
				</ul>
				<ul className="grid gap-x-8 gap-y-6 md:grid-cols-3">
					{listed.map((app) => (
						<li key={app.id} className="flex flex-col gap-1">
							<h3 className="text-md font-semibold text-primary">
								{app.href ? (
									<a
										href={app.href}
										className="rounded-xs underline decoration-border-primary underline-offset-4 outline-none hover:decoration-fg-primary focus-visible:shadow-focus-ring"
									>
										{texts.apps[app.id].name}
									</a>
								) : (
									texts.apps[app.id].name
								)}
							</h3>
							<p className="text-pretty text-md text-tertiary">{texts.apps[app.id].text}</p>
						</li>
					))}
				</ul>
			</Section>
			<Section heading={texts.how.heading}>
				<TitledList items={texts.how.items} columns={2} />
			</Section>
		</>
	);
}
