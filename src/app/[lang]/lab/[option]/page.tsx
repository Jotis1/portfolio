import { brandCss } from "@jotis-me/tokens/brand";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { SECURITY_COLOR } from "@/features/lab/blocks";
import { OptionA, OptionB, OptionC } from "@/features/lab/options";
import { isLang } from "@/lib/lang";

// shortcut: three home pages to choose from; delete the route and `src/features/lab` once Jotis picks one
export const metadata: Metadata = { title: "Portadas de prueba - jotis.me", robots: { index: false } };

interface PageProps {
	params: Promise<{ lang: string; option: string }>;
	searchParams: Promise<{ mode?: string }>;
}

export default async function Page({ params, searchParams }: PageProps) {
	const { lang, option } = await params;
	const { mode: chosen } = await searchParams;
	if (!isLang(lang) || !["a", "b", "c"].includes(option)) notFound();
	const mode = chosen === "security" ? "security" : "dev";
	const base = `/lab/${option}`;
	return (
		<PageShell lang={lang}>
			{mode === "security" && <style>{brandCss(SECURITY_COLOR)}</style>}
			{option === "a" && <OptionA mode={mode} base={base} />}
			{option === "b" && <OptionB mode={mode} base={base} />}
			{option === "c" && <OptionC mode={mode} base={base} chosen={chosen !== undefined} />}
		</PageShell>
	);
}
