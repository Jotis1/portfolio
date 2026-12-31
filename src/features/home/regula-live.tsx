"use client";

import {
	AnimatedNumber,
	BrowserFrame,
	Button,
	ButtonGroup,
	LineChart,
	MetricCard,
	PieChart,
	Toggle,
} from "@jotis-me/react";
import { PauseCircle, PlayCircle } from "@untitledui/icons";
import { type ReactNode, useEffect, useState } from "react";
import type { Messages } from "@/data/messages/es";

/** The made-up figures of each period. The visits are the sum of its points, so that the panel adds up. */
const PERIODS = [
	{
		visits: [190, 172, 201, 188, 214, 163, 156],
		before: [168, 159, 184, 179, 190, 158, 141],
		visitors: 742,
		time: "1:58",
		bounce: 0.41,
		changes: [0.09, 0.06, 0.02, 0.01],
	},
	{
		visits: [1180, 1320, 1490, 1640],
		before: [1090, 1210, 1260, 1460],
		visitors: 2410,
		time: "2:14",
		bounce: 0.38,
		changes: [0.12, 0.08, 0.05, 0.03],
	},
	{
		visits: [4210, 4380, 4620, 4890, 5010, 5160, 4720, 4350, 5480, 5890, 6240, 6970],
		before: [3180, 3350, 3420, 3700, 3910, 4020, 3860, 3540, 4210, 4480, 4760, 5110],
		visitors: 24310,
		time: "2:31",
		bounce: 0.35,
		changes: [0.3, 0.24, 0.11, 0.06],
	},
] as const;

/** How the visits split between phone, desktop and tablet. */
const DEVICES = [0.58, 0.36, 0.06] as const;

const PERCENT = { style: "percent" } as const;

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

/** A chart with its title. */
function Panel({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
	return (
		<div
			className={`flex min-w-0 flex-col gap-4 rounded-xl border border-secondary p-5 ${className ?? ""}`}
		>
			<p className="text-sm font-semibold text-primary">{title}</p>
			{children}
		</div>
	);
}

/**
 * The figures of a website, made with real Regula components in a browser frame. They use themselves until someone
 * stops them, and then they can be tried (STA-007): while they play they take no focus and are not announced, and
 * with reduced motion they never start.
 */
export function RegulaLive({ texts }: { texts: Messages["home"]["dev"]["apps"]["demo"] }) {
	const [playing, setPlaying] = useState(false);
	const [period, setPeriod] = useState(1);
	// Only whoever visits changes the theme: such a large panel turning dark alone is too much
	const [dark, setDark] = useState(false);
	const figures = PERIODS[period] ?? PERIODS[0];
	const visits = sum(figures.visits);
	const change = (index: number) => <AnimatedNumber value={figures.changes[index] ?? 0} format={PERCENT} />;

	useEffect(() => {
		if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
	}, []);
	useEffect(() => {
		if (!playing) return;
		const timer = setInterval(() => setPeriod((current) => (current + 1) % PERIODS.length), 3200);
		return () => clearInterval(timer);
	}, [playing]);

	return (
		<div className="flex flex-col gap-3">
			<div inert={playing} aria-hidden={playing} data-demo>
				<BrowserFrame variant="minimal" url="regula.jotis.me" theme={dark ? "dark" : "light"}>
					<div className="flex flex-col gap-4 bg-primary p-4 lg:p-6">
						<div className="flex flex-wrap items-center justify-between gap-3">
							<ButtonGroup
								aria-label={texts.period}
								size="sm"
								value={String(period)}
								onChange={(value: string) => setPeriod(Number(value))}
								items={texts.periods.map((label, index) => ({ value: String(index), label }))}
							/>
							<Toggle label={texts.dark} checked={dark} onChange={setDark} />
						</div>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<MetricCard
								label={texts.visits}
								value={<AnimatedNumber value={visits} />}
								change={change(0)}
								chart={[...figures.visits]}
							/>
							<MetricCard
								label={texts.visitors}
								value={<AnimatedNumber value={figures.visitors} />}
								change={change(1)}
								chart={[8, 8, 9, 10, 9, 11, 12]}
							/>
							{/* On a phone two figures are enough: the charts are what is worth the space */}
							<MetricCard
								className="max-sm:hidden"
								label={texts.time}
								value={figures.time}
								change={change(2)}
								chart={[5, 6, 5, 6, 7, 7, 8]}
							/>
							<MetricCard
								className="max-sm:hidden"
								label={texts.bounce}
								value={<AnimatedNumber value={figures.bounce} format={PERCENT} />}
								change={change(3)}
								trend="down"
								goodWhen="down"
								chart={[9, 8, 8, 7, 7, 6, 6]}
							/>
						</div>
						<div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
							<Panel title={texts.evolution} className="lg:col-span-2">
								<LineChart
									aria-label={texts.evolution}
									height={260}
									categories={[...(texts.points[period] ?? [])]}
									series={[
										{ name: texts.series[0] ?? "", data: [...figures.visits] },
										{ name: texts.series[1] ?? "", data: [...figures.before] },
									]}
								/>
							</Panel>
							<Panel title={texts.source}>
								<PieChart
									aria-label={texts.source}
									size={200}
									center={<AnimatedNumber value={visits} />}
									data={DEVICES.map((share, index) => ({
										name: texts.devices[index] ?? "",
										value: Math.round(visits * share),
									}))}
								/>
							</Panel>
						</div>
					</div>
				</BrowserFrame>
			</div>
			<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
				<Button
					hierarchy="tertiary"
					size="sm"
					iconLeading={playing ? PauseCircle : PlayCircle}
					onClick={() => setPlaying((current) => !current)}
				>
					{playing ? texts.stop : texts.play}
				</Button>
				<p className="text-sm text-tertiary">{texts.sample}</p>
			</div>
		</div>
	);
}
