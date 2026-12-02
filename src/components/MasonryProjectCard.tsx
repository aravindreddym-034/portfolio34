'use client';

import { Project } from '@/types/project'
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

interface MasonryProjectCardProps {
  project: Project;
  className?: string;
}

export const MasonryProjectCard = ({ project, className = "" }: MasonryProjectCardProps) => {
  const stackSummary = project.tags.slice(0, 4).join(' · ');
  const extraCount = project.tags.length > 4 ? project.tags.length - 4 : 0;

  return (
    <article
      className={`group/item relative flex h-full flex-col justify-between gap-4 w-full p-5 sm:p-6 bg-[var(--surface)] border border-[var(--border-hairline)] rounded-xl transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]/35 has-[>div>div>h3>a:focus-visible]:ring-2 has-[>div>div>h3>a:focus-visible]:ring-[var(--ink-primary)] has-[>div>div>h3>a:focus-visible]:ring-offset-2 has-[>div>div>h3>a:focus-visible]:ring-offset-[var(--background)] touch-manipulation ${className}`}
      style={{
        WebkitTapHighlightColor: 'transparent',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <div className="space-y-2.5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base sm:text-[17px] leading-snug text-[var(--ink-primary)] font-medium">
            <Link
              href={`/projects/${project.id}`}
              className="after:absolute after:inset-0 focus:outline-none"
            >
              {project.title}
            </Link>
          </h3>
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] group-hover/item:bg-[var(--ink-primary)] group-hover/item:border-[var(--ink-primary)] group-hover/item:text-[var(--background)] text-[var(--ink-muted)] flex items-center justify-center shrink-0 transition-colors duration-200"
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* Summary */}
        <p className="text-[13px] sm:text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
          {project.description}
        </p>
      </div>

      <div className="space-y-3.5">
        {/* Unboxed Ledger Facts */}
        {project.highlights && project.highlights.length > 0 && (
          <dl className="space-y-1.5 pt-3.5 border-t border-[var(--border-hairline)] text-xs sm:text-[13px] tabular-nums">
            {project.highlights.slice(0, 2).map((item) => (
              <div key={item.label} className="flex items-baseline gap-3">
                <dt className="w-12 shrink-0 text-[var(--ink-muted)] font-medium">
                  {item.label}
                </dt>
                <dd className="text-[var(--ink-primary)] leading-snug min-w-0">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Footer Stack + Direct Repo Link */}
        {(stackSummary || project.githubLink) && (
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--border-hairline)]">
            <p className="text-xs font-medium text-[var(--ink-muted)] truncate min-w-0 tabular-nums">
              {stackSummary}
              {extraCount > 0 ? ` +${extraCount}` : ''}
            </p>

            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository on GitHub`}
                className="relative z-10 -my-1.5 py-1.5 px-2 -mr-2 rounded-md inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)] transition-colors shrink-0"
              >
                <FaGithub className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
