'use client'

import { usePathname } from 'next/navigation'
import { ClosedSite } from '@/components/ClosedSite'

const activeRoutes = new Set(['', '/de', '/en', '/impressum', '/datenschutz'])

export function SiteStatus({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()?.replace(/\/$/, '') ?? ''
  return activeRoutes.has(pathname) ? children : <ClosedSite />
}
