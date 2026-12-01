'use client'

import OnekoCat from '@/components/OnekoCat'
import { MasonryGrid } from '@/components/MasonryGrid'
import FadeIn from '@/components/FadeIn'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { Project } from '@/types/project'

interface ProjectsListClientProps {
  projects: Project[]
}

export default function ProjectsListClient({ projects }: ProjectsListClientProps) {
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
                <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] italic font-normal mb-2 text-[var(--ink-primary)] tracking-[-0.01em]">
                  Projects
                </h1>
                <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] max-w-[65ch]">
                  End-to-end data analytics, SQL modeling, and Power BI case studies.
                </p>
              </div>
            </FadeIn>
            
            <div className="sm:px-8 px-4 py-4">
              <MasonryGrid projects={projects} />
            </div>
            <div className="pb-20 sm:pb-24" />
          </div>
        </div>
      </div>
    </div>
  )
}
