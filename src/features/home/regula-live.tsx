"use client";

import {
	AnimatedNumber,
	BrowserFrame,
	Button,
	ButtonGroup,
	MetricCard,
	ProgressBar,
	Toggle,
} from "@jotis-me/react";
import { PauseCircle, PlayCircle } from "@untitledui/icons";
import { useEffect, useState } from "react";
import type { Messages } from "@/data/messages/es";

/** The made-up figures of each period: visits and how much of the goal they are. */
const PERIODS = [
	{ visits: 1284, goal: 38 },
	{ visits: 5630, goal: 64 },
	{ visits: 61920, goal: 91 },
] as const;

/** One state of the demo after another: the period changes on every step and the theme every third. */
const stepOf = (step: number) => ({
	period: step % PERIODS.length,
	dark: Math.floor(step / PERIODS.length) % 2 === 1,
});

/**
 * Real Regula components in a browser frame. They use themselves until someone stops them, and then they can be
 * tried (STA-007): while they play they take no focus and are not announced, and with reduced motion they never start.
 */
export function RegulaLive({ texts }: { texts: Messages["home"]["dev"]["apps"]["demo"] }) {
	const [playing, setPlaying] = useState(false);
	const [step, setStep] = useState(0);
	const { period, dark } = stepOf(step);
	const figures = PERIODS[period] ?? PERIODS[0];

	useEffect(() => {
		if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
	}, []);
	useEffect(() => {
		if (!playing) return;
		const timer = setInterval(() => setStep((current) => current + 1), 2600);
		return () => clearInterval(timer);
	}, [playing]);

	return (
		<div className="flex flex-col items-start gap-3">
			<div className="w-full" inert={playing} aria-hidden={playing}>
				<BrowserFrame variant="minimal" url="regula.jotis.me" theme={dark ? "dark" : "light"}>
					<div className="flex flex-col gap-5 bg-primary p-5">
						<div className="flex flex-wrap items-center justify-between gap-3">
							<ButtonGroup
								aria-label={texts.period}
								size="sm"
								value={String(period)}
								onChange={(value: string) =>
									setStep((dark ? PERIODS.length : 0) + Number(value))
								}
								items={texts.periods.map((label, index) => ({ value: String(index), label }))}
							/>
							<Toggle
								label={texts.dark}
								checked={dark}
								onChange={(checked) => setStep((checked ? PERIODS.length : 0) + period)}
							/>
						</div>
						<MetricCard label={texts.metric} value={<AnimatedNumber value={figures.visits} />} />
						<ProgressBar value={figures.goal} aria-label={texts.goal} />
					</div>
				</BrowserFrame>
			</div>
			<Button
				hierarchy="tertiary"
				size="sm"
				iconLeading={playing ? PauseCircle : PlayCircle}
				onClick={() => setPlaying((current) => !current)}
			>
				{playing ? texts.stop : texts.play}
			</Button>
		</div>
	);
}
