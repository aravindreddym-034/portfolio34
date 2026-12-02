interface SupabaseConfig {
  url: string
  serviceRoleKey: string
}

export interface VisitorStatsResult {
  uniqueVisitors: number
  exists?: boolean
}

function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL?.replace(/\/+$/, '')
  const serviceRoleKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY

  if (!url || !serviceRoleKey) {
    return null
  }

  return { url, serviceRoleKey }
}

function buildAuthHeaders(serviceRoleKey: string): Record<string, string> {
  return {
    Authorization: `Bearer ${serviceRoleKey}`,
    apikey: serviceRoleKey,
  }
}

function parseContentRangeTotal(response: Response): number | null {
  const header = response.headers.get('content-range')
  if (!header) return null

  const totalPart = header.split('/')[1]
  if (!totalPart || totalPart === '*') return null

  const parsed = Number(totalPart)
  return Number.isFinite(parsed) ? parsed : null
}

export function generateFallbackVisitorId(ip: string | null, userAgent: string | null): string {
  const ipPart = ip || 'unknown'
  const uaPart = userAgent || 'unknown'
  return Buffer.from(`${ipPart}-${uaPart}`).toString('base64').slice(0, 32)
}

async function fetchTotalVisitorCount(config: SupabaseConfig): Promise<number | null> {
  const countRes = await fetch(`${config.url}/rest/v1/visitors?select=id&limit=1`, {
    method: 'GET',
    headers: {
      ...buildAuthHeaders(config.serviceRoleKey),
      Prefer: 'count=exact',
    },
    cache: 'no-store',
  })

  if (!countRes.ok) {
    console.error('Supabase visitor count error:', countRes.status, await countRes.text())
    return null
  }

  return parseContentRangeTotal(countRes)
}

export async function recordVisitorAndGetCount(visitorId: string): Promise<VisitorStatsResult | null> {
  const config = getSupabaseConfig()
  if (!config) return null

  try {
    const insertRes = await fetch(`${config.url}/rest/v1/visitors?on_conflict=visitor_id`, {
      method: 'POST',
      headers: {
        ...buildAuthHeaders(config.serviceRoleKey),
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates',
      },
      body: JSON.stringify({ visitor_id: visitorId }),
      cache: 'no-store',
    })

    if (!insertRes.ok && insertRes.status !== 409) {
      console.error('Supabase visitor insert error:', insertRes.status, await insertRes.text())
      return null
    }

    const total = await fetchTotalVisitorCount(config)
    if (total === null) return null

    return { uniqueVisitors: total, exists: true }
  } catch (error) {
    console.error('Error recording visitor:', error)
    return null
  }
}

export async function getVisitorStats(visitorId?: string | null): Promise<VisitorStatsResult | null> {
  const config = getSupabaseConfig()
  if (!config) return null

  try {
    const total = await fetchTotalVisitorCount(config)
    if (total === null) return null

    let exists: boolean | undefined
    if (visitorId) {
      const lookupRes = await fetch(
        `${config.url}/rest/v1/visitors?select=id&visitor_id=eq.${encodeURIComponent(visitorId)}&limit=1`,
        {
          method: 'GET',
          headers: buildAuthHeaders(config.serviceRoleKey),
          cache: 'no-store',
        }
      )

      if (lookupRes.ok) {
        const rows = (await lookupRes.json()) as Array<{ id: number }>
        exists = Array.isArray(rows) && rows.length > 0
      }
    }

    return { uniqueVisitors: total, exists }
  } catch (error) {
    console.error('Error getting visitor stats:', error)
    return null
  }
}
