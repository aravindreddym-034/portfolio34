import { FC } from 'react'
import Link from 'next/link'
import { FAQ } from '@/types/blog'
import { FormattedProse } from './FormattedProse'

interface BlogContentProps {
  blog: FAQ
  allBlogs?: FAQ[]
}

export const BlogContent: FC<BlogContentProps> = ({ blog, allBlogs = [] }) => {
  const currentIndex = allBlogs.findIndex((b) => b.id === blog.id)
  const prevBlog = currentIndex > 0 ? allBlogs[currentIndex - 1] : null
  const nextBlog = currentIndex >= 0 && currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null

  return (
    <article>
      <header className="mb-6 sm:mb-8 max-w-[65ch]">
        <h1 className="text-2xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] leading-tight tracking-[-0.01em] text-[var(--ink-primary)] mb-3 break-words">
          {blog.question}
        </h1>
      </header>

      <FormattedProse text={blog.answer} />

      {(prevBlog || nextBlog) && (
        <div className="w-full border-t border-[var(--border-hairline)] pt-6 sm:pt-8 mt-10">
          <div className="flex items-end justify-between gap-4">
            {prevBlog ? (
              <Link href={`/blogs/${prevBlog.id}`} className="group flex flex-col items-start max-w-[48%]">
                <span className="text-xs sm:text-[13px] text-[var(--ink-muted)] mb-1 group-hover:text-[var(--ink-primary)] transition-colors">
                  Previous
                </span>
                <span className="text-sm sm:text-base font-medium text-[var(--ink-primary)] group-hover:underline underline-offset-4 line-clamp-1">
                  {prevBlog.question}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextBlog ? (
              <Link href={`/blogs/${nextBlog.id}`} className="group flex flex-col items-end text-right max-w-[48%]">
                <span className="text-xs sm:text-[13px] text-[var(--ink-muted)] mb-1 group-hover:text-[var(--ink-primary)] transition-colors">
                  Next
                </span>
                <span className="text-sm sm:text-base font-medium text-[var(--ink-primary)] group-hover:underline underline-offset-4 line-clamp-1">
                  {nextBlog.question}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      )}
    </article>
  )
}
