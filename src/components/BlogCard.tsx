import { FC } from 'react'
import { FAQ } from '@/types/blog'
import Link from 'next/link'

interface BlogCardProps {
  blog: FAQ
}

export const BlogCard: FC<BlogCardProps> = ({ blog }) => {
  return (
    <Link
      href={`/blogs/${blog.id}`}
      className="block w-full touch-manipulation active:opacity-75"
      style={{
        WebkitTapHighlightColor: 'transparent',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <article className="group/item cursor-pointer touch-manipulation">
        <div className="py-6 border-b border-[var(--border-hairline)] transition-opacity duration-200 group-has-hover:opacity-55 group-has-hover:group-hover/item:opacity-100">
          <h2 className="text-[15px] sm:text-base leading-snug text-[var(--ink-primary)] font-medium">
            {blog.question}
          </h2>
        </div>
      </article>
    </Link>
  )
}
