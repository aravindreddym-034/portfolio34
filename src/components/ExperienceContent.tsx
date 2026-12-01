'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { CREDENTIALS } from '@/data/profile'

export default function ExperienceContent() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const toggleExpanded = (company: string) => {
    setExpanded(prev => ({
      ...prev,
      [company]: !prev[company]
    }))
  }

  return (
    <div className="space-y-3">
      {CREDENTIALS.map((exp) => {
        const isExpanded = expanded[exp.company]

        return (
          <div
            key={exp.company}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] hover:border-[var(--border-strong)] p-4 sm:p-5 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
              <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center overflow-hidden shrink-0 mt-0.5">
                  {exp.logoUrl ? (
                    <Image
                      src={exp.logoUrl}
                      alt={exp.company}
                      width={44}
                      height={44}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm sm:text-base font-medium text-[var(--ink-primary)]">
                      {exp.company.charAt(0)}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-[var(--ink-primary)] text-sm sm:text-base leading-snug">
                    {exp.href ? (
                      <Link
                        href={exp.href}
                        target="_blank"
                        className="hover:underline underline-offset-4 transition-colors"
                      >
                        {exp.company}
                      </Link>
                    ) : (
                      exp.company
                    )}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1 leading-snug">
                    {exp.position}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 pl-13 sm:pl-0 shrink-0">
                <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] tabular-nums sm:text-right whitespace-nowrap">
                  {exp.duration}
                </p>

                {exp.achievements && exp.achievements.length > 0 && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => toggleExpanded(exp.company)}
                        className="shrink-0 p-1.5 rounded-lg border border-transparent hover:border-[var(--border-hairline)] hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                      >
                        <ChevronDown
                          className={`w-4 h-4 text-[var(--ink-muted)] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isExpanded ? 'Collapse details' : 'Expand details'}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>

            {exp.achievements && exp.achievements.length > 0 && (
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="pt-4 border-t border-[var(--border-hairline)]">
                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="text-[var(--ink-muted)] shrink-0">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
