'use client'

import Image from 'next/image'
import { PROFILE } from '@/data/profile'

interface BannerSectionProps {
  quote?: string
  bannerImage?: string
}

export default function BannerSection({
  quote = PROFILE.headline,
  bannerImage = PROFILE.banner
}: BannerSectionProps) {
  return (
    <div className="w-full mb-2 relative">
      <div className="relative border-b border-[var(--border-hairline)] overflow-hidden" style={{ height: 'auto' }}>
        <Image
          alt="Banner"
          width={1240}
          height={900}
          className="rounded-none w-full h-[210px] sm:h-[260px] object-cover object-center"
          src={bannerImage}
          style={{ color: 'transparent', minHeight: '100px' }}
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-6">
          <p className="text-white text-base sm:text-xl italic font-[family-name:var(--font-instrument-serif)] tracking-[-0.01em] text-center max-w-xl">
            {quote}
          </p>
        </div>
      </div>
    </div>
  )
}
