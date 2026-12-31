"use client";

import { en, es, RegulaMessages } from "@jotis-me/react";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/lang";

/** The texts that Regula's components bring, in the language of the page. */
export function RegulaTexts({ lang, children }: { lang: Lang; children: ReactNode }) {
	// The catalogue has functions, which a Server Component cannot pass: that is why this one is a client component
	return <RegulaMessages messages={lang === "en" ? en : es}>{children}</RegulaMessages>;
}
