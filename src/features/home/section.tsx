import { Badge, Container, SectionHeader } from "@jotis-me/react";
import type { ComponentType, ReactNode } from "react";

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

/** Things with a name and a sentence, side by side, with an icon to find each one if there are many. */
export function TitledList({
	items,
	columns,
	icons,
}: {
	items: readonly { title: string; text: string }[];
	columns: 2 | 3;
	/** One per item, in the same order. */
	icons?: readonly ComponentType<{ className?: string; "aria-hidden"?: boolean }>[];
}) {
	return (
		<ul className={`grid gap-8 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
			{items.map((item, index) => {
				const Icon = icons?.[index];
				return (
					<li key={item.title} className="flex flex-col gap-1.5">
						<h3 className="flex items-center gap-2.5 text-md font-semibold text-primary">
							{Icon && <Icon aria-hidden className="size-5 shrink-0 text-fg-brand-primary" />}
							{item.title}
						</h3>
						<p className="text-pretty text-md text-tertiary">{item.text}</p>
					</li>
				);
			})}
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
