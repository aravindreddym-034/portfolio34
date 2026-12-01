'use client'
import { VisitorCount } from "./VisitorCount";
import { PROFILE, type SocialLinks } from "@/data/profile";
import { SocialLinksBar } from "./SocialLinksBar";
import { SectionHeading } from "./SectionHeading";

interface ReachoutProps {
  title?: string
  subtitle?: string
  socialLinks?: SocialLinks
}

export default function Reachout({
  title = "Let's connect",
  subtitle = `${PROFILE.location} · ${PROFILE.phone} · ${PROFILE.email}`,
  socialLinks = PROFILE.socialLinks
}: ReachoutProps) {
  return (
    <div className="sm:px-8 px-4 pb-20 sm:pb-24">
      <div className="text-left w-full">
        <div className="mb-5">
          <SectionHeading title={title} className="mb-1.5 mt-4 sm:mt-6" />
          <p className="text-[var(--ink-muted)] text-sm sm:text-[15px]">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-start gap-2.5">
          <SocialLinksBar socialLinks={socialLinks} variant="pill" />
        </div>

        {/* Footer Section */}
        <div className="mt-8 pt-6 border-t border-[var(--border-hairline)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
            <div className="text-xs sm:text-sm text-[var(--ink-muted)] text-center sm:text-left">
              <p>Portfolio of <span className="font-medium text-[var(--ink-primary)]">{PROFILE.name}</span></p>
              <p>© 2026. All rights reserved.</p>
            </div>
            <VisitorCount />
          </div>
        </div>
      </div>
    </div>
  )
}
