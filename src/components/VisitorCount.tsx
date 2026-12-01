'use client'

import { useEffect, useState } from 'react'
import { getOrCreateVisitorId } from '@/lib/fingerprint'
import { Eye } from 'lucide-react'

interface VisitorStats {
  uniqueVisitors: number
}

export function VisitorCount({ className }: { className?: string }) {
  const [stats, setStats] = useState<VisitorStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function trackAndFetchStats() {
      try {
        const fingerprint = getOrCreateVisitorId()

        await fetch('/api/visitors', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ fingerprint }),
          cache: 'no-store'
        })

        const response = await fetch('/api/visitors', {
          method: 'GET',
          cache: 'no-store'
        })

        if (response.ok) {
          const data = await response.json()
          setStats({
            uniqueVisitors: data.uniqueVisitors || 0
          })
        }
      } catch (error) {
        console.error('Failed to fetch visitor stats:', error)
      } finally {
        setLoading(false)
      }
    }

    trackAndFetchStats()
  }, [])

  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-full px-3.5 py-1.5">
        <div className="w-4 h-4 bg-[var(--surface-hover)] rounded animate-pulse" />
        <div className="w-28 h-3.5 bg-[var(--surface-hover)] rounded animate-pulse" />
      </div>
    )
  }

  if (!stats) {
    return null
  }

  return (
    <div className={`inline-flex items-center gap-2 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-full px-3.5 py-1.5 ${className || ''}`}>
      <Eye className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
      <span className="text-xs sm:text-[13px] text-[var(--ink-muted)] tabular-nums">
        Visitor #<span className="font-medium text-[var(--ink-primary)]">{stats.uniqueVisitors.toLocaleString()}</span>
      </span>
    </div>
  )
}
