import type { Metadata } from 'next'
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { SITE } from '@/lib/site'
import { SiteStatus } from '@/components/SiteStatus'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

const title = 'Jonathan Kokalj · Website umgezogen'
const description = 'Ihr findet Jonathan Kokalj jetzt auf jonathankokalj.com.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: '%s · Jonathan Kokalj' },
  description,
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    siteName: 'Jonathan Kokalj',
    title,
    description,
  },
  twitter: { card: 'summary', title, description },
  robots: { index: false, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta httpEquiv="refresh" content="0; url=https://www.jonathankokalj.com/" />
        <link rel="canonical" href="https://www.jonathankokalj.com/" />
        <script
          dangerouslySetInnerHTML={{
            __html: 'window.location.replace("https://www.jonathankokalj.com/");',
          }}
        />
      </head>
      <body className="font-sans antialiased"><SiteStatus>{children}</SiteStatus></body>
    </html>
  )
}
