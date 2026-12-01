'use client';

import { Project } from '@/types/project'
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import { ProjectNavigation } from './ProjectNavigation';
import { FormattedProse } from './FormattedProse';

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

  const tweetLink = project.tweetUrl ? (
    <>
      {' '}
      <Link
        href={project.tweetUrl}
        target="_blank"
        className="text-[var(--ink-primary)] underline underline-offset-4 touch-manipulation active:opacity-75"
      >
        you can view the tweet here
      </Link>
    </>
  ) : null;

  return (
    <article className="w-full max-w-none">
      <header className="mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {project.isNew && (
              <span className="px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider bg-[var(--ink-primary)] text-[var(--background)] rounded-full shrink-0">
                Featured
              </span>
            )}
            <h1 className="text-2xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] leading-tight tracking-[-0.01em] text-[var(--ink-primary)] wrap-break-word">
              {project.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.liveLink && (
              <Link
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[var(--ink-primary)] text-[var(--background)] hover:opacity-85 transition-opacity text-xs sm:text-[13px] font-medium"
              >
                <span>Live Site</span>
                <FiArrowUpRight className="size-3.5" />
              </Link>
            )}
            {project.githubLink && (
              <Link
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] text-[var(--ink-primary)] transition-colors text-xs sm:text-[13px] font-medium"
              >
                <FaGithub className="size-3.5" />
                <span>GitHub</span>
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 sm:gap-2">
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
      <div className="mb-8">
        <FormattedProse
          text={project.longDescription || project.description}
          renderFirstParagraphSuffix={tweetLink}
        />
      </div>

      {isDetailed && allProjects.length > 0 && (
        <ProjectNavigation currentProject={project} allProjects={allProjects} />
      )}
    </article>
  );
};
