'use client'

import Link from 'next/link'

interface SectionHeadingProps {
  title: string;
  actionHref?: string;
  actionLabel?: string;
  className?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeading({
  title,
  actionHref,
  actionLabel = "View All",
  className = "mb-4 sm:mb-5",
  rightSlot,
}: SectionHeadingProps) {
  return (
    <div className={`flex items-baseline justify-between gap-3 ${className}`}>
      <h2 className="font-[family-name:var(--font-instrument-serif)] text-2xl sm:text-[26px] leading-tight tracking-[-0.01em] text-[var(--ink-primary)]">
        {title}
      </h2>
      {actionHref ? (
        <Link
          href={actionHref}
          className="text-xs sm:text-[13px] font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors inline-flex items-center gap-1 shrink-0"
        >
          {actionLabel}
          <span aria-hidden="true">→</span>
        </Link>
      ) : (
        rightSlot ?? null
      )}
    </div>
  );
}
