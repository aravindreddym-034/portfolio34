'use client'

import { FaLinkedin, FaXTwitter, FaGithub, FaPaperclip } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { IoMdMail } from "react-icons/io";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import type { SocialLinks } from "@/data/profile";
import type { IconType } from "react-icons";

interface SocialItem {
  key: keyof SocialLinks;
  label: string;
  tooltip: string;
  icon: IconType;
  external?: boolean;
}

const SOCIAL_ITEMS: SocialItem[] = [
  { key: "github", label: "GitHub", tooltip: "GitHub — @aravindreddym-034", icon: FaGithub, external: true },
  { key: "twitter", label: "Twitter", tooltip: "Twitter / X", icon: FaXTwitter, external: true },
  { key: "linkedin", label: "LinkedIn", tooltip: "LinkedIn — Aravind Reddy M", icon: FaLinkedin, external: true },
  { key: "leetcode", label: "LeetCode", tooltip: "LeetCode — @Aravind_34", icon: SiLeetcode, external: true },
  { key: "mail", label: "Mail", tooltip: "34reddym@gmail.com", icon: IoMdMail, external: false },
  { key: "resume", label: "Resume", tooltip: "View Resume (PDF)", icon: FaPaperclip, external: true },
];

interface SocialLinksBarProps {
  socialLinks: SocialLinks;
  variant?: "icon" | "pill";
  hideKeys?: (keyof SocialLinks)[];
}

export function SocialLinksBar({
  socialLinks,
  variant = "icon",
  hideKeys = [],
}: SocialLinksBarProps) {
  return (
    <>
      {SOCIAL_ITEMS.map(({ key, label, tooltip, icon: Icon, external }) => {
        const href = socialLinks[key];
        if (!href || hideKeys.includes(key)) return null;

        return (
          <Tooltip key={key}>
            <TooltipTrigger asChild>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={label}
                className={
                  variant === "pill"
                    ? "flex items-center gap-2 px-3 py-2 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] transition-colors rounded-full touch-manipulation active:opacity-75"
                    : "w-8 h-8 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-center touch-manipulation active:opacity-75"
                }
                style={{
                  WebkitTapHighlightColor: 'transparent',
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  userSelect: 'none'
                }}
              >
                <Icon className={variant === "pill" ? "size-4 text-[var(--ink-primary)] shrink-0" : "size-4 text-[var(--ink-primary)]"} />
                {variant === "pill" && (
                  <span className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]">{label}</span>
                )}
              </a>
            </TooltipTrigger>
            <TooltipContent>{variant === "pill" ? tooltip : label}</TooltipContent>
          </Tooltip>
        );
      })}
    </>
  );
}
