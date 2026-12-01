'use client'

import Image from 'next/image'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { CORE_SKILLS, PROFILE } from '@/data/profile'
import { SectionHeading } from './SectionHeading'

export default function AboutMe() {
    return (
        <div className="w-full">
            <SectionHeading title="About" className="mb-4" />

            <div className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-5 sm:p-6">
                <h3 className="text-lg sm:text-xl font-medium text-[var(--ink-primary)] mb-2.5">
                    {PROFILE.name}
                </h3>

                <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-[65ch] mb-6">
                    {PROFILE.aboutBio}
                </p>

                <div>
                    <h4 className="text-xs sm:text-[13px] font-medium text-[var(--ink-muted)] mb-3">Core Stack</h4>
                    <div className="flex flex-wrap gap-2">
                        {CORE_SKILLS.map((skill) => (
                            <Tooltip key={skill.name}>
                                <TooltipTrigger asChild>
                                    <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer">
                                        <Image
                                            src={skill.icon}
                                            alt={skill.name}
                                            width={22}
                                            height={22}
                                            className="w-5 h-5"
                                            unoptimized
                                        />
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    {skill.name}
                                </TooltipContent>
                            </Tooltip>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
