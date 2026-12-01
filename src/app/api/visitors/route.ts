import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import {
  generateFallbackVisitorId,
  getVisitorStats,
  recordVisitorAndGetCount,
} from '@/lib/visitors'

export const dynamic = 'force-dynamic'
export const revalidate = 0

function getClientIP(request: NextRequest): string | null {
  const forwarded = request.headers.get('x-forwarded-for')
  const realIP = request.headers.get('x-real-ip')

  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }

  return realIP || null
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}))
    const rawVisitorId = (body.visitor_id ?? body.fingerprint) as string | undefined

    let visitorId = typeof rawVisitorId === 'string' ? rawVisitorId.trim() : ''
    if (!visitorId) {
      const headersList = await headers()
      const userAgent = headersList.get('user-agent')
      const ip = getClientIP(request)
      visitorId = generateFallbackVisitorId(ip, userAgent)
    }

    const data = await recordVisitorAndGetCount(visitorId)
    if (!data) {
      return NextResponse.json({
        success: false,
        uniqueVisitors: null,
      })
    }

    return NextResponse.json({
      success: true,
      uniqueVisitors: data.uniqueVisitors,
    })
  } catch (error) {
    console.error('Error tracking visitor:', error)
    return NextResponse.json(
      { success: false, uniqueVisitors: null },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const visitorId = request.nextUrl.searchParams.get('visitor_id')?.trim() || null
    const stats = await getVisitorStats(visitorId)

    if (!stats) {
      return NextResponse.json({
        success: false,
        uniqueVisitors: null,
      })
    }

    return NextResponse.json({
      success: true,
      uniqueVisitors: stats.uniqueVisitors,
      ...(typeof stats.exists === 'boolean' ? { exists: stats.exists } : {}),
    })
  } catch (error) {
    console.error('Error getting visitor stats:', error)
    return NextResponse.json(
      { success: false, uniqueVisitors: null },
      { status: 500 }
    )
  }
}
