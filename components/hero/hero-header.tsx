import { GitHubLight as GitHub, LinkedIn } from '@ridemountainpig/svgl-react';
import { HandDrawnUnderline } from '@/components/assets/hand-drawn-underline';
import { BadgeGroup, Button } from '@jotis-me/react';
import { Tooltip } from '@/components/base/tooltip';
import { data } from '@/lib/data';

export function HeroHeader() {
    return (
        <header
            className='flex flex-col items-center gap-8'
            id='hero-heading'
        >
            {data.badge && (
                <BadgeGroup
                    variant='modern'
                    badge={data.badge.addonText}
                    href={data.badge.href}
                >
                    {data.badge.content}
                </BadgeGroup>
            )}
            <div className='flex flex-col items-center gap-3 text-center'>
                <Tooltip content={data.user?.alias ?? ''} />
                <h1 className='lg:text-display-xl text-display-md font-bold font-display text-primary'>
                    I&apos;m {data.user?.name ?? 'Developer'}
                </h1>
                <p className='text-display-xs font-display text-secondary lowercase'>
                    {data.user?.description ?? ''}
                </p>
                <HandDrawnUnderline
                    className='text-fg-primary'
                    aria-hidden='true'
                />
            </div>
            <div className='flex items-center gap-4'>
                {data.social?.github && (
                    <Button
                        hierarchy='secondary'
                        size='lg'
                        href={data.social.github}
                        target='_blank'
                        rel='noopener noreferrer'
                        label='GitHub profile'
                        iconOnly={
                            <GitHub className='size-6 *:fill-fg-primary' />
                        }
                    />
                )}
                {data.social?.linkedin && (
                    <Button
                        hierarchy='secondary'
                        size='lg'
                        href={data.social.linkedin}
                        target='_blank'
                        rel='noopener noreferrer'
                        label='LinkedIn profile'
                        iconOnly={<LinkedIn className='size-6' />}
                    />
                )}
            </div>
        </header>
    );
}
