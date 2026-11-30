import type { Metadata } from 'next'
import { ClosedSite } from '@/components/ClosedSite'

export const metadata: Metadata = {
  title: 'I’ve moved',
  description: 'You can now find Jonathan Kokalj at jonathankokalj.com.',
}

export default function EnglishHome() {
  return <ClosedSite locale="en" />
}
