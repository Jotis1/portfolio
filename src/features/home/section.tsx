import { Container } from "@jotis-me/react";
import type { ReactNode } from "react";

interface SectionProps {
	/** Its place in the address, in English (LNG-004). */
	id: string;
	heading: string;
	text: string;
	/** A band of the second level of surface behind it. */
	band?: boolean;
	children: ReactNode;
}

/** A part of the home page: its heading, a line under it and its content, centred. */
export function Section({ id, heading, text, band = false, children }: SectionProps) {
	return (
		<section id={id} aria-labelledby={`${id}-heading`} className={band ? "bg-secondary" : undefined}>
			<Container className="flex flex-col items-center gap-12 py-16 lg:gap-16 lg:py-24">
				<div className="flex flex-col gap-3 text-center">
					<h2
						id={`${id}-heading`}
						className="text-balance font-display text-display-sm font-semibold text-primary lg:text-display-md"
					>
						{heading}
					</h2>
					<p className="text-pretty text-lg text-tertiary lg:text-xl">{text}</p>
				</div>
				{children}
			</Container>
		</section>
	);
}
