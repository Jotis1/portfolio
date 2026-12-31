import { Container } from "@jotis-me/react";
import type { ReactNode } from "react";

/** The title of an inner page, a line about it and its content. */
export function PageIntro({
	heading,
	text,
	children,
}: {
	heading: string;
	text: string;
	children: ReactNode;
}) {
	return (
		<Container className="flex flex-col gap-12 py-12 lg:py-16">
			<div className="flex flex-col gap-3">
				<h1 className="font-display text-display-md font-semibold text-primary">{heading}</h1>
				<p className="max-w-paragraph text-pretty text-lg text-tertiary">{text}</p>
			</div>
			{children}
		</Container>
	);
}
