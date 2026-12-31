import { BackgroundPattern } from '@jotis-me/react';
import { HeroHeader } from '@/components/hero/hero-header';
import { HeroStats } from '@/components/hero/hero-stats';
import { ThemeButton } from '@/components/theme-button';

export function Hero() {
    return (
        <section
            className='relative isolate py-24 lg:px-8 px-4 flex flex-col gap-12 overflow-hidden'
            aria-labelledby='hero-heading'
        >
            <div className='absolute w-full flex lg:justify-end justify-between top-0 left-0 lg:p-8 p-4'>
                <p className='lg:hidden text-display-xs font-display font-bold italic text-brand-primary'>
                    Jotis.me
                </p>
                <ThemeButton />
            </div>
            <BackgroundPattern
                pattern='grid-check'
                className='-z-10'
            />
            <HeroHeader />
            <HeroStats />
        </section>
    );
}
