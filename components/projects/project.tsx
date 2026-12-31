import { CloudOff } from '@untitledui/icons';
import Image from 'next/image';
import { Badge, Card } from '@jotis-me/react';
import type { ProjectSchema } from '@/lib/data/schema';
import { generateUniqueId } from '@/utils/generate-unique-id';

export function Project({ name, description, skills, image }: ProjectSchema) {
    return (
        <Card
            className='w-full max-w-sm border-2 border-brand drop-shadow-md overflow-hidden'
            header={
                <picture className='relative block w-full aspect-video bg-brand-secondary'>
                    {image ? (
                        <Image
                            src={image}
                            alt={`${name} mockup`}
                            fill
                            className='object-cover'
                        />
                    ) : (
                        <div className='size-full flex items-center justify-center'>
                            <CloudOff className='fill-fg-brand-primary *:stroke-fg-brand-primary size-10' />
                        </div>
                    )}
                </picture>
            }
        >
            <div className='flex flex-col gap-6'>
                <div className='flex flex-col gap-2'>
                    <h3 className='text-lg font-semibold text-primary'>
                        {name}
                    </h3>
                    <p className='text-balance'>{description}</p>
                </div>
                <div className='flex flex-wrap gap-2'>
                    {skills.map((skill, _) => (
                        <Badge
                            key={generateUniqueId()}
                            variant='modern'
                            color='gray'
                        >
                            <span className='flex items-center gap-1.5'>
                                {skill}
                            </span>
                        </Badge>
                    ))}
                </div>
            </div>
        </Card>
    );
}
