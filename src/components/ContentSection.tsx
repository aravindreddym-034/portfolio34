'use client'

interface ContentSectionProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  background?: boolean
}

export default function ContentSection({
  title,
  subtitle,
  children,
  className = '',
  background = false
}: ContentSectionProps) {
  const bgClass = background 
    ? 'bg-[var(--surface-subtle)]' 
    : ''

  return (
    <div className={`sm:px-8 px-4 ${bgClass} ${className}`}>
      {(title || subtitle) && (
        <div className={title ? "pb-4" : "pb-1"}>
          {subtitle && (
            <p className="text-sm sm:text-[15px] font-medium text-[var(--ink-muted)]">{subtitle}</p>
          )}
          {title && (
            <p 
              className="text-lg font-medium text-[var(--ink-primary)] mt-1" 
              style={{ letterSpacing: '-0.02em' }}
              dangerouslySetInnerHTML={{ __html: title }}
            />
          )}
        </div>
      )}
      {children}
    </div>
  )
}
