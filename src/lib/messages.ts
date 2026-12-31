import { en } from "@/data/messages/en";
import { es, type Messages } from "@/data/messages/es";
import type { Lang } from "./lang";

const CATALOGUES: Record<Lang, Messages> = { es, en };

/** The texts of the interface in a language. */
export const messagesFor = (lang: Lang): Messages => CATALOGUES[lang];
