import { Footer as RegulaFooter } from '@jotis-me/react';
import { GitHubDark, LinkedIn } from '@ridemountainpig/svgl-react';
import { ImageUserCheck, Mail01 } from '@untitledui/icons';
import type { ReactNode } from 'react';
import { data } from '@/lib/data';

const label = (icon: ReactNode, text: string) => (
    <span className='flex items-center gap-2'>
        {icon}
        {text}
    </span>
);

export function Footer() {
    return (
        <RegulaFooter
            variant='centered'
            theme='brand'
            // The page centres its sections: without a width, the footer has none
            className='w-full'
            links={[
                {
                    label: label(
                        <LinkedIn className='size-5 *:fill-fg-white' />,
                        'LinkedIn',
                    ),
                    href: data.social.linkedin,
                },
                {
                    label: label(<GitHubDark className='size-5' />, 'GitHub'),
                    href: data.social.github,
                },
                {
                    label: label(<Mail01 className='size-5' />, 'Email'),
                    href: `mailto:${data.social.email}`,
                },
                {
                    label: label(
                        <ImageUserCheck className='size-5' />,
                        'Curriculum',
                    ),
                    href: '/cv',
                },
            ]}
        />
    );
}
