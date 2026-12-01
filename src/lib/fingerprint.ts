const VISITOR_ID_KEY = 'visitor_id'
const VISITED_KEY = 'visited'

function safeGetItem(key: string): string | null {
  try {
    if (typeof window === 'undefined') return null
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore storage errors in private browsing or restricted contexts
  }
}

function djb2Hash(str: string): string {
  let hash = 5381

  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }

  return (hash >>> 0).toString(16).padStart(8, '0')
}

export function generateFingerprint(): string {
  if (typeof window === 'undefined') {
    return ''
  }

  let canvasHash = ''
  try {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.textBaseline = 'top'
      ctx.font = '14px Arial'
      ctx.fillText('Browser fingerprint', 2, 2)
      canvasHash = canvas.toDataURL()
    }
  } catch {
    canvasHash = ''
  }

  const deviceMemory =
    'deviceMemory' in navigator
      ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 0
      : 0

  const rawSignals = [
    navigator.userAgent || '',
    navigator.language || '',
    `${screen.width}x${screen.height}`,
    new Date().getTimezoneOffset(),
    navigator.hardwareConcurrency || 0,
    deviceMemory,
    canvasHash,
  ].join('|')

  return djb2Hash(rawSignals)
}

export function createFingerprint(): string {
  const visitorId = generateFingerprint()
  if (visitorId) {
    safeSetItem(VISITOR_ID_KEY, visitorId)
  }
  return visitorId
}

export function getFingerprint(): string {
  const existing = safeGetItem(VISITOR_ID_KEY)
  if (existing) {
    return existing
  }
  return createFingerprint()
}

export function hasVisited(): boolean {
  return safeGetItem(VISITED_KEY) === 'true'
}

export function markVisited(): void {
  safeSetItem(VISITED_KEY, 'true')
}
