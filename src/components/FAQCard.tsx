'use client'

import { FC, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { FAQ } from '@/types/blog'
import { ArrowUpRight, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { FormattedProse } from './FormattedProse'

interface FAQCardProps {
  faq: FAQ
}

export const FAQCard: FC<FAQCardProps> = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const preview = faq.answer.split('\n\n')[0] || ''
  const wordCount = faq.answer.trim().split(/\s+/).length
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200))

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const modal = mounted
    ? createPortal(
        <AnimatePresence>
          {isOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`thought-title-${faq.id}`}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 backdrop-blur-sm bg-black/50 dark:bg-black/70"
                onClick={() => setIsOpen(false)}
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative z-10 w-full max-w-xl max-h-[85vh] flex flex-col bg-[var(--surface)] text-[var(--ink-primary)] rounded-2xl border border-[var(--border-hairline)] overflow-hidden"
              >
                {/* Modal Header */}
                <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[var(--border-hairline)] flex items-start justify-between gap-4 shrink-0">
                  <div className="space-y-1 min-w-0">
                    <h3
                      id={`thought-title-${faq.id}`}
                      className="text-xl sm:text-2xl font-[family-name:var(--font-instrument-serif)] leading-snug tracking-[-0.01em] text-[var(--ink-primary)]"
                    >
                      {faq.question}
                    </h3>
                    <p className="text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                      {readMinutes} min read
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    aria-label="Close dialog"
                  >
                    <X className="w-4 h-4 text-[var(--ink-primary)]" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="px-5 sm:px-6 py-5 overflow-y-auto flex-1">
                  <FormattedProse text={faq.answer} />
                </div>

                {/* Modal Footer */}
                <div className="px-5 sm:px-6 py-3.5 border-t border-[var(--border-hairline)] bg-[var(--surface-subtle)]/50 flex items-center justify-between gap-3 shrink-0">
                  <Link
                    href={`/blogs/${faq.id}`}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[var(--ink-primary)] hover:underline underline-offset-4"
                  >
                    <span>Open full note</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--ink-primary)] text-[var(--background)] hover:opacity-85 transition-opacity cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )
    : null

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setIsOpen(true)
          }
        }}
        className="group/item cursor-pointer touch-manipulation rounded-xl border border-[var(--border-hairline)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)]/35 p-4 sm:p-5 transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <h3 className="text-[15px] sm:text-base leading-snug text-[var(--ink-primary)] font-medium">
              {faq.question}
            </h3>
            {preview && (
              <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] leading-relaxed line-clamp-1">
                {preview}
              </p>
            )}
          </div>
          <span className="w-7 h-7 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-subtle)] group-hover/item:bg-[var(--ink-primary)] group-hover/item:border-[var(--ink-primary)] group-hover/item:text-[var(--background)] text-[var(--ink-muted)] flex items-center justify-center shrink-0 transition-colors">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </article>

      {modal}
    </>
  )
}
