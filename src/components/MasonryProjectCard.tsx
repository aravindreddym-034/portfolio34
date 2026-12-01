'use client';

import { Project } from '@/types/project'
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface MasonryProjectCardProps {
  project: Project;
  className?: string;
}

export const MasonryProjectCard = ({ project, className = "" }: MasonryProjectCardProps) => {
  const visibleTags = project.tags.slice(0, 4);
  const extraCount = project.tags.length - visibleTags.length;

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group/item block h-full w-full touch-manipulation"
      style={{
        WebkitTapHighlightColor: 'transparent',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <article
        className={`flex h-full flex-col overflow-hidden w-full bg-[var(--surface)] border border-[var(--border-hairline)] rounded-xl transition-colors duration-200 group-hover/item:border-[var(--border-strong)] group-hover/item:bg-[var(--surface-subtle)]/35 ${className}`}
      >
        {/* Fixed-Size Top Media Frame */}
        <div className="relative overflow-hidden w-full h-[190px] sm:h-[200px] shrink-0 bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)]">
          {project.isNew && (
            <span className="absolute top-3 left-3 z-10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider bg-[var(--ink-primary)] text-[var(--background)] rounded-full">
              Featured
            </span>
          )}
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} project cover`}
              width={1200}
              height={750}
              className="w-full h-full object-cover"
              style={{ color: 'transparent' }}
              sizes="(max-width: 640px) 384px, (max-width: 768px) 50vw, (max-width: 1024px) 50vw, 317px"
              quality={85}
              priority
            />
          ) : (
            <div className="w-full h-full bg-[var(--surface-subtle)]" />
          )}
        </div>

        {/* Structured Body */}
        <div className="w-full p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[15px] sm:text-base leading-snug text-[var(--ink-primary)] font-medium line-clamp-2">
                {project.title}
              </h3>
              <span className="w-7 h-7 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] group-hover/item:bg-[var(--ink-primary)] group-hover/item:border-[var(--ink-primary)] group-hover/item:text-[var(--background)] text-[var(--ink-muted)] flex items-center justify-center shrink-0 transition-colors duration-200">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
              {project.description}
            </p>
          </div>

          {visibleTags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[var(--border-hairline)]">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="text-[11px] font-medium text-[var(--ink-muted)] tabular-nums px-1">
                  +{extraCount}
                </span>
              )}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
};
