export const de = {
  nav: ['Leistungen', 'Beispiele', 'Zusammenarbeit'],
  contact: 'Kennenlernen',
  heroLabel: 'KI-Beratung & Automatisierung',
  title: ['KI, die Arbeit', 'abnimmt.'],
  intro: 'Ich helfe Unternehmen, sinnvolle KI-Anwendungen zu finden und in ihre Abläufe einzubauen. Vom ersten Test bis zu einem Workflow, den dein Team im Alltag nutzen kann.',
  work: 'Über einen Ablauf sprechen',
  examplesLink: 'Beispiele ansehen',
  servicesTitle: 'Wobei ich dir helfe.',
  services: [
    ['Klarheit gewinnen', 'Wir schauen, wo Arbeit liegen bleibt und welche Aufgabe sich für einen ersten KI-Test eignet. Du bekommst eine Reihenfolge, mit der dein Team direkt weiterarbeiten kann.'],
    ['Einen Workflow bauen', 'Ich verbinde die passenden Werkzeuge, baue einen ersten Ablauf und teste ihn mit deinem Team. Wir legen fest, welche Schritte automatisch laufen und wo jemand prüft.'],
    ['Das Team fit machen', 'Dein Team lernt den Ablauf an eigenen Beispielen kennen und bekommt eine Anleitung, mit der es ihn selbst bedienen und weiterentwickeln kann.'],
  ],
  examplesTitle: 'So könnte das bei dir aussehen.',
  examplesIntro: 'Beispielabläufe für typische Aufgaben in kleinen Unternehmen und Teams.',
  examples: [
    ['Anfragen vorsortieren', 'Das Postfach füllt sich, während dein Team gerade mit Kunden arbeitet.', ['Eine neue Anfrage kommt per E-Mail rein.', 'KI erkennt das Thema, fasst die Anfrage zusammen und erstellt einen Antwortentwurf.', 'Dein Team prüft und verschickt die Antwort.']],
    ['Berichte vorbereiten', 'Jede Woche sammelt jemand Daten aus denselben Quellen und schreibt die Zusammenfassung.', ['Die Zahlen werden aus den vereinbarten Quellen geladen.', 'Der Ablauf prüft die Daten und markiert auffällige Veränderungen.', 'Dein Team prüft die Hinweise und gibt den Bericht frei.']],
    ['Internes Wissen finden', 'Antworten liegen in Ordnern, Anleitungen und alten Nachrichten verteilt.', ['Ein Teammitglied stellt eine Frage.', 'Der Assistent sucht in freigegebenen Dokumenten und nennt die Quellen.', 'Für offene Fragen bleibt eine Ansprechperson zuständig.']],
  ],
  processTitle: 'Ein sinnvoller erster Schritt.',
  processText: 'Wir nehmen einen konkreten Ablauf aus deinem Alltag. Gemeinsam klären wir, wie oft er anfällt, welche Daten er braucht und woran wir erkennen, ob der Test sich lohnt.',
  process: ['Ablauf auswählen', 'Am Beispiel testen', 'Im Team einführen'],
  closing: 'Was kostet dein Team jede Woche Zeit?',
  closingText: 'Bring den Ablauf mit ins Kennenlernen. Wir schauen, welcher erste Schritt sich dafür anbietet.',
  legal: ['Impressum', 'Datenschutz'],
} as const

type LandingCopy = {
  nav: readonly string[]
  contact: string
  heroLabel: string
  title: readonly string[]
  intro: string
  work: string
  examplesLink: string
  servicesTitle: string
  services: readonly (readonly [string, string])[]
  examplesTitle: string
  examplesIntro: string
  examples: readonly (readonly [string, string, readonly string[]])[]
  processTitle: string
  processText: string
  process: readonly string[]
  closing: string
  closingText: string
  legal: readonly string[]
}

export const en: LandingCopy = {
  nav: ['Services', 'Examples', 'How we work'],
  contact: 'Get in touch',
  heroLabel: 'AI consulting & automation',
  title: ['AI that takes', 'work off your plate.'],
  intro: 'I help businesses find practical uses for AI and put them to work. From a first test to a workflow your team can use in its day-to-day work.',
  work: 'Talk about a workflow',
  examplesLink: 'Explore examples',
  servicesTitle: 'How I can help.',
  services: [
    ['Find a place to start', 'We look at where work gets held up and which task suits a first AI test. You get a clear set of priorities your team can act on.'],
    ['Build a workflow', 'I connect the right tools, build a first workflow and test it with your team. We agree what runs automatically and where someone reviews the result.'],
    ['Help your team run it', 'Your team learns the workflow using its own examples and gets a guide to run and improve it on its own.'],
  ],
  examplesTitle: 'What this could look like.',
  examplesIntro: 'Example workflows for common tasks in small businesses and teams.',
  examples: [
    ['Triage incoming enquiries', 'The inbox fills up while your team is busy working with customers.', ['A new enquiry comes in by email.', 'AI identifies the topic, summarises the request and drafts a reply.', 'Your team reviews and sends the reply.']],
    ['Prepare recurring reports', 'Every week someone collects figures from the same sources and writes the summary.', ['Figures are pulled from the agreed sources.', 'The workflow checks the numbers and flags unusual changes.', 'Your team reviews the findings and approves the report.']],
    ['Find internal answers', 'Answers are scattered across folders, documents and old messages.', ['Someone on the team asks a question.', 'The assistant searches approved documents and cites its sources.', 'A person remains responsible for questions that need follow-up.']],
  ],
  processTitle: 'A practical first step.',
  processText: 'We start with one workflow from your day-to-day work. Together we look at how often it comes up, which data it needs and how we’ll know if the test is worth pursuing.',
  process: ['Choose a workflow', 'Test with a real example', 'Introduce it to the team'],
  closing: 'What takes up your team’s time every week?',
  closingText: 'Bring that workflow to an introductory call. We’ll identify a useful first step together.',
  legal: ['Legal notice', 'Privacy'],
}
