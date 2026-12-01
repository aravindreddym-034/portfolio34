'use client';

import { Project } from '@/types/project'
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { ProjectNavigation } from './ProjectNavigation';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface ProjectCardProps {
  project: Project;
  isDetailed?: boolean;
  allProjects?: Project[];
}

export const ProjectCard = ({ project, isDetailed = false, allProjects = [] }: ProjectCardProps) => {

  if (!isDetailed) {
    return (
      <Link
        href={`/projects/${project.id}`}
        className="group block touch-manipulation active:opacity-75"
        style={{
          WebkitTapHighlightColor: 'transparent',
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none'
        }}
      >
        <div className="py-3 pb-4 border-b border-[var(--border-hairline)] transition-all duration-200 group-hover:border-[var(--border-strong)] group-hover:pl-2">
          <span className="inline-block text-base sm:text-lg text-[var(--ink-primary)] font-medium transition-transform duration-200 group-hover:translate-x-1">
            {project.title}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <article className="w-full max-w-none">
      <header className="mb-6 sm:mb-8">
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {project.isNew && (
              <span className="px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider bg-[var(--ink-primary)] text-[var(--background)] rounded-full shrink-0">
                New
              </span>
            )}
            <h1 className="text-2xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] leading-tight tracking-[-0.01em] text-[var(--ink-primary)] wrap-break-word">
              {project.title}
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {project.liveLink && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    aria-label="View live site"
                    className="w-8 h-8 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--ink-primary)] transition-colors touch-manipulation active:opacity-75"
                    style={{
                      WebkitTapHighlightColor: 'transparent',
                      WebkitTouchCallout: 'none',
                      WebkitUserSelect: 'none',
                      userSelect: 'none'
                    }}
                  >
                    <FiArrowUpRight className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>View live site</TooltipContent>
              </Tooltip>
            )}
            {project.githubLink && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={project.githubLink}
                    target="_blank"
                    aria-label="View on GitHub"
                    className="w-8 h-8 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--ink-primary)] transition-colors touch-manipulation active:opacity-75"
                    style={{
                      WebkitTapHighlightColor: 'transparent',
                      WebkitTouchCallout: 'none',
                      WebkitUserSelect: 'none',
                      userSelect: 'none'
                    }}
                  >
                    <FaGithub className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>View on GitHub</TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-2.5 py-0.5 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] text-[var(--ink-secondary)] rounded-full text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Media Section */}
      <div className="mb-6 sm:mb-8">
        {project.image && (
          <div className="w-full h-[240px] sm:h-[380px] relative rounded-xl overflow-hidden bg-[var(--surface-subtle)] border border-[var(--border-hairline)]">
            <Image
              src={project.image}
              alt={project.title}
              width={1200}
              height={900}
              className="w-full h-full object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, (max-width: 1200px) 70vw, 60vw"
              quality={95}
              priority
            />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="mb-8 max-w-[65ch]">
        <div className="space-y-4">
          {project.longDescription ? (
            project.longDescription.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed whitespace-pre-line">
                {paragraph}
                {index === 0 && project.tweetUrl && (
                  <>
                    {' '}
                    <Link
                      href={project.tweetUrl}
                      target="_blank"
                      className="text-[var(--ink-primary)] underline underline-offset-4 touch-manipulation active:opacity-75"
                      style={{
                        WebkitTapHighlightColor: 'transparent',
                        WebkitTouchCallout: 'none',
                        WebkitUserSelect: 'none',
                        userSelect: 'none'
                      }}
                    >
                      you can view the tweet here
                    </Link>
                  </>
                )}
              </p>
            ))
          ) : (
            <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] leading-relaxed">
              {project.description}
              {project.tweetUrl && (
                <>
                  {' '}
                  <Link
                    href={project.tweetUrl}
                    target="_blank"
                    className="text-[var(--ink-primary)] underline underline-offset-4 touch-manipulation active:opacity-75"
                    style={{
                      WebkitTapHighlightColor: 'transparent',
                      WebkitTouchCallout: 'none',
                      WebkitUserSelect: 'none',
                      userSelect: 'none'
                    }}
                  >
                    you can view the tweet here
                  </Link>
                </>
              )}
            </p>
          )}
        </div>
      </div>

      {isDetailed && allProjects.length > 0 && (
        <ProjectNavigation currentProject={project} allProjects={allProjects} />
      )}
    </article>
  );
};
