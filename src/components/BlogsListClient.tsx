'use client'

import Link from 'next/link'
import { BlogCard } from '@/components/BlogCard'
import OnekoCat from '@/components/OnekoCat'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { FAQ } from '@/types/blog'

interface BlogsListClientProps {
  blogs: FAQ[]
}

export default function BlogsListClient({ blogs }: BlogsListClientProps) {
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
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] italic font-normal mb-2 text-[var(--ink-primary)] tracking-[-0.01em]">
                    Thoughts
                  </h1>
                  <p className="text-[15px] sm:text-base text-[var(--ink-secondary)] max-w-[65ch]">
                    Notes on analytics workflows, SQL data modeling, and continuous learning.
                  </p>
                </div>
                <p className="text-xs sm:text-[13px] font-medium text-[var(--ink-muted)] tabular-nums shrink-0">
                  {blogs.length} {blogs.length === 1 ? 'note' : 'notes'}
                </p>
              </div>
            </div>

            <div className="sm:px-8 px-4 py-4">
              {blogs.length > 0 ? (
                <div className="space-y-3">
                  {blogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] text-center py-16 sm:py-20">
                  <p className="text-sm text-[var(--ink-muted)] uppercase tracking-wide">
                    Coming soon
                  </p>
                </div>
              )}
            </div>

            <div className="sm:px-8 px-4 pt-6 pb-20 sm:pb-24">
              <div className="pt-6 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs sm:text-sm font-medium text-[var(--ink-muted)]">
                <Link href="/" className="hover:text-[var(--ink-primary)] transition-colors">
                  ← Back to Home
                </Link>
                <Link href="/projects" className="hover:text-[var(--ink-primary)] transition-colors">
                  Projects →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
