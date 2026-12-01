import { FC } from 'react'
import { FAQ } from '@/types/blog'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

interface BlogCardProps {
  blog: FAQ
}

export const BlogCard: FC<BlogCardProps> = ({ blog }) => {
  const preview = blog.answer.split('\n\n')[0] || ''
  const wordCount = blog.answer.trim().split(/\s+/).length
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200))

  return (
    <Link
      href={`/blogs/${blog.id}`}
      className="group/item block w-full touch-manipulation active:opacity-80"
      style={{
        WebkitTapHighlightColor: 'transparent',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <article className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] group-hover/item:border-[var(--border-strong)] group-hover/item:bg-[var(--surface-subtle)]/35 p-5 transition-colors">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 min-w-0 flex-1">
            <h2 className="text-base sm:text-[17px] leading-snug text-[var(--ink-primary)] font-medium">
              {blog.question}
            </h2>
            {preview && (
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-2 max-w-[65ch]">
                {preview}
              </p>
            )}
            <p className="text-xs font-medium text-[var(--ink-muted)] tabular-nums pt-1">
              {readMinutes} min read
            </p>
          </div>
          <span className="w-8 h-8 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] group-hover/item:bg-[var(--ink-primary)] group-hover/item:border-[var(--ink-primary)] group-hover/item:text-[var(--background)] text-[var(--ink-muted)] flex items-center justify-center shrink-0 transition-colors mt-0.5">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </article>
    </Link>
  )
}
