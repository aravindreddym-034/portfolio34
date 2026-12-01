'use client'

import React from 'react'

interface FormattedProseProps {
  text: string
  className?: string
  renderFirstParagraphSuffix?: React.ReactNode
}

/**
 * Renders structured multi-paragraph copy with clean bullet lists and bold lead-ins.
 */
export function FormattedProse({
  text,
  className = '',
  renderFirstParagraphSuffix,
}: FormattedProseProps) {
  const blocks = text.split('\n\n').filter(Boolean)

  const renderBulletLine = (line: string, idx: number) => {
    const clean = line.replace(/^•\s*/, '')
    const dashIndex = clean.indexOf(' — ')
    if (dashIndex !== -1) {
      const lead = clean.slice(0, dashIndex)
      const rest = clean.slice(dashIndex + 3)
      return (
        <li key={idx} className="flex gap-2.5">
          <span className="text-[var(--ink-muted)] shrink-0">•</span>
          <span>
            <strong className="font-medium text-[var(--ink-primary)]">{lead}</strong>
            {' — '}
            {rest}
          </span>
        </li>
      )
    }
    return (
      <li key={idx} className="flex gap-2.5">
        <span className="text-[var(--ink-muted)] shrink-0">•</span>
        <span>{clean}</span>
      </li>
    )
  }

  return (
    <div className={`space-y-4 max-w-[65ch] text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed ${className}`}>
      {blocks.map((block, index) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
        const bulletLines = lines.filter((l) => l.startsWith('•'))
        const nonBulletLines = lines.filter((l) => !l.startsWith('•'))

        if (bulletLines.length > 0) {
          return (
            <div key={index} className="space-y-2.5">
              {nonBulletLines.length > 0 && (
                <p className="font-medium text-[var(--ink-primary)]">
                  {nonBulletLines.join(' ')}
                </p>
              )}
              <ul className="space-y-2">
                {bulletLines.map((line, bIdx) => renderBulletLine(line, bIdx))}
              </ul>
            </div>
          )
        }

        return (
          <p key={index}>
            {block}
            {index === 0 && renderFirstParagraphSuffix}
          </p>
        )
      })}
    </div>
  )
}
