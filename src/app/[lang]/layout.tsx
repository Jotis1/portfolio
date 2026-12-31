import { SkipLink } from "@jotis-me/react";
import { RegulaNext } from "@jotis-me/react/next";
import { ThemeScript } from "@jotis-me/react/theme";
import type { Metadata } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { RegulaTexts } from "@/components/regula-texts";
import { DEFAULT_LANG, isLang } from "@/lib/lang";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = { metadataBase: SITE_URL };

interface LayoutProps {
	children: ReactNode;
	params: Promise<{ lang: string }>;
}

export default async function RootLayout({ children, params }: LayoutProps) {
	const { lang: segment } = await params;
	const lang = isLang(segment) ? segment : DEFAULT_LANG;
	const nonce = (await headers()).get("x-nonce") ?? undefined;
	return (
		// `ThemeScript` changes the class of <html> before React hydrates
		<html lang={lang} className="motion-safe:scroll-smooth" suppressHydrationWarning>
			<head>
				<ThemeScript storageKey="jotis-theme" nonce={nonce} />
			</head>
			<body>
				<RegulaNext>
					<RegulaTexts lang={lang}>
						<SkipLink href="#content" />
						{children}
					</RegulaTexts>
				</RegulaNext>
			</body>
		</html>
	);
}
