import { AiLanding, landingMetadata } from '@/components/ai-landing/AiLanding'

export const metadata = landingMetadata('de')

export default function Home() {
  return <AiLanding locale="de" />
}
