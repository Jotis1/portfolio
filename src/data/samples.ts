import type { ChatMessage } from "@jotis-me/react";

/** How each alert of the made-up inbox ends, in the order of the catalogue. */
export const ALERT_STATES = ["normal", "blocked", "review", "normal", "blocked", "normal"] as const;

/** Who says each line of the made-up chat, in the order of the catalogue. */
export const CHATTERS: readonly Pick<ChatMessage, "user" | "tone" | "badges">[] = [
	{ user: "TioBigotes", tone: "sky", badges: ["mod"] },
	{ user: "lucia_pixel", tone: "pink", badges: ["sub"] },
	{ user: "marmota_77", tone: "emerald" },
	{ user: "lucia_pixel", tone: "pink", badges: ["sub"] },
	{ user: "TioBigotes", tone: "sky", badges: ["mod"] },
	{ user: "nora_kb", tone: "orange" },
	{ user: "marmota_77", tone: "emerald" },
];
