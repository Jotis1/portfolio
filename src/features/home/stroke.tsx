import type { StaticImageData } from "next/image";

interface StrokeProps {
	/** A drawing of `@jotis-me/assets/hand-drawn`. */
	drawing: StaticImageData;
	className?: string;
}

/** A hand-drawn stroke in the ink of the text around it, so that it changes with the theme (BKG-002). */
export function Stroke({ drawing, className = "" }: StrokeProps) {
	return (
		<span
			aria-hidden="true"
			className={`block bg-current ${className}`}
			style={{
				aspectRatio: `${drawing.width} / ${drawing.height}`,
				mask: `url(${drawing.src}) center / contain no-repeat`,
			}}
		/>
	);
}
