'use client';

import { AnimatedNumber } from '@jotis-me/react';
import { useEffect, useState } from 'react';
import { data } from '@/lib/data';

interface StatProps {
    count: number;
    description: string;
}

function Stat({ count, description }: StatProps) {
    // `AnimatedNumber` only moves when its value changes, so it starts at zero
    const [value, setValue] = useState(0);
    useEffect(() => setValue(count), [count]);

    return (
        <div className='max-w-3xs w-full flex flex-col items-center gap-4 text-center'>
            <span className='text-display-xl font-display font-bold text-brand-tertiary_alt'>
                <AnimatedNumber value={value} />
            </span>
            <div className='text-lg text-primary'>{description}</div>
        </div>
    );
}

function yearsSince(firstDay: Date | undefined): number {
    if (!firstDay) return 0;

    const today = new Date();
    let years = today.getFullYear() - firstDay.getFullYear();
    const monthDiff = today.getMonth() - firstDay.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < firstDay.getDate())
    ) {
        years--;
    }

    return Math.max(0, years);
}

export function HeroStats() {
    const firstDay = data.workExperiences?.at(-1)?.duration.from;

    return (
        <div className='w-full flex flex-wrap items-center justify-center gap-y-8'>
            <Stat
                count={data.projects?.length ?? 0}
                description='Projects completed'
            />
            <Stat
                count={yearsSince(firstDay)}
                description='Years of experience'
            />
        </div>
    );
}
