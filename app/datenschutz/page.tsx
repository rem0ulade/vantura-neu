import type { Metadata } from 'next'
import { LegalPage } from '@/components/LegalPage'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Datenschutz',
  robots: { index: false, follow: true },
}

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <h2>1. Verantwortlicher</h2>
      <p>
        Jonathan Kokalj<br />
        Moorkampshöhe 5<br />
        25462 Rellingen, Deutschland<br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
        Telefon: <a href="tel:+4915129833507">+49 151 29833507</a>
      </p>

      <h2>2. Bereitstellung der Website</h2>
      <p>
        Diese Website wird über GitHub Pages bereitgestellt. Beim Aufruf verarbeitet GitHub
        technische Zugriffsdaten wie deine IP-Adresse, den Zeitpunkt, die aufgerufene Seite und
        Angaben zum Browser. Die Datenverarbeitung dient der technischen Bereitstellung und
        Sicherheit der Website. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
        Dabei können Daten in den USA verarbeitet werden. Weitere Informationen zur Verarbeitung,
        Speicherdauer und internationalen Übermittlung findest du in der{' '}
        <a href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement">
          Datenschutzerklärung von GitHub
        </a>.
      </p>

      <h2>3. Kontaktaufnahme</h2>
      <p>
        Wenn du mich kontaktierst, verwende ich deine Kontaktdaten und den Inhalt deiner
        Nachricht, um deine Anfrage zu bearbeiten. Bei vorvertraglichen Anfragen ist die
        Rechtsgrundlage Art. 6 Abs. 1 lit. b DSGVO. Für sonstige Anfragen ist es mein berechtigtes
        Interesse an der Beantwortung nach Art. 6 Abs. 1 lit. f DSGVO.
        Ich speichere die Daten so lange, wie sie zur Bearbeitung oder aufgrund gesetzlicher
        Pflichten erforderlich sind.
      </p>

      <h2>4. Terminbuchung über Calendly</h2>
      <p>
        Die Terminlinks führen auf eine externe Seite von Calendly, LLC (USA). Calendly ist
        auf dieser Website nicht eingebettet. Bei einer Buchung werden die angegebenen
        Kontaktdaten und Termininformationen für die Vorbereitung und Durchführung des
        Gesprächs verarbeitet. Du kannst stattdessen per E-Mail einen Termin vereinbaren.
        Weitere Informationen findest du in der{' '}
        <a href="https://calendly.com/legal/privacy-notice">Datenschutzerklärung von Calendly</a>.
      </p>

      <h2>5. Cookies und Tracking</h2>
      <p>Die Startseiten und diese Rechtstexte laden keine Analyse- oder Werbetracking-Skripte.</p>

      <h2>6. Deine Rechte</h2>
      <p>
        Du hast nach Maßgabe der DSGVO das Recht auf Auskunft, Berichtigung, Löschung,
        Einschränkung der Verarbeitung und Datenübertragbarkeit. Du kannst einer Verarbeitung
        auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO aus Gründen deiner besonderen Situation
        widersprechen. Schreib mir dafür an <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        Du kannst dich auch bei einer Datenschutzaufsichtsbehörde beschweren. In Schleswig-Holstein
        erreichst du das <a href="https://www.datenschutzzentrum.de">Unabhängige Landeszentrum für Datenschutz</a>.
      </p>
    </LegalPage>
  )
}
