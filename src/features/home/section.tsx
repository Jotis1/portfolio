import { Badge, Card, Container, FeaturedIcon, SectionHeader } from "@jotis-me/react";
import type { ComponentProps, ReactNode } from "react";

type Icon = ComponentProps<typeof FeaturedIcon>["icon"];

interface SectionProps {
	heading: string;
	/** A sentence under the heading. */
	text?: string;
	children: ReactNode;
}

/** A part of the home page: its heading and its content, on the same axis as every other part (CPS-002). */
export function Section({ heading, text, children }: SectionProps) {
	return (
		<Container as="section" className="flex flex-col gap-6 py-10">
			<SectionHeader title={heading} description={text} />
			{children}
		</Container>
	);
}

/** A part of the page with a background of its own, from side to side. */
export function Band({ dark, children }: { dark?: boolean; children: ReactNode }) {
	return (
		<section className={`my-10 text-primary ${dark ? "dark-mode bg-primary" : "bg-secondary"}`}>
			<Container className="py-16">{children}</Container>
		</section>
	);
}

/** Things with a name and a sentence, side by side, each with its icon. */
export function TitledList({
	items,
	columns,
	icons,
}: {
	items: readonly { title: string; text: string }[];
	columns: 2 | 3;
	/** One per item, in the same order. */
	icons: readonly Icon[];
}) {
	return (
		<ul className={`grid gap-8 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
			{items.map((item, index) => (
				<li key={item.title} className="flex gap-4">
					<FeaturedIcon
						icon={icons[index]}
						variant="modern"
						color="gray"
						size="md"
						className="shrink-0"
					/>
					<div className="flex min-w-0 flex-col gap-1">
						<h3 className="text-md font-semibold text-primary">{item.title}</h3>
						<p className="text-pretty text-md text-tertiary">{item.text}</p>
					</div>
				</li>
			))}
		</ul>
	);
}

/** Jobs or studies: one card each, all as tall as the tallest of their row. */
export function Milestones({
	items,
	icons,
}: {
	items: readonly { title: string; place: string; detail: string; now?: boolean }[];
	/** One per item, in the same order. */
	icons: readonly Icon[];
}) {
	return (
		<ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
			{items.map((item, index) => (
				<Card key={item.title} as="li">
					<div className="flex gap-4">
						<FeaturedIcon icon={icons[index]} color="brand" size="lg" className="shrink-0" />
						<div className="flex min-w-0 flex-col items-start gap-1">
							<h3 className="text-pretty text-md font-semibold text-primary sm:text-lg">
								{item.title}
							</h3>
							<p className="text-md text-tertiary">{item.place}</p>
							<Badge
								variant="pill"
								size="md"
								color={item.now ? "success" : "gray"}
								dot={item.now}
								className="mt-2"
							>
								{item.detail}
							</Badge>
						</div>
					</div>
				</Card>
			))}
		</ul>
	);
}

/** The names of what is used, in a row. */
export function Tools({ names }: { names: readonly string[] }) {
	return (
		<ul className="flex flex-wrap gap-2">
			{names.map((name) => (
				<li key={name}>
					<Badge variant="badge" size="lg" color="gray">
						{name}
					</Badge>
				</li>
			))}
		</ul>
	);
}
