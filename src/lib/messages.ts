import { en } from "@/data/messages/en";
import { es, type Messages } from "@/data/messages/es";
import type { Lang } from "./lang";

const CATALOGUES: Record<Lang, Messages> = { es, en };

/** The texts of the interface in a language. */
export const messagesFor = (lang: Lang): Messages => CATALOGUES[lang];

/** Puts each value in its `{name}` of a message, so that a sentence is never built in pieces (LOC-004). */
export const fill = (message: string, values: Record<string, string>): string =>
	message.replace(/\{(\w+)\}/g, (whole, name: string) => values[name] ?? whole);
