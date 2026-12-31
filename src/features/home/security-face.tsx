import { CheckItem } from "@jotis-me/react";
import type { Messages } from "@/data/messages/es";
import { Section, TitledList } from "./section";
import { Triage } from "./triage";

/** The security side: what the job covers, a tray to try it and what has happened. */
export function SecurityFace({ texts }: { texts: Messages["home"]["security"] }) {
	return (
		<>
			<Section heading={texts.figures.heading}>
				<dl className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
					{texts.figures.items.map((figure) => (
						<div key={figure.value} className="flex flex-col-reverse justify-end gap-1">
							<dt className="text-pretty text-md text-tertiary">{figure.label}</dt>
							<dd className="font-display text-display-md font-semibold text-primary">
								{figure.value}
							</dd>
						</div>
					))}
				</dl>
			</Section>
			<Section heading={texts.reach.heading} text={texts.reach.text}>
				<TitledList items={texts.reach.items} columns={3} />
			</Section>
			<Section heading={texts.day.heading}>
				<ol className="grid gap-x-8 gap-y-4 sm:grid-cols-3">
					{texts.day.items.map((item) => (
						<li key={item} className="text-pretty text-md text-secondary">
							{item}
						</li>
					))}
				</ol>
			</Section>
			<Section heading={texts.triage.heading} text={texts.triage.text}>
				<Triage texts={texts.triage} />
			</Section>
			<Section heading={texts.areas.heading}>
				<TitledList items={texts.areas.items} columns={3} />
			</Section>
			<Section heading={texts.log.heading} text={texts.log.text}>
				<ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
					{texts.log.items.map((item) => (
						<CheckItem key={item.what} size="sm">
							<span className="text-secondary">{item.what}</span> {item.end}
						</CheckItem>
					))}
				</ul>
			</Section>
		</>
	);
}
