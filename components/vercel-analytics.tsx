'use client'

import { Analytics } from '@vercel/analytics/next'
import { beforeSendVercelAnalytics } from '@/lib/vercel-analytics'

/**
 * beforeSend peab elama Client Componentis: juur-layout on Server Component
 * ja Next.js ei luba funktsiooni Client Componentile propina anda.
 */
export function VercelAnalytics() {
  return <Analytics beforeSend={beforeSendVercelAnalytics} />
}
