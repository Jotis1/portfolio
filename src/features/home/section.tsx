import { Badge, Container, SectionHeader } from "@jotis-me/react";
import type { ReactNode } from "react";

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

/** Things with a name and a sentence, side by side. Without icons or boxes: the text is all there is (CPS-007). */
export function TitledList({
	items,
	columns,
}: {
	items: readonly { title: string; text: string }[];
	columns: 2 | 3;
}) {
	return (
		<ul className={`grid gap-x-8 gap-y-6 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
			{items.map((item) => (
				<li key={item.title} className="flex flex-col gap-1">
					<h3 className="text-md font-semibold text-primary">{item.title}</h3>
					<p className="text-pretty text-md text-tertiary">{item.text}</p>
				</li>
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
