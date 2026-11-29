type Service = readonly [title: string, description: string]
type Example = readonly [title: string, situation: string, steps: readonly string[]]
type Package = readonly [title: string, scope: string, price: string, features: readonly string[]]

type LandingCopy = {
  nav: readonly string[]
  contact: string
  heroLabel: string
  title: readonly [string, string]
  intro: string
  trust: readonly string[]
  work: string
  examplesLink: string
  servicesTitle: string
  servicesIntro: string
  services: readonly Service[]
  examplesTitle: string
  examplesIntro: string
  examples: readonly Example[]
  packagesTitle: string
  packagesIntro: string
  packages: readonly Package[]
  recommended: string
  pricingNote: string
  processTitle: string
  process: readonly Service[]
  aboutTitle: string
  about: string
  closing: string
  closingText: string
  legal: readonly string[]
}

export const de: LandingCopy = {
  nav: ['Leistungen', 'Beispiele', 'Pakete', 'Ablauf'],
  contact: 'Kennenlernen',
  heroLabel: 'KI-Beratung & Workflows für KMU',
  title: ['KI, die im Alltag', 'Arbeit abnimmt.'],
  intro: 'Ich baue KI-Workflows für kleine und mittlere Unternehmen. Ich richte die passende Plattform ein, etwa Langdock mit EU-Hosting, binde deine Werkzeuge an und übergebe den Ablauf an dein Team. Datenschutz und Prüfschritte klären wir vorab.',
  trust: ['EU-Hosting & DSGVO-Check', 'Feste Prüfschritte statt Blindflug', 'Klarer Festpreis zum Start'],
  work: 'Über einen Ablauf sprechen',
  examplesLink: 'Beispielabläufe ansehen',
  servicesTitle: 'Mehr als eine Prompt-Vorlage. Ein Ablauf, der im Tagesgeschäft trägt.',
  servicesIntro: 'Ich baue den Workflow mit deinen Daten, Werkzeugen und Zuständigkeiten. Dein Team weiß, wann es eingreifen muss und wie es den Ablauf selbst betreibt.',
  services: [
    ['Klarheit gewinnen', 'Im Potenzial-Check schauen wir, wo dein Team regelmäßig Zeit verliert. Du bekommst eine Prioritätenliste und einen Plan für den ersten KI-Einsatz.'],
    ['Workflows bauen & anbinden', 'Ich richte die Plattform ein, verbinde deine Werkzeuge und baue den Ablauf. Wir legen fest, was automatisch läuft und welche Ergebnisse ein Mensch prüft.'],
    ['Das Team fit machen', 'Dein Team trainiert den Ablauf an eigenen Fällen und bekommt eine Anleitung, um ihn selbst zu bedienen und weiterzuentwickeln.'],
  ],
  examplesTitle: 'So sieht das im Alltag aus.',
  examplesIntro: 'Vier typische KI-Workflows für kleine und mittlere Unternehmen. Dein Team prüft die Ergebnisse und gibt sie frei.',
  examples: [
    ['Anfragen & E-Mails vorsortieren', 'Das Postfach füllt sich, während dein Team im Kundengeschäft steckt.', ['Eine neue Anfrage geht per E-Mail oder Formular ein.', 'Der Workflow erkennt das Anliegen, zieht passende Infos aus freigegebenen Unterlagen und legt einen Antwortentwurf bereit.', 'Dein Team prüft den Entwurf und verschickt die Antwort.']],
    ['Wiederkehrende Berichte vorbereiten', 'Jede Woche sammelt jemand Zahlen aus denselben Quellen und schreibt die Zusammenfassung.', ['Die Zahlen werden aus den vereinbarten Quellen geladen.', 'Der Ablauf prüft die Werte, markiert Ausreißer und formuliert die wichtigsten Punkte vor.', 'Dein Team prüft die Hinweise und gibt den Bericht frei.']],
    ['Internes Wissen sofort finden', 'Antworten stecken verteilt in Handbüchern, Ordnern und alten Nachrichten.', ['Ein Teammitglied stellt dem Wissensassistenten eine Frage.', 'Der Assistent durchsucht freigegebene Firmendokumente und nennt die genaue Quelle.', 'Für offene Fragen bleibt eine Ansprechperson zuständig.']],
    ['Angebote, Bestellungen & Belege vorprüfen', 'Dokumente müssen von Hand gelesen, abgetippt und verglichen werden.', ['Ein Angebot, eine Bestellung oder eine Rechnung geht ein.', 'Der Workflow liest Positionen, Beträge und Fristen aus und markiert Unstimmigkeiten.', 'Dein Team kontrolliert die markierten Punkte und übernimmt die Daten.']],
  ],
  packagesTitle: 'Klare Pakete statt offener Stundenzettel.',
  packagesIntro: 'Du startest mit einem konkreten Ablauf. Umfang und Festpreis stehen vorab fest.',
  packages: [
    ['Potenzial-Check', '1 Woche · Orientierung', 'ab 890 € netto', ['90 Minuten Analyse deiner Abläufe', 'Die drei sinnvollsten KI-Anwendungsfälle', 'Bauplan für den ersten Workflow mit Datenschutz- und Tool-Empfehlung']],
    ['Workflow-Sprint', '2-3 Wochen · ein fertiger Ablauf', 'ab 2.900 € netto', ['Langdock-Setup mit EU-Hosting, Rollen und Rechten', 'Einen Ablauf bauen und an deine Werkzeuge anbinden', 'Feste Prüfschritte, Testlauf, Team-Schulung und Anleitung']],
    ['Team-Ausbau & Begleitung', 'Nach Bedarf · Skalierung', 'Individuell', ['Weitere Abläufe und Abteilungen anbinden', 'Interne Ansprechpersonen schulen', 'Laufende Pflege und Qualitätskontrolle als monatliche Begleitung']],
  ],
  recommended: 'Empfohlen zum Start',
  pricingNote: 'Potenzial-Check und Workflow-Sprint zum vereinbarten Festpreis. Lizenzkosten für externe Werkzeuge kommen gegebenenfalls hinzu.',
  processTitle: 'So läuft die Zusammenarbeit.',
  process: [
    ['Ablauf auswählen', 'Wir starten mit einem Prozess, der dein Team jede Woche Zeit kostet.'],
    ['Am echten Beispiel bauen', 'Ich richte den Workflow ein. Gemeinsam testen wir ihn an realen Aufgaben mit festen Prüfschritten.'],
    ['Im Team verankern', 'Dein Team übernimmt den Ablauf mit einer Anleitung für den eigenen Betrieb.'],
  ],
  aboutTitle: 'Pragmatische Umsetzung statt KI-Hype.',
  about: 'Ich bin Jonathan Kokalj. Seit über zehn Jahren arbeite ich mit Daten, Reporting und automatisierten Abläufen. Ich helfe deinem Team, Routinearbeit zu reduzieren und Ergebnisse nachvollziehbar zu prüfen. Wo Daten verarbeitet werden und wer Zugriff bekommt, klären wir von Anfang an.',
  closing: 'Welcher Ablauf kostet dein Team jede Woche unnötig Zeit?',
  closingText: 'Bring ihn mit ins kostenlose 30-Minuten-Kennenlernen. Wir schauen, wie ein erster Workflow dafür aussehen kann.',
  legal: ['Impressum', 'Datenschutz'],
}

export const en: LandingCopy = {
  nav: ['Services', 'Examples', 'Packages', 'How we work'],
  contact: 'Book a call',
  heroLabel: 'AI consulting & workflows for SMEs',
  title: ['AI that takes work', 'off your plate.'],
  intro: 'I build AI workflows for small and midsize businesses. I set up the right platform, such as Langdock with EU hosting, connect your existing tools and hand over the workflow to your team. We agree on data protection and review steps up front.',
  trust: ['EU hosting & GDPR review', 'Defined human review steps', 'An agreed fixed price to start'],
  work: 'Talk about a workflow',
  examplesLink: 'Explore examples',
  servicesTitle: 'Beyond prompt templates. Workflows your team can run every day.',
  servicesIntro: 'I build the workflow around your data, tools and responsibilities. Your team knows when to step in and how to run it.',
  services: [
    ['Find a place to start', 'We identify where your team loses time. You get a ranked list of opportunities and a plan for the first use of AI.'],
    ['Build and connect a workflow', 'I set up the platform, connect your tools and build the workflow. We agree what runs automatically and where someone reviews the results.'],
    ['Help your team run it', 'Your team practises with its own cases and gets a guide to run and improve the workflow.'],
  ],
  examplesTitle: 'What it looks like at work.',
  examplesIntro: 'Four common AI workflows for small and midsize businesses. Your team reviews and approves the results.',
  examples: [
    ['Triage enquiries and emails', 'The inbox fills up while your team is busy with customers.', ['A new enquiry comes in by email or through a form.', 'The workflow identifies the topic, checks approved documents and drafts a reply.', 'Your team reviews and sends the reply.']],
    ['Prepare recurring reports', 'Every week someone collects figures from the same sources and writes the summary.', ['Figures are pulled from the agreed sources.', 'The workflow checks the data, flags outliers and drafts the main findings.', 'Your team reviews the findings and approves the report.']],
    ['Find internal answers quickly', 'Answers are scattered across folders, handbooks and old messages.', ['A team member asks the knowledge assistant a question.', 'The assistant searches approved documents and cites its sources.', 'A person remains responsible for questions that need follow-up.']],
    ['Check quotes, orders and invoices', 'Someone has to read, transcribe and compare documents by hand.', ['A quote, order or invoice comes in.', 'The workflow extracts line items, amounts and deadlines and flags discrepancies.', 'Your team checks the flagged points before using the data.']],
  ],
  packagesTitle: 'Clear packages with an agreed scope.',
  packagesIntro: 'Start with one real workflow. We agree the scope and fixed price up front.',
  packages: [
    ['Opportunity check', '1 week · assessment', 'from €890 excl. VAT', ['90-minute review of your workflows', 'The three most useful AI opportunities', 'A plan for the first workflow with tool and data protection recommendations']],
    ['Workflow sprint', '2-3 weeks · one working workflow', 'from €2,900 excl. VAT', ['Langdock setup with EU hosting and access roles', 'One workflow built and connected to your tools', 'Human review steps, testing, team training and a guide']],
    ['Team rollout & support', 'As needed · expansion', 'Custom pricing', ['Expand to more workflows and departments', 'Train internal points of contact', 'Monthly support for maintenance and quality checks']],
  ],
  recommended: 'Recommended starting point',
  pricingNote: 'The opportunity check and workflow sprint have an agreed fixed price. Third-party licences may cost extra.',
  processTitle: 'How we work together.',
  process: [
    ['Choose a workflow', 'We start with one process that takes up your team’s time every week.'],
    ['Build with a real example', 'I set up the workflow and we test it on real tasks with defined review steps.'],
    ['Introduce it to the team', 'Your team takes ownership with a practical guide for day-to-day use.'],
  ],
  aboutTitle: 'Practical implementation for your team.',
  about: 'I’m Jonathan Kokalj. I’ve worked with data, reporting and automated workflows for over ten years. I help teams reduce routine work and review results with confidence. We agree where data is processed and who can access it from the start.',
  closing: 'What takes up your team’s time every week?',
  closingText: 'Bring that workflow to a free 30-minute introductory call. We’ll work out what a first workflow could look like.',
  legal: ['Legal notice', 'Privacy'],
}
