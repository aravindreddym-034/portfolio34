'use client'

import Link from "next/link"
import OnekoCat from "@/components/OnekoCat"
import PageNavigation from "@/components/Navigation"

export default function BlogNotFoundClient() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink-primary)] flex flex-col px-4 sm:px-6" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <OnekoCat />
      <div className="mx-auto w-full max-w-3xl pt-6 sm:pt-8">
        <PageNavigation />
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center w-full max-w-md mx-auto">
          <h1 className="text-2xl sm:text-3xl font-[family-name:var(--font-instrument-serif)] italic mb-3">
            Note Not Found
          </h1>
          <p className="text-sm sm:text-base text-[var(--ink-secondary)] mb-6">
            The note you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-full bg-[var(--ink-primary)] text-[var(--background)] hover:opacity-85 transition-opacity"
          >
            Back to Thoughts
          </Link>
        </div>
      </div>
    </div>
  )
}
