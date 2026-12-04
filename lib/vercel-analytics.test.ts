import { describe, expect, it } from 'vitest'
import {
  ALLOWED_ANALYTICS_QUERY_PARAMS,
  DROPPED_ANALYTICS_PATH_PREFIXES,
  VERCEL_ANALYTICS_PRIVACY_SENTENCE,
  beforeSendVercelAnalytics,
  isDroppedAnalyticsPath,
  sanitizeAnalyticsUrl,
} from '@/lib/vercel-analytics'

describe('Vercel Web Analytics beforeSend', () => {
  it('jätab sisemise /api ja /_next tee välja', () => {
    expect(DROPPED_ANALYTICS_PATH_PREFIXES).toEqual(['/api', '/_next'])
    expect(isDroppedAnalyticsPath('/api')).toBe(true)
    expect(isDroppedAnalyticsPath('/api/montonio/webhook')).toBe(true)
    expect(isDroppedAnalyticsPath('/api/cron/hay-reminder')).toBe(true)
    expect(isDroppedAnalyticsPath('/_next/static/chunks/main.js')).toBe(true)
    expect(isDroppedAnalyticsPath('/apix')).toBe(false)
    expect(isDroppedAnalyticsPath('/hein')).toBe(false)
  })

  it('sisemine tee → null', () => {
    expect(
      beforeSendVercelAnalytics({
        type: 'pageview',
        url: 'https://petsvilla.ee/api/hay-order',
      })
    ).toBeNull()
    expect(
      beforeSendVercelAnalytics({
        type: 'pageview',
        url: '/api/contact',
      })
    ).toBeNull()
    expect(
      beforeSendVercelAnalytics({
        type: 'pageview',
        url: 'https://petsvilla.ee/_next/data/abc.json',
      })
    ).toBeNull()
  })

  it('query puhastus jätab ainult utm_*', () => {
    expect(ALLOWED_ANALYTICS_QUERY_PARAMS).toEqual([
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
    ])

    const cleaned = sanitizeAnalyticsUrl(
      'https://petsvilla.ee/tellimus-kinnitatud?order-token=secret&reference=PV-1&payment=success&utm_source=email&utm_medium=meeldetuletus&utm_campaign=hein_kordus&utm_content=cta&utm_term=hein&email=a@b.ee&token=abc'
    )

    const parsed = new URL(cleaned)
    expect(parsed.pathname).toBe('/tellimus-kinnitatud')
    expect(parsed.searchParams.get('utm_source')).toBe('email')
    expect(parsed.searchParams.get('utm_medium')).toBe('meeldetuletus')
    expect(parsed.searchParams.get('utm_campaign')).toBe('hein_kordus')
    expect(parsed.searchParams.get('utm_content')).toBe('cta')
    expect(parsed.searchParams.get('utm_term')).toBe('hein')
    expect([...parsed.searchParams.keys()].sort()).toEqual(
      [...ALLOWED_ANALYTICS_QUERY_PARAMS].sort()
    )
    expect(cleaned).not.toContain('order-token')
    expect(cleaned).not.toContain('secret')
    expect(cleaned).not.toContain('reference')
    expect(cleaned).not.toContain('email=')
    expect(cleaned).not.toContain('token=')
  })

  it('saadab avaliku lehe UTM-idega ja ilma tundlike parameetriteta', () => {
    const result = beforeSendVercelAnalytics({
      type: 'pageview',
      url: 'https://petsvilla.ee/maksa-uuesti?token=retry-secret&utm_source=kiri',
    })

    expect(result).toEqual({
      type: 'pageview',
      url: 'https://petsvilla.ee/maksa-uuesti?utm_source=kiri',
    })
  })

  it('ei muuda privaatsuslause teksti', () => {
    expect(VERCEL_ANALYTICS_PRIVACY_SENTENCE).toBe(
      'Kasutame külastuste anonüümseks loendamiseks Vercel Web Analyticsit, mis ei kasuta küpsiseid ega salvesta isikut tuvastavaid andmeid.'
    )
  })
})
