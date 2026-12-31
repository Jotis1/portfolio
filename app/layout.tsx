// Types
import type { Metadata, Viewport } from 'next';
import type { PropsWithChildren } from 'react';

// Styles
import '@/styles/globals.css';

// Regula
import { RegulaNext } from '@jotis-me/react/next';
import { ThemeScript } from '@jotis-me/react/theme';

// Lib
import { ActiveSectionProvider } from '@/lib/providers/active-section-provider';

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    colorScheme: 'light',
    themeColor: '#444CE7',
};

export const metadata: Metadata = {
    title: "Jotis's Portfolio",
    description:
        "Hi there, I'm Jotis, a spanish software developer and corporate security team lead. Check out my portfolio to explore some of my projects.",
    authors: [
        {
            name: 'Jotis',
            url: 'https://jotis.me',
        },
    ],
    creator: 'Jotis',
    openGraph: {
        title: "Jotis's Portfolio",
        description:
            "Hi there, I'm Jotis, a spanish software developer and corporate security team lead. Check out my portfolio to explore some of my projects.",
        siteName: "Jotis's Portfolio",
        locale: 'en_US',
        type: 'website',
    },
};

export default function RootLayout({ children }: PropsWithChildren) {
    return (
        <html
            lang='en'
            className='scroll-smooth scrollbar-hide'
            // `ThemeScript` changes the class of <html> before React hydrates
            suppressHydrationWarning
        >
            <head>
                <ThemeScript storageKey='jotis-theme' />
            </head>
            <body className='bg-primary text-tertiary antialiased selection:bg-brand-solid selection:text-primary_on-brand'>
                <RegulaNext>
                    <ActiveSectionProvider>{children}</ActiveSectionProvider>
                </RegulaNext>
            </body>
        </html>
    );
}
