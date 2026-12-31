"use client";

import { Tabs } from "@jotis-me/react";
import { useEffect, useState } from "react";
import type { Messages } from "@/data/messages/es";

const SECTIONS = ["skills", "experience", "projects", "about"] as const;

/** The sections of the page, with the one that crosses the middle of the screen marked. */
export function SectionNav({ texts }: { texts: Messages["home"]["nav"] }) {
	const [current, setCurrent] = useState<string>(SECTIONS[0]);
	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const seen = entries.find((entry) => entry.isIntersecting);
				if (seen) setCurrent(seen.target.id);
			},
			{ rootMargin: "-50% 0px -50% 0px" },
		);
		for (const id of SECTIONS) {
			const section = document.getElementById(id);
			if (section) observer.observe(section);
		}
		return () => observer.disconnect();
	}, []);
	return (
		<Tabs
			aria-label={texts.label}
			orientation="vertical"
			variant="line"
			value={current}
			items={SECTIONS.map((id) => ({ id, label: texts[id], href: `#${id}` }))}
		/>
	);
}
