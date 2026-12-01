import { FC } from 'react'
import { FAQ } from '@/types/blog'

interface BlogContentProps {
  blog: FAQ
}

export const BlogContent: FC<BlogContentProps> = ({ blog }) => {
  return (
    <article className="max-w-[65ch]">
      <header className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-4xl font-[family-name:var(--font-instrument-serif)] leading-tight tracking-[-0.01em] text-[var(--ink-primary)] mb-4 break-words">
          {blog.question}
        </h1>
      </header>

      <div className="space-y-4">
        <div className="whitespace-pre-wrap text-[15px] sm:text-base leading-relaxed text-[var(--ink-secondary)]">
          {blog.answer}
        </div>
      </div>
    </article>
  )
}
