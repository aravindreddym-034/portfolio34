'use client'

import { useEffect, useState } from 'react'
import { getFingerprint, hasVisited, markVisited } from '@/lib/fingerprint'
import { Eye } from 'lucide-react'

interface VisitorApiResponse {
  success: boolean
  uniqueVisitors: number | null
  exists?: boolean
}

async function requestVisitorCount(
  method: 'GET' | 'POST',
  visitorId: string
): Promise<VisitorApiResponse | null> {
  const url =
    method === 'POST'
      ? '/api/visitors'
      : `/api/visitors?visitor_id=${encodeURIComponent(visitorId)}`

  const res = await fetch(url, {
    method,
    headers: method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
    body: method === 'POST' ? JSON.stringify({ visitor_id: visitorId }) : undefined,
    cache: 'no-store',
  })

  if (!res.ok) {
    return null
  }

  return (await res.json()) as VisitorApiResponse
}

export function VisitorCount({ className }: { className?: string }) {
  const [uniqueVisitors, setUniqueVisitors] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function trackAndFetchStats() {
      try {
        const visitorId = getFingerprint()
        if (!visitorId) return

        const shouldTrack = !hasVisited()
        let data = await requestVisitorCount(shouldTrack ? 'POST' : 'GET', visitorId)

        // Recover missing visitor rows if localStorage already has the visited flag
        if (
          !shouldTrack &&
          data &&
          data.exists === false &&
          typeof data.uniqueVisitors === 'number'
        ) {
          data = await requestVisitorCount('POST', visitorId)
        }

        if (!cancelled && data && typeof data.uniqueVisitors === 'number') {
          markVisited()
          setUniqueVisitors(data.uniqueVisitors)
        }
      } catch (error) {
        console.error('Failed to fetch visitor stats:', error)
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    trackAndFetchStats()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-full px-3.5 py-1.5">
        <div className="w-4 h-4 bg-[var(--surface-hover)] rounded animate-pulse" />
        <div className="w-24 h-3.5 bg-[var(--surface-hover)] rounded animate-pulse" />
      </div>
    )
  }

  if (uniqueVisitors === null) {
    return null
  }

  return (
    <div className={`inline-flex items-center gap-2 bg-[var(--surface-subtle)] border border-[var(--border-hairline)] rounded-full px-3.5 py-1.5 ${className || ''}`}>
      <Eye className="w-3.5 h-3.5 text-[var(--ink-muted)]" />
      <span className="text-xs sm:text-[13px] text-[var(--ink-muted)] tabular-nums">
        Visitor #<span className="font-medium text-[var(--ink-primary)]">{uniqueVisitors.toLocaleString()}</span>
      </span>
    </div>
  )
}
