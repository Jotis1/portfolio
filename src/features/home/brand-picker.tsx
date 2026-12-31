"use client";

import { Badge, ButtonGroup, ProgressBar, Toggle } from "@jotis-me/react";
import { useState } from "react";
import type { Messages } from "@/data/messages/es";

const COLORS = { teal: "#0f766e", orange: "#c2410c" };

/** Changes the brand colour of the whole page, which is what Regula is for. It goes back when leaving the page. */
export function BrandPicker({ texts }: { texts: Messages["home"]["regula"]["picker"] }) {
	const [css, setCss] = useState("");

	async function paint(name: string) {
		if (!(name in COLORS)) return setCss("");
		const { brandCss } = await import("@jotis-me/tokens/brand");
		setCss(brandCss(COLORS[name as keyof typeof COLORS]));
	}

	return (
		<div className="flex flex-col items-start gap-8 rounded-2xl border border-secondary bg-secondary p-6 lg:p-8">
			{css && <style>{css}</style>}
			<ButtonGroup
				aria-label={texts.label}
				defaultValue="indigo"
				onChange={paint}
				items={[
					{ value: "indigo", label: texts.indigo },
					{ value: "teal", label: texts.teal },
					{ value: "orange", label: texts.orange },
				]}
			/>
			<div className="flex w-full flex-col items-start gap-6">
				<Badge color="brand">{texts.badge}</Badge>
				<ProgressBar value={70} aria-label={texts.progress} />
				<Toggle defaultChecked label={texts.toggle} />
			</div>
		</div>
	);
}
