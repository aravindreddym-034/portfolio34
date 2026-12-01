'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Award, Briefcase, ChevronDown, ExternalLink, GraduationCap } from 'lucide-react'
import { CREDENTIALS } from '@/data/profile'

function getCredentialIcon(index: number) {
  if (index === 0) return GraduationCap
  if (index === 1) return Briefcase
  return Award
}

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
      {CREDENTIALS.map((exp, index) => {
        const isExpanded = Boolean(expanded[exp.company])
        const Icon = getCredentialIcon(index)
        const hasDetails = Boolean(exp.achievements && exp.achievements.length > 0)

        return (
          <div
            key={exp.company}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] hover:border-[var(--border-strong)] transition-colors"
          >
            <div
              role={hasDetails ? 'button' : undefined}
              tabIndex={hasDetails ? 0 : undefined}
              aria-expanded={hasDetails ? isExpanded : undefined}
              onClick={() => hasDetails && toggleExpanded(exp.company)}
              onKeyDown={(e) => {
                if (hasDetails && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  toggleExpanded(exp.company)
                }
              }}
              className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 ${
                hasDetails ? 'cursor-pointer' : ''
              }`}
            >
              <div className="flex items-start gap-3.5 flex-1 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[var(--ink-primary)]" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="font-medium text-[var(--ink-primary)] text-sm sm:text-base leading-snug">
                      {exp.href ? (
                        <Link
                          href={exp.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 transition-colors"
                        >
                          <span>{exp.company}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--ink-muted)] shrink-0" />
                        </Link>
                      ) : (
                        exp.company
                      )}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] mt-1 leading-snug">
                    {exp.position}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5 pl-[50px] sm:pl-0 shrink-0">
                <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] tabular-nums sm:text-right whitespace-nowrap">
                  {exp.duration}
                </p>

                {hasDetails && (
                  <span
                    className="w-7 h-7 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[var(--ink-muted)] transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-[var(--ink-primary)]' : ''
                      }`}
                    />
                  </span>
                )}
              </div>
            </div>

            {hasDetails && (
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 border-t border-[var(--border-hairline)]">
                  <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                    {exp.achievements!.map((achievement, idx) => (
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
