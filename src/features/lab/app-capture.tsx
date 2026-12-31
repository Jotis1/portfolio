"use client";

import { useEffect, useRef } from "react";

/** A recording of the real app: still until the card is hovered or focused; on a phone it plays once when seen. */
export function AppCapture({ id, className }: { id: string; className?: string }) {
	const ref = useRef<HTMLVideoElement>(null);
	useEffect(() => {
		const video = ref.current;
		if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const card = video.closest("li, [data-capture]") ?? video;
		const play = () => void video.play().catch(() => {});
		// `load` brings the still picture back
		const stop = () => video.load();
		if (matchMedia("(hover: hover)").matches) {
			video.loop = true;
			const events = [
				["pointerenter", play],
				["pointerleave", stop],
				["focusin", play],
				["focusout", stop],
			] as const;
			for (const [name, run] of events) card.addEventListener(name, run);
			return () => {
				for (const [name, run] of events) card.removeEventListener(name, run);
			};
		}
		const seen = new IntersectionObserver(([entry]) => entry?.isIntersecting && play(), {
			threshold: 0.7,
		});
		seen.observe(video);
		return () => seen.disconnect();
	}, []);
	return (
		<video
			ref={ref}
			muted
			playsInline
			preload="none"
			poster={`/images/captures/${id}.png`}
			aria-hidden="true"
			tabIndex={-1}
			className={className}
			width={960}
			height={600}
		>
			<source src={`/images/captures/${id}.webm`} type="video/webm" />
		</video>
	);
}
