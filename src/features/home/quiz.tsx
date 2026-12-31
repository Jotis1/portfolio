"use client";

import { RadioGroup } from "@jotis-me/react";
import { useState } from "react";
import type { Messages } from "@/data/messages/es";

const ANSWER = "38";

/** One question like the ones of Quiz Maker, to be answered here. */
export function Quiz({ texts }: { texts: Messages["home"]["quiz"]["sample"] }) {
	const [value, setValue] = useState<string>();
	return (
		<div className="flex flex-col gap-4 rounded-2xl border border-secondary bg-secondary p-6 lg:p-8">
			<RadioGroup
				label={texts.question}
				value={value ?? ""}
				onChange={setValue}
				options={[
					{ value: "36", label: texts.low },
					{ value: ANSWER, label: texts.right },
					{ value: "41", label: texts.high },
				]}
			/>
			{/* Its place is kept, so that nothing moves when answering (CPS-010) */}
			<p role="status" className="min-h-12 text-md text-secondary">
				{value && (value === ANSWER ? texts.correct : texts.wrong)}
			</p>
		</div>
	);
}
