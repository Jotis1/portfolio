"use client";

import { Alert, Badge, ButtonGroup } from "@jotis-me/react";
import { useState } from "react";
import type { Messages } from "@/data/messages/es";
import { fill } from "@/lib/messages";

type Verdict = "real" | "normal";

/**
 * A tray of made-up alerts: the visitor says which ones are real and reads why. There is no score and no clock: it is
 * a sample of the daily work, not a game.
 */
export function Triage({ texts }: { texts: Messages["home"]["security"]["triage"] }) {
	const [verdicts, setVerdicts] = useState<Record<number, Verdict>>({});
	const [last, setLast] = useState<number>();
	const right = (index: number) => (texts.alerts[index]?.real ? "real" : "normal") === verdicts[index];
	const shown = last === undefined ? undefined : texts.alerts[last];

	return (
		<div className="grid items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
			<ul className="flex flex-col divide-y divide-secondary">
				{texts.alerts.map((alert, index) => (
					<li
						key={alert.title}
						className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-start sm:gap-6"
					>
						<div className="flex flex-1 flex-col gap-1">
							<h3 className="flex flex-wrap items-center gap-2 text-md font-semibold text-primary">
								{alert.title}
								{verdicts[index] && (
									<Badge color={right(index) ? "success" : "gray"}>
										{right(index) ? texts.right : texts.wrong}
									</Badge>
								)}
							</h3>
							<p className="text-pretty text-md text-tertiary">{alert.detail}</p>
						</div>
						<ButtonGroup
							aria-label={fill(texts.verdict, { alert: alert.title })}
							size="sm"
							value={verdicts[index] ?? ""}
							onChange={(value: string) => {
								setVerdicts((current) => ({
									...current,
									[index]: value === "real" ? "real" : "normal",
								}));
								setLast(index);
							}}
							items={[
								{ value: "real", label: texts.real },
								{ value: "normal", label: texts.normal },
							]}
						/>
					</li>
				))}
			</ul>
			{/* Its place is kept from the start, so that the tray does not move when the reason shows (CPS-010) */}
			<div className="min-h-44 lg:sticky lg:top-6">
				{shown && last !== undefined ? (
					<Alert
						color={right(last) ? "success" : "gray"}
						title={`${shown.title}: ${shown.real ? texts.real : texts.normal}`}
						description={shown.why}
					/>
				) : (
					<Alert title={texts.heading} description={texts.start} />
				)}
			</div>
		</div>
	);
}
