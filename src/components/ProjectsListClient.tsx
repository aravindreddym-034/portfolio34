'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import OnekoCat from '@/components/OnekoCat'
import { MasonryGrid } from '@/components/MasonryGrid'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { Project } from '@/types/project'

interface ProjectsListClientProps {
  projects: Project[]
}

const FILTERS = ['All', 'SQL', 'Python', 'Power BI', 'Excel'] as const

export default function ProjectsListClient({ projects }: ProjectsListClientProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All')

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === activeFilter.toLowerCase())
    )
  }, [projects, activeFilter])

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink-primary)] transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <OnekoCat />
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />

        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <div className="text-base">
            <div className="sm:px-8 px-4 pt-6 sm:pt-8 pb-4">
              <div className="mb-6">
                <PageNavigation />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] italic font-normal mb-2 text-[var(--ink-primary)] tracking-[-0.01em]">
                    Projects
                  </h1>
                  <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] max-w-[65ch]">
                    End-to-end data analytics, SQL modeling, and Power BI case studies.
                  </p>
                </div>
                <p className="text-xs sm:text-[13px] font-medium text-[var(--ink-muted)] tabular-nums shrink-0">
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                </p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {FILTERS.map((filter) => {
                  const isActive = activeFilter === filter
                  return (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--ink-primary)] text-[var(--background)] border border-[var(--ink-primary)]'
                          : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] border border-[var(--border-hairline)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {filter}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="sm:px-8 px-4 py-2">
              {filteredProjects.length > 0 ? (
                <MasonryGrid projects={filteredProjects} />
              ) : (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] p-8 text-center">
                  <p className="text-sm text-[var(--ink-muted)] mb-3">
                    No projects match &ldquo;{activeFilter}&rdquo;.
                  </p>
                  <button
                    onClick={() => setActiveFilter('All')}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--ink-primary)] text-[var(--background)] cursor-pointer"
                  >
                    Show all projects
                  </button>
                </div>
              )}
            </div>

            <div className="sm:px-8 px-4 pt-6 pb-20 sm:pb-24">
              <div className="pt-6 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
                <Link href="/" className="hover:text-[var(--ink-primary)] transition-colors">
                  ← Back to Home
                </Link>
                <Link href="/blogs" className="hover:text-[var(--ink-primary)] transition-colors">
                  Thoughts →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
