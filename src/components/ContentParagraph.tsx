'use client'

interface ContentParagraphProps {
  children: React.ReactNode
  className?: string
}

export default function ContentParagraph({ children, className = '' }: ContentParagraphProps) {
  return (
    <p 
      className={`text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed max-w-[65ch] ${className}`}
    >
      {children}
    </p>
  )
}
