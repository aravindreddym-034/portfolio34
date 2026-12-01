'use client'

import { ProjectCard } from '@/components/ProjectCard'
import OnekoCat from '@/components/OnekoCat'
import FadeIn from '@/components/FadeIn'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { Project } from '@/types/project'

interface ProjectDetailClientProps {
  project: Project;
  allProjects: Project[];
}

export default function ProjectDetailClient({ project, allProjects }: ProjectDetailClientProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink-primary)] transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <OnekoCat />
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />
        
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <div className="text-base">
            <FadeIn delay={0.05} duration={0.35}>
              <div className="sm:px-8 px-4 pt-6 sm:pt-8 pb-2">
                <div className="mb-6">
                  <PageNavigation />
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.08} duration={0.35}>
              <div className="sm:px-8 px-4 py-2">
                <ProjectCard project={project} isDetailed allProjects={allProjects} />
              </div>
            </FadeIn>
            <div className="pb-16 sm:pb-20" />
          </div>
        </div>
      </div>
    </div>
  )
}
