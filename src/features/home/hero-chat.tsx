import { Message } from "@jotis-me/react";
import type { Face } from "@/data/faces";
import type { Messages } from "@/data/messages/es";

/** A made-up conversation with Jotis, one per side: whoever visits asks, and he answers. */
export function HeroChat({ texts, face }: { texts: Messages["home"]["chat"]; face: Face }) {
	return (
		<div className="flex w-full max-w-120 flex-col gap-4">
			{texts[face].map((text, index) => {
				const asks = index % 2 === 0;
				return (
					<Message
						key={text}
						sent={asks}
						author={asks ? texts.you : "Jotis"}
						avatar={asks ? undefined : { src: "/images/jotis-face.jpg", initials: "Jo" }}
					>
						{text}
					</Message>
				);
			})}
			<p className="text-sm text-tertiary">{texts.sample}</p>
		</div>
	);
}
