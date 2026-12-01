'use client'

import { FC, useState } from 'react'
import { FAQ } from '@/types/blog'
import { ChevronDown, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FAQCardProps {
    faq: FAQ
}

export const FAQCard: FC<FAQCardProps> = ({ faq }) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <article
                className="group/item cursor-pointer touch-manipulation"
                onClick={() => setIsOpen(true)}
            >
                <div className="flex items-center justify-between gap-4 py-5 border-b border-[var(--border-hairline)] transition-opacity duration-200 group-has-hover:opacity-55 group-has-hover:group-hover/item:opacity-100">
                    <h3 className="text-[15px] sm:text-base leading-snug text-[var(--ink-primary)] font-medium flex-1">
                        {faq.question}
                    </h3>
                    <ChevronDown className="w-4 h-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover/item:translate-y-0.5 shrink-0" />
                </div>
            </article>

            {/* Modal Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 backdrop-blur-sm bg-black/40 dark:bg-black/60 z-50"
                            onClick={() => setIsOpen(false)}
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.97, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.97, y: 12 }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            className="fixed inset-3 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-2xl sm:w-full z-50 overflow-hidden rounded-xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="bg-[var(--surface)] rounded-xl border border-[var(--border-hairline)] max-h-full sm:max-h-[85vh] overflow-y-auto">
                                <div className="sticky top-0 bg-[var(--surface)] border-b border-[var(--border-hairline)] px-5 sm:px-6 py-4 flex items-start justify-between gap-4">
                                    <h3 className="text-base sm:text-lg font-medium text-[var(--ink-primary)] leading-snug">
                                        {faq.question}
                                    </h3>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="shrink-0 p-1.5 rounded-lg hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer"
                                        aria-label="Close"
                                    >
                                        <X className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--ink-muted)]" />
                                    </button>
                                </div>

                                <div className="px-5 sm:px-6 py-5 sm:py-6">
                                    <div className="max-w-[65ch]">
                                        {faq.answer.split('\n\n').map((paragraph, index) => (
                                            <p
                                                key={index}
                                                className="text-[var(--ink-secondary)] text-[15px] sm:text-base leading-relaxed mb-4 last:mb-0 whitespace-pre-line"
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
