import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Impressum',
  robots: { index: false, follow: true },
}

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <h2>Angaben nach § 5 DDG</h2>
      <p>
        Jonathan Kokalj<br />
        Moorkampshöhe 5<br />
        25462 Rellingen<br />
        Deutschland
      </p>
      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+4915129833507">+49 151 29833507</a><br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
      <h2>Verantwortlich nach § 18 Abs. 2 MStV</h2>
      <p>Jonathan Kokalj, Moorkampshöhe 5, 25462 Rellingen</p>
    </LegalPage>
  )
}
