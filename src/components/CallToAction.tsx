'use client'

import Image from 'next/image'
import { PROFILE } from '@/data/profile'

interface CallToActionProps {
  profileImage?: string
  profileAlt?: string
  linkText?: string
  linkUrl?: string
  preText?: string
}

export default function CallToAction({
  profileImage = PROFILE.avatar,
  profileAlt = PROFILE.name,
  linkText = PROFILE.ctaButtonText,
  linkUrl = `mailto:${PROFILE.email}`,
  preText = PROFILE.ctaPreText
}: CallToActionProps) {

  return (
    <div className="flex flex-col items-center w-full">
      <p className="text-[var(--ink-secondary)] font-[family-name:var(--font-instrument-serif)] italic text-lg sm:text-xl mb-4 text-center">
        {preText}
      </p>

      <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[var(--ink-primary)] text-[var(--background)] hover:opacity-85 transition-opacity text-sm sm:text-[15px] font-medium touch-manipulation active:opacity-75"
        style={{
          WebkitTapHighlightColor: 'transparent',
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none'
        }}
      >
        <span className="w-5 h-5 rounded-full overflow-hidden shrink-0 border border-white/20 dark:border-black/20">
          <Image
            alt={profileAlt}
            width={20}
            height={20}
            className="w-full h-full object-cover"
            src={profileImage}
            unoptimized
          />
        </span>
        <span>{linkText}</span>
      </a>

      {/* Quote Section */}
      <div className="mt-8 w-full border border-[var(--border-hairline)] bg-[var(--surface)] rounded-xl p-6 sm:p-8 text-center">
        <div className="text-4xl sm:text-5xl text-[var(--border-strong)] font-serif leading-none select-none mb-2">&ldquo;</div>

        <div className="max-w-lg mx-auto">
          <p className="text-[var(--ink-secondary)] text-base sm:text-lg italic font-[family-name:var(--font-instrument-serif)] mb-3 text-center">
            &ldquo;Man is made by his belief. As he believes, so he is.&rdquo;
          </p>
          <p className="text-center text-sm text-[var(--ink-muted)] font-medium">
            — Bhagavad Gita
          </p>
        </div>
      </div>
    </div>
  )
}
