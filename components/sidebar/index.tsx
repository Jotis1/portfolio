'use client';

import { Tabs } from '@jotis-me/react';
import { useActiveSection } from '@/lib/providers/active-section-provider';

const sections = ['Skills', 'Experience', 'Projects', 'About'];

export function Sidebar() {
    const { activeSection } = useActiveSection();

    return (
        <div className='z-10 fixed top-8 left-8 w-fit p-4 hidden lg:flex flex-col items-center gap-6 rounded-xl bg-alpha-white/90 backdrop-blur-sm'>
            <p className='text-display-xs font-display font-bold italic text-brand-primary'>
                Jotis.me
            </p>
            <hr className='w-full border-secondary' />
            <Tabs
                aria-label='Sections'
                orientation='vertical'
                variant='line'
                value={activeSection}
                items={[
                    ...sections.map((label) => ({
                        id: label.toLowerCase(),
                        label,
                        href: `#${label.toLowerCase()}`,
                    })),
                    { id: 'blog', label: 'Blog', href: '/blog' },
                ]}
            />
        </div>
    );
}
