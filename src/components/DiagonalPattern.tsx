'use client'

interface DiagonalPatternProps {
  side: 'left' | 'right'
  className?: string
  topOffset?: string
}

export default function DiagonalPattern({ side, className = '', topOffset = '0' }: DiagonalPatternProps) {
  return (
    <div className={`pointer-events-none absolute ${side}-0 w-[60px] h-full overflow-hidden sm:block hidden ${className}`} style={{ top: topOffset }}>
      <div 
        className="absolute inset-0 w-[60px] h-full border-x border-[var(--border-hairline)] text-[var(--ink-primary)] opacity-[0.045]"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 2px, currentcolor 2px, currentcolor 3px, transparent 3px, transparent 6px)'
        }}
      />
    </div>
  )
}
