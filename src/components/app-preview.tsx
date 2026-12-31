import { Badge, Button, ProgressBar, RadioGroup, StreamAlert, streamEventsEn, Toggle } from "@jotis-me/react";
import type { ReactNode } from "react";
import type { App } from "@/data/apps";
import type { Lang } from "@/lib/lang";
import { messagesFor } from "@/lib/messages";

/** A piece of each app doing its job, built with the same components the app uses. */
export function AppPreview({ id, lang }: { id: App["id"]; lang: Lang }) {
	const { regula, iter } = messagesFor(lang).samples;
	// The texts of the stream events are not in the catalogue of `RegulaMessages`
	const alertTexts = lang === "en" ? { labels: streamEventsEn } : {};
	const samples: Record<App["id"], ReactNode> = {
		iter: (
			<div className="flex w-full max-w-72 flex-col gap-4">
				<ProgressBar value={60} aria-label={iter.progress} />
				<RadioGroup
					label={iter.question}
					defaultValue="443"
					options={[
						{ value: "80", label: "80" },
						{ value: "443", label: "443" },
						{ value: "8080", label: "8080" },
					]}
				/>
			</div>
		),
		scaena: (
			<div className="flex flex-col items-center gap-4">
				<StreamAlert type="follow" size="sm" user="trillian" {...alertTexts} />
				<StreamAlert type="sub" size="sm" user="arthur" {...alertTexts} />
			</div>
		),
		regula: (
			<div className="flex flex-col items-center gap-4">
				<div className="flex items-center gap-2">
					<Badge color="success" dot>
						{regula.done}
					</Badge>
					<Badge color="warning" dot>
						{regula.pending}
					</Badge>
				</div>
				<Button hierarchy="secondary">{regula.action}</Button>
				<Toggle defaultChecked label={regula.toggle} />
			</div>
		),
	};
	return (
		<div className="flex h-48 items-center justify-center overflow-hidden border-b border-secondary bg-secondary p-6">
			{samples[id]}
		</div>
	);
}
