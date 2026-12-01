'use client'

import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from './SectionHeading'

interface ContributionDay {
    date: string
    count: number
    level: number
}

interface ContributionWeek {
    contributionDays: ContributionDay[]
}

interface GitHubActivityProps {
    username?: string
}

export default function GitHubActivity({ username = 'aravindreddym-034' }: GitHubActivityProps) {
    const [contributions, setContributions] = useState<ContributionWeek[]>([])
    const [totalContributions, setTotalContributions] = useState(0)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [hoveredDay, setHoveredDay] = useState<{ count: number; date: string; x: number; y: number } | null>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const fetchContributions = async () => {
            try {
                setLoading(true)

                const [response2025, response2026] = await Promise.all([
                    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=2025`),
                    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=2026`)
                ])

                if (!response2025.ok || !response2026.ok) {
                    throw new Error('Failed to fetch contributions')
                }

                const data2025 = await response2025.json()
                const data2026 = await response2026.json()

                const today = new Date()
                const oneYearAgo = new Date()
                oneYearAgo.setFullYear(today.getFullYear() - 1)

                const combined: ContributionDay[] = [
                    ...(data2025.contributions || []),
                    ...(data2026.contributions || []),
                ]

                const allContributions = combined.filter((day) => {
                    const d = new Date(day.date)
                    return d >= oneYearAgo && d <= today
                })

                const weeks: ContributionWeek[] = []
                let currentWeek: ContributionDay[] = []
                let total = 0
                let isFirstDay = true

                allContributions.forEach((day) => {
                    const date = new Date(day.date)
                    const dayOfWeek = date.getDay()

                    if (isFirstDay && dayOfWeek !== 0) {
                        for (let i = 0; i < dayOfWeek; i++) {
                            currentWeek.push({
                                date: '',
                                count: 0,
                                level: 0
                            })
                        }
                        isFirstDay = false
                    }
                    isFirstDay = false

                    if (dayOfWeek === 0 && currentWeek.length > 0) {
                        weeks.push({ contributionDays: currentWeek })
                        currentWeek = []
                    }

                    currentWeek.push({
                        date: day.date,
                        count: day.count,
                        level: day.level
                    })

                    total += day.count
                })

                if (currentWeek.length > 0) {
                    weeks.push({ contributionDays: currentWeek })
                }

                setContributions(weeks)
                setTotalContributions(total)
                setError(null)
            } catch (err) {
                setError('Failed to load GitHub activity')
                console.error('Error fetching GitHub contributions:', err)
            } finally {
                setLoading(false)
            }
        }

        fetchContributions()
    }, [username])

    const getContributionColor = (level: number) => {
        const colors = [
            'bg-zinc-100 dark:bg-zinc-900',
            'bg-emerald-200 dark:bg-emerald-950',
            'bg-emerald-300 dark:bg-emerald-700',
            'bg-emerald-500 dark:bg-emerald-500',
            'bg-emerald-600 dark:bg-emerald-400'
        ]
        return colors[level] || colors[0]
    }

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

    const getMonthLabels = () => {
        if (contributions.length === 0) return []

        const labels: { month: string; position: number }[] = []
        let currentMonth = -1
        let lastLabelPosition = -10

        contributions.forEach((week, weekIndex) => {
            const validDay = week.contributionDays.find(day => day.date !== '')
            if (validDay) {
                const date = new Date(validDay.date)
                const month = date.getMonth()

                if (currentMonth === -1) {
                    currentMonth = month
                    labels.push({ month: months[month], position: weekIndex })
                    lastLabelPosition = weekIndex
                } else if (month !== currentMonth && weekIndex - lastLabelPosition >= 4) {
                    currentMonth = month
                    labels.push({ month: months[month], position: weekIndex })
                    lastLabelPosition = weekIndex
                } else if (month !== currentMonth) {
                    currentMonth = month
                }
            }
        })

        return labels
    }

    const monthLabels = getMonthLabels()
    const totalWeeks = contributions.length

    if (loading) {
        return (
            <div className="w-full">
                <div className="mb-4">
                    <SectionHeading title="GitHub Activity" className="mb-1" />
                    <div className="h-4 w-40 bg-[var(--surface-subtle)] rounded animate-pulse" />
                </div>
                <div className="bg-[var(--surface)] rounded-xl border border-[var(--border-hairline)] p-4 sm:p-6">
                    <div className="grid grid-cols-[repeat(53,1fr)] gap-[2px]">
                        {Array.from({ length: 53 }).map((_, weekIndex) => (
                            <div key={weekIndex} className="flex flex-col gap-[2px]">
                                {Array.from({ length: 7 }).map((_, dayIndex) => (
                                    <div
                                        key={dayIndex}
                                        className="aspect-square w-full rounded-[2px] bg-[var(--surface-subtle)] animate-pulse"
                                    />
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="w-full">
                <SectionHeading title="GitHub Activity" className="mb-4" />
                <div className="bg-[var(--surface)] rounded-xl border border-[var(--border-hairline)] p-6">
                    <p className="text-[var(--ink-muted)] text-sm text-center">{error}</p>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full">
            <SectionHeading
                title="GitHub Activity"
                className="mb-4"
                rightSlot={
                    <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] tabular-nums">
                        <span className="font-medium text-[var(--ink-primary)]">{totalContributions.toLocaleString()}</span> contributions
                    </p>
                }
            />

            <div
                ref={containerRef}
                className="relative bg-[var(--surface)] rounded-xl border border-[var(--border-hairline)] p-4 sm:p-5"
                role="img"
                aria-label={`GitHub contribution graph showing ${totalContributions} contributions in the last year`}
                onMouseLeave={() => setHoveredDay(null)}
            >
                {hoveredDay && (
                    <div
                        className="pointer-events-none absolute z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md bg-[var(--ink-primary)] text-[var(--background)] px-2.5 py-1 text-xs font-medium tabular-nums"
                        style={{ left: hoveredDay.x, top: hoveredDay.y - 8 }}
                    >
                        {hoveredDay.count} {hoveredDay.count === 1 ? 'contribution' : 'contributions'} on{' '}
                        {new Date(`${hoveredDay.date}T00:00:00`).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                        })}
                    </div>
                )}

                <div className="relative mb-2">
                    <div
                        className="grid text-[10px] sm:text-xs text-[var(--ink-muted)]"
                        style={{ gridTemplateColumns: `repeat(${totalWeeks || 53}, 1fr)` }}
                    >
                        {monthLabels.map((label, index) => (
                            <div
                                key={index}
                                className="text-left"
                                style={{ gridColumn: label.position + 1 }}
                            >
                                {label.month}
                            </div>
                        ))}
                    </div>
                </div>

                <div
                    className="grid gap-[2px]"
                    style={{ gridTemplateColumns: `repeat(${totalWeeks || 53}, 1fr)` }}
                >
                    {contributions.map((week, weekIndex) => (
                        <div key={weekIndex} className="flex flex-col gap-[2px]">
                            {week.contributionDays.map((day, dayIndex) => {
                                const showTooltip = (el: HTMLElement) => {
                                    if (!day.date || !containerRef.current) return
                                    const containerRect = containerRef.current.getBoundingClientRect()
                                    const rect = el.getBoundingClientRect()
                                    const rawX = rect.left - containerRect.left + rect.width / 2
                                    const clampedX = Math.min(Math.max(rawX, 110), Math.max(110, containerRect.width - 110))
                                    setHoveredDay({
                                        count: day.count,
                                        date: day.date,
                                        x: clampedX,
                                        y: rect.top - containerRect.top,
                                    })
                                }

                                return (
                                    <div
                                        key={dayIndex}
                                        tabIndex={day.date ? 0 : undefined}
                                        onMouseEnter={(e) => showTooltip(e.currentTarget)}
                                        onFocus={(e) => showTooltip(e.currentTarget)}
                                        onBlur={() => setHoveredDay(null)}
                                        className={`aspect-square w-full rounded-[2px] transition-colors ${
                                            day.date ? `${getContributionColor(day.level)} cursor-pointer` : 'bg-transparent'
                                        }`}
                                        aria-label={day.date ? `${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${day.date}` : undefined}
                                    />
                                )
                            })}
                        </div>
                    ))}
                </div>

                <div className="flex items-center justify-end mt-4 gap-2 text-[10px] sm:text-xs text-[var(--ink-muted)]">
                    <span>Less</span>
                    <div className="flex gap-[2px]">
                        {[0, 1, 2, 3, 4].map((level) => (
                            <div
                                key={level}
                                className={`w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] rounded-[2px] ${getContributionColor(level)}`}
                            />
                        ))}
                    </div>
                    <span>More</span>
                </div>
            </div>
        </div>
    )
}
