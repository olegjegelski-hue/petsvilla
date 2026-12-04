import type { BeforeSendEvent } from '@vercel/analytics/next'

export const ALLOWED_ANALYTICS_QUERY_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const

/**
 * Teed, mida Vercel Web Analyticsile ei saadeta.
 * Repos ei ole /admin ega muud haldusliidest; /api on ainus sisemine pind
 * (sh cron, Montonio, Notioni pildid). /_next on Next.js sisemine.
 */
export const DROPPED_ANALYTICS_PATH_PREFIXES = ['/api', '/_next'] as const

export const VERCEL_ANALYTICS_PRIVACY_SENTENCE =
  'Kasutame külastuste anonüümseks loendamiseks Vercel Web Analyticsit, mis ei kasuta küpsiseid ega salvesta isikut tuvastavaid andmeid.'

const FALLBACK_ORIGIN = 'https://petsvilla.ee'

export function isDroppedAnalyticsPath(pathname: string): boolean {
  const path = pathname || '/'
  return DROPPED_ANALYTICS_PATH_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  )
}

export function sanitizeAnalyticsUrl(rawUrl: string): string {
  const parsed = new URL(rawUrl, FALLBACK_ORIGIN)
  const kept = new URLSearchParams()

  for (const key of ALLOWED_ANALYTICS_QUERY_PARAMS) {
    for (const value of parsed.searchParams.getAll(key)) {
      if (value) kept.append(key, value)
    }
  }

  parsed.search = kept.toString()

  if (/^[a-zA-Z][a-zA-Z+\-.]*:/.test(rawUrl)) {
    return parsed.toString()
  }

  return `${parsed.pathname}${parsed.search}${parsed.hash}`
}

export function beforeSendVercelAnalytics(
  event: BeforeSendEvent
): BeforeSendEvent | null {
  let pathname: string
  try {
    pathname = new URL(event.url, FALLBACK_ORIGIN).pathname
  } catch {
    return null
  }

  if (isDroppedAnalyticsPath(pathname)) {
    return null
  }

  return {
    ...event,
    url: sanitizeAnalyticsUrl(event.url),
  }
}
