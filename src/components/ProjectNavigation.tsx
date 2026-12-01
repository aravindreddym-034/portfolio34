'use client';

import { Project } from '@/types/project';
import Link from 'next/link';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface ProjectNavigationProps {
  currentProject: Project;
  allProjects: Project[];
}

export const ProjectNavigation = ({ currentProject, allProjects }: ProjectNavigationProps) => {
  const currentIndex = allProjects.findIndex(p => p.id === currentProject.id);
  
  const previousProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  if (!previousProject && !nextProject) {
    return null;
  }

  return (
    <div className="w-full border-t border-[var(--border-hairline)] pt-6 sm:pt-8 mt-8">
      <div className="flex items-end justify-between gap-4">
        {previousProject ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href={`/projects/${previousProject.id}`}
                className="group flex flex-col items-start touch-manipulation active:opacity-75"
                style={{ 
                  WebkitTapHighlightColor: 'transparent',
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  userSelect: 'none'
                }}
              >
                <span className="text-xs sm:text-[13px] text-[var(--ink-muted)] mb-1 group-hover:text-[var(--ink-primary)] transition-colors">
                  Previous
                </span>
                <span className="text-base sm:text-lg font-medium text-[var(--ink-primary)] group-hover:underline underline-offset-4">
                  {previousProject.title}
                </span>
              </Link>
            </TooltipTrigger>
            <TooltipContent>View previous project</TooltipContent>
          </Tooltip>
        ) : (
          <div />
        )}

        {nextProject && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href={`/projects/${nextProject.id}`}
                className="group flex flex-col items-end touch-manipulation active:opacity-75"
                style={{ 
                  WebkitTapHighlightColor: 'transparent',
                  WebkitTouchCallout: 'none',
                  WebkitUserSelect: 'none',
                  userSelect: 'none'
                }}
              >
                <span className="text-xs sm:text-[13px] text-[var(--ink-muted)] mb-1 group-hover:text-[var(--ink-primary)] transition-colors">
                  Next
                </span>
                <span className="text-base sm:text-lg font-medium text-[var(--ink-primary)] group-hover:underline underline-offset-4 text-right">
                  {nextProject.title}
                </span>
              </Link>
            </TooltipTrigger>
            <TooltipContent>View next project</TooltipContent>
          </Tooltip>
        )}
      </div>
    </div>
  );
};
