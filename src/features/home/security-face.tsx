import {
	Badge,
	BrowserFrame,
	Card,
	CheckItem,
	Disclosure,
	ProgressBar,
	ScaledPreview,
	Table,
} from "@jotis-me/react";
import { ICONS } from "@/data/icons";
import type { Messages } from "@/data/messages/es";
import { ALERT_STATES } from "@/data/samples";
import { fill } from "@/lib/messages";
import { Band, Section, TitledList } from "./section";

type Texts = Messages["home"]["security"];

const STATE_COLORS = { normal: "gray", blocked: "success", review: "warning" } as const;

/** An inbox of made-up alerts, at the size of a screen and shrunk whole. A sample: nothing to press or read out. */
function Inbox({ texts }: { texts: Texts["day"]["inbox"] }) {
	const [what, where, state] = texts.columns;
	return (
		<div className="flex min-w-0 flex-col gap-3">
			<div inert aria-hidden>
				<BrowserFrame variant="minimal" theme="dark" url="demo">
					<ScaledPreview width={860} contentHeight={596}>
						<div className="bg-primary p-6">
							<Table
								title={texts.title}
								columns={[
									{ key: "what", label: what, primary: true },
									{ key: "where", label: where },
									{ key: "state", label: state, type: "badge" },
								]}
								rows={texts.rows.map(([alert, place], index) => {
									const id = ALERT_STATES[index] ?? "normal";
									return {
										id: String(index),
										what: alert,
										where: place,
										state: { label: texts.states[id], color: STATE_COLORS[id] },
									};
								})}
							/>
						</div>
					</ScaledPreview>
				</BrowserFrame>
			</div>
			<p className="text-sm text-tertiary">{texts.sample}</p>
		</div>
	);
}

/** How many of the things that have happened are seen without opening the rest. */
const LOG_SHOWN = 5;

/** What happened and how it ended, one line each. */
function Log({ items }: { items: Texts["log"]["items"] }) {
	return (
		<ul className="flex flex-col gap-4">
			{items.map((item) => (
				<CheckItem key={item.what} size="md">
					<span className="font-medium text-primary">{item.what}</span> {item.end}
				</CheckItem>
			))}
		</ul>
	);
}

/** The security side: what the job covers and what has happened. */
export function SecurityFace({ texts }: { texts: Texts }) {
	return (
		<>
			<Section heading={texts.figures.heading}>
				<ul className="grid gap-6 lg:grid-cols-3">
					{texts.figures.items.map((figure) => (
						<Card key={figure.value} as="li">
							<div className="flex h-full flex-col justify-between gap-8">
								<div className="flex flex-col gap-2">
									<p className="font-display text-display-lg font-semibold text-primary">
										{figure.value}
									</p>
									<p className="text-pretty text-md text-tertiary">{figure.label}</p>
								</div>
								{"share" in figure && figure.share && (
									<ProgressBar
										value={figure.share.value}
										valuePosition={false}
										aria-label={figure.share.label}
									/>
								)}
								{figure.tags.length > 0 && (
									<ul className="flex flex-wrap gap-2">
										{figure.tags.map((tag) => (
											<li key={tag}>
												<Badge variant="pill" size="md" color="gray">
													{tag}
												</Badge>
											</li>
										))}
									</ul>
								)}
							</div>
						</Card>
					))}
				</ul>
			</Section>
			<Section heading={texts.reach.heading} text={texts.reach.text}>
				<TitledList items={texts.reach.items} columns={3} icons={ICONS.reach} />
			</Section>
			<Band dark>
				<div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
					<div className="flex flex-col gap-6">
						<h2 className="font-display text-display-xs font-semibold">{texts.day.heading}</h2>
						<ol className="flex flex-col gap-5">
							{texts.day.items.map((item) => (
								<li key={item} className="text-pretty text-lg text-tertiary">
									{item}
								</li>
							))}
						</ol>
					</div>
					<Inbox texts={texts.day.inbox} />
				</div>
			</Band>
			<Section heading={texts.areas.heading}>
				<TitledList items={texts.areas.items} columns={3} icons={ICONS.areas} />
			</Section>
			<Band>
				<div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
					<div className="flex flex-col gap-2">
						<h2 className="font-display text-display-xs font-semibold">{texts.log.heading}</h2>
						<p className="text-pretty text-lg text-tertiary">{texts.log.text}</p>
					</div>
					<div className="flex flex-col gap-4">
						<Log items={texts.log.items.slice(0, LOG_SHOWN)} />
						<Disclosure
							size="md"
							divider={false}
							title={fill(texts.log.more, {
								count: String(texts.log.items.length - LOG_SHOWN),
							})}
						>
							<Log items={texts.log.items.slice(LOG_SHOWN)} />
						</Disclosure>
					</div>
				</div>
			</Band>
		</>
	);
}
