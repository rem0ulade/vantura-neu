import { AiLanding, landingMetadata } from '@/components/ai-landing/AiLanding'

export const metadata = landingMetadata('en')

export default function EnglishHome() {
  return <AiLanding locale="en" />
}
