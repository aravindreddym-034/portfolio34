import { NextRequest, NextResponse } from 'next/server'

interface ContributionDay {
  date: string
  count: number
  level: number
}

interface CalendarPayload {
  total: number
  contributions: ContributionDay[]
}

const DEFAULT_USERNAME = 'aravindreddym-034'
const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/

function parseGitHubContributionsHtml(html: string): CalendarPayload | null {
  const countsById = new Map<string, number>()
  const tipRe = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g
  let match: RegExpExecArray | null

  while ((match = tipRe.exec(html)) !== null) {
    const countMatch = match[2].trim().match(/^(\d+)\s+contribution/i)
    countsById.set(match[1], countMatch ? Number(countMatch[1]) : 0)
  }

  const contributions: ContributionDay[] = []
  const tdRe = /<td\b([^>]*)>/g

  while ((match = tdRe.exec(html)) !== null) {
    const attrs = match[1]
    const dateMatch = attrs.match(/data-date="(\d{4}-\d{2}-\d{2})"/)
    const levelMatch = attrs.match(/data-level="(\d)"/)
    if (!dateMatch || !levelMatch) continue

    const idMatch = attrs.match(/id="([^"]+)"/)
    const count = idMatch ? (countsById.get(idMatch[1]) ?? 0) : 0
    contributions.push({
      date: dateMatch[1],
      count,
      level: Number(levelMatch[1]),
    })
  }

  if (contributions.length === 0) {
    return null
  }

  contributions.sort((a, b) => a.date.localeCompare(b.date))
  const total = contributions.reduce((sum, day) => sum + day.count, 0)

  return { total, contributions }
}

async function fetchFromGitHub(username: string): Promise<CalendarPayload | null> {
  const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
    headers: {
      Accept: 'text/html',
      'User-Agent': 'portfolio-app',
    },
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(8000),
  })

  if (!res.ok) return null
  const html = await res.text()
  return parseGitHubContributionsHtml(html)
}

async function fetchFromFallbackApi(username: string): Promise<CalendarPayload | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    }
  )

  if (!res.ok) return null
  const data = (await res.json()) as {
    total?: { lastYear?: number }
    contributions?: ContributionDay[]
  }

  if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
    return null
  }

  const contributions = [...data.contributions].sort((a, b) => a.date.localeCompare(b.date))
  const total =
    typeof data.total?.lastYear === 'number'
      ? data.total.lastYear
      : contributions.reduce((sum, day) => sum + day.count, 0)

  return { total, contributions }
}

/**
 * Serves the trailing-year GitHub contribution calendar using GitHub's profile calendar
 * with a fallback to the public contributions JSON API.
 */
export async function GET(request: NextRequest) {
  const rawUsername = request.nextUrl.searchParams.get('username')?.trim() || DEFAULT_USERNAME
  const username = USERNAME_PATTERN.test(rawUsername) ? rawUsername : DEFAULT_USERNAME

  try {
    const payload =
      (await fetchFromGitHub(username).catch(() => null)) ??
      (await fetchFromFallbackApi(username).catch(() => null))

    if (!payload) {
      return NextResponse.json(
        { error: 'Failed to load GitHub contributions' },
        { status: 502 }
      )
    }

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
      },
    })
  } catch (error) {
    console.error('Error loading GitHub calendar:', error)
    return NextResponse.json(
      { error: 'Failed to load GitHub contributions' },
      { status: 500 }
    )
  }
}
