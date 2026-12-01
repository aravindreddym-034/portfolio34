'use client';
import { FaFileLines } from "react-icons/fa6";
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import * as React from 'react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { PROFILE, type SocialLinks } from '@/data/profile';
import { SocialLinksBar } from './SocialLinksBar';

interface ProfileHeaderProps {
  name?: string
  age?: string
  location?: string
  title?: string
  profileImage?: string
  socialLinks?: SocialLinks
}

export default function ProfileHeader({
  name = PROFILE.name,
  age,
  location = PROFILE.location,
  title = PROFILE.title,
  profileImage = PROFILE.avatar,
  socialLinks = PROFILE.socialLinks
}: ProfileHeaderProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const subtitlePrefix = age || location;

  return (
    <div className="flex-col -mt-12">
      <div className="flex items-end justify-between mb-5 sm:px-8 px-4">
        <div
          className="w-24 h-24 sm:w-28 sm:h-28 relative z-10 rounded-full overflow-hidden bg-cover bg-center shrink-0 ring-4 ring-[var(--background)] border border-[var(--border-hairline)]"
          role="img"
          aria-label={name}
          style={{ backgroundImage: `url("${profileImage}")` }}
        />
        {mounted && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => {
                  const newTheme = theme === 'light' ? 'dark' : 'light'
                  if (typeof document !== "undefined" && "startViewTransition" in document) {
                    ;(document as Document & { startViewTransition: (callback: () => void) => void }).startViewTransition(() => {
                      setTheme(newTheme)
                    })
                  } else {
                    setTheme(newTheme)
                  }
                }}
                className="w-8 h-8 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-center cursor-pointer touch-manipulation active:opacity-75"
                aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
                style={{
                  WebkitTapHighlightColor: 'transparent',
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  userSelect: 'none'
                }}
              >
                {theme === 'light' ? (
                  <Moon className="size-3.5 text-[var(--ink-primary)]" aria-hidden="true" />
                ) : (
                  <Sun className="size-3.5 text-[var(--ink-primary)]" aria-hidden="true" />
                )}
              </button>
            </TooltipTrigger>
            <TooltipContent>
              {theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      <div className="text-left sm:flex sm:justify-between sm:items-end w-full sm:px-8 px-4 flex-col sm:flex-row gap-4">
        <div className="space-y-1">
          <h1 className="font-[family-name:var(--font-instrument-serif)] italic text-3xl sm:text-[40px] leading-[1.08] tracking-[-0.01em] font-normal text-[var(--ink-primary)]">
            {name}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--ink-muted)]">
            {subtitlePrefix ? `${subtitlePrefix} · ${title}` : title}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-start gap-2 mt-2 sm:mt-0">
          {socialLinks.resume && (
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[var(--ink-primary)] text-[var(--background)] hover:opacity-85 transition-opacity text-xs sm:text-[13px] font-medium touch-manipulation active:opacity-75"
              style={{
                WebkitTapHighlightColor: 'transparent',
                WebkitTouchCallout: 'none',
                WebkitUserSelect: 'none',
                userSelect: 'none'
              }}
            >
              <FaFileLines className="size-3.5" />
              <span>Resume</span>
            </a>
          )}

          <SocialLinksBar socialLinks={socialLinks} variant="icon" hideKeys={["resume"]} />
        </div>
      </div>
    </div>
  )
}
