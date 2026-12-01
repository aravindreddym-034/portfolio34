'use client';

import { Project } from '@/types/project'
import { MasonryProjectCard } from './MasonryProjectCard'

interface MasonryGridProps {
  projects: Project[];
  className?: string;
}

export const MasonryGrid = ({ projects, className = "" }: MasonryGridProps) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="sm:py-4 lg:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
          {projects.map((project) => (
            <div key={project.id} className="h-full">
              <MasonryProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
