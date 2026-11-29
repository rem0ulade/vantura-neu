'use client'

import { useRef, useState } from 'react'
import styles from './inquiry-workshop.module.css'

const copy = {
  de: {
    title: 'Anfragewerkstatt', caption: 'Interaktive Demo mit Beispieldaten', sampleLabel: 'Beispielmail wählen',
    names: ['Ersatzteilanfrage','Materialmuster'], views: ['E-Mail','Entwurf'], viewLabel: 'Ansicht',
    inbox: 'Eingang', prepare: 'Entwurf vorbereiten', editMail: 'Beispielmail bearbeiten',
    hint: 'Ändere etwa die Menge oder lass die Adresse weg und starte den Ablauf neu.',
    result: 'Antwortentwurf', empty: 'Starte mit „Entwurf vorbereiten“. Du siehst dann, welche Angaben übernommen wurden und wo eine Rückfrage fehlt.',
    fields: ['Artikel','Menge','Lieferwunsch','Lieferadresse'],
    open: ['Artikel erfragen','Menge erfragen','Genaues Datum erfragen','Lieferadresse erfragen'],
    missing: 'Nicht angegeben', editReply: 'Deine Antwort bearbeiten',
    check: 'Ich habe die Antwort und die offenen Punkte geprüft.', download: 'Entwurf herunterladen',
    file: 'Antwortentwurf.txt', awaiting: 'Prüfung offen', checked: 'Geprüft',
    private: 'Deine Eingaben bleiben im Browser. Die Demo versendet keine E-Mail.',
    start: 'Der Entwurf ist bereit zur Prüfung.', edited: 'Mail geändert. Erstelle einen neuen Entwurf.',
    export: 'Entwurf als Textdatei bereitgestellt.',
    samples: [
      'Betreff: Filterpatronen F-240\n\nGuten Tag,\nfür die nächste Wartung brauchen wir Ersatzteile.\nArtikel: Filterpatronen F-240\nMenge: 12 Stück\nLieferwunsch: möglichst bis Freitag\n\nKönnen Sie uns ein Angebot schicken?\nViele Grüße\nM. Weber',
      'Betreff: Muster zur Freigabe\n\nHallo,\nwir würden gern vorab die Haptik prüfen.\nArtikel: Materialmuster MX-8\nMenge: 4 Stück\nLieferwunsch: 18. Dezember\nLieferadresse: Werk 2, Musterstraße 11, Hamburg\n\nDanke und viele Grüße\nN. Aydin',
    ],
    reply: (article:string, quantity:string, date:string, address:string, hasDate:boolean) => [
      'Guten Tag,','',
      article ? `vielen Dank für Ihre Anfrage zu ${article}${quantity ? ` (${quantity})` : ''}.` : 'vielen Dank für Ihre Anfrage. Um welchen Artikel geht es genau?',
      quantity ? '' : 'Welche Menge benötigen Sie?',
      hasDate ? `Den gewünschten Termin am ${date} prüfen wir.` : 'Welches Lieferdatum haben Sie im Blick?',
      address ? `Als Lieferadresse habe ich „${address}“ vorgemerkt.` : 'Können Sie uns bitte die Lieferadresse nennen?',
      '', 'Wir prüfen die Verfügbarkeit und melden uns mit einem Angebot.', '', 'Viele Grüße',
    ],
  },
  en: {
    title: 'Try an enquiry workflow', caption: 'Interactive demo with sample data', sampleLabel: 'Choose a sample email',
    names: ['Spare parts enquiry','Material samples'], views: ['Email','Draft'], viewLabel: 'View',
    inbox: 'Inbox', prepare: 'Prepare a reply', editMail: 'Edit the sample email',
    hint: 'Change the quantity or remove the address, then prepare a new reply.',
    result: 'Draft reply', empty: 'Choose “Prepare a reply” to see which details were extracted and what still needs a follow-up question.',
    fields: ['Item','Quantity','Requested delivery','Delivery address'],
    open: ['Ask for the item','Ask for the quantity','Ask for an exact date','Ask for the delivery address'],
    missing: 'Not provided', editReply: 'Edit your reply',
    check: 'I have reviewed the reply and the outstanding points.', download: 'Download draft',
    file: 'draft-reply.txt', awaiting: 'Review needed', checked: 'Reviewed',
    private: 'Your input stays in this browser. The demo does not send email.',
    start: 'The draft is ready for review.', edited: 'Email changed. Prepare a new draft.',
    export: 'Draft provided as a text file.',
    samples: [
      'Subject: F-240 filter cartridges\n\nHello,\nwe need spare parts for our next service.\nItem: F-240 filter cartridges\nQuantity: 12 units\nRequested delivery: by Friday if possible\n\nCould you send us a quote?\nBest,\nM. Weber',
      'Subject: Samples for approval\n\nHello,\nwe would like to check how the material feels.\nItem: MX-8 material samples\nQuantity: 4 units\nRequested delivery: 18 December\nDelivery address: Site 2, Sample Street 11, Hamburg\n\nThanks,\nN. Aydin',
    ],
    reply: (article:string, quantity:string, date:string, address:string, hasDate:boolean) => [
      'Hello,','',
      article ? `Thank you for your enquiry about ${article}${quantity ? ` (${quantity})` : ''}.` : 'Thank you for your enquiry. Could you confirm which item you need?',
      quantity ? '' : 'How many units do you need?',
      hasDate ? `We’ll check whether we can deliver on ${date}.` : 'What exact delivery date do you have in mind?',
      address ? `I’ve noted the delivery address as ${address}.` : 'Could you share the delivery address?',
      '', 'We’ll check availability and get back to you with a quote.', '', 'Best regards',
    ],
  },
} as const

const months = 'januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|january|february|march|may|june|july|october|december'
const calendarDate = new RegExp(`\\b(?:\\d{4}-\\d{2}-\\d{2}|\\d{1,2}[./]\\d{1,2}[./]|\\d{1,2}\\.?\\s+(?:${months})\\b|(?:${months})\\s+\\d{1,2}\\b)`, 'i')

function readField(text: string, label: string) {
  const line = text.split(/\r?\n/).find(part => part.trimStart().toLowerCase().startsWith(label.toLowerCase() + ':'))
  return line ? line.slice(line.indexOf(':') + 1).trim() : ''
}

export function InquiryWorkshop({ locale }: { locale: 'de' | 'en' }) {
  const t = copy[locale]
  const [sample, setSample] = useState(0)
  const [message, setMessage] = useState<string>(t.samples[0])
  const [view, setView] = useState<'mail' | 'result'>('mail')
  const [result, setResult] = useState<{ values: string[], open: boolean[] } | null>(null)
  const [reply, setReply] = useState('')
  const [reviewed, setReviewed] = useState(false)
  const [status, setStatus] = useState('')
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const readyToDownload = reviewed && Boolean(reply.trim())

  function prepare() {
    const [article, quantity, date, address] = t.fields.map(label => readField(message, label))
    const hasDate = calendarDate.test(date)
    setResult({ values: [article, quantity, date, address], open: [!article, !quantity, !hasDate, !address] })
    const lines = t.reply(article, quantity, date, address, hasDate)
    setReply(lines.filter((line, index) => line || index === 1 || index === lines.length - 4 || index === lines.length - 2).join('\n'))
    setReviewed(false)
    setView('result')
    setStatus(t.start)
    requestAnimationFrame(() => {
      const heading = resultHeading.current
      if (!heading) return
      heading.focus({ preventScroll: true })
      if (matchMedia('(max-width: 660px)').matches) heading.scrollIntoView({ block: 'nearest' })
    })
  }

  function download() {
    if (!readyToDownload) return
    const url = URL.createObjectURL(new Blob([reply], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = t.file
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatus(t.export)
  }

  return (
    <section className={styles.section} id={locale + '-demo'} aria-labelledby="workshop-title">
      <div className={styles.stage}>
        <div className={styles.desk} data-view={view}>
          <div className={styles.header}>
            <div><h2 id="workshop-title">{t.title}</h2><p>{t.caption}</p></div>
            <select className={styles.sample} value={sample} aria-label={t.sampleLabel} onChange={event => {
              const index = Number(event.target.value)
              setSample(index)
              setMessage(t.samples[index])
              setResult(null)
              setReviewed(false)
              setView('mail')
              setStatus('')
            }}>
              {t.names.map((name,index) => <option key={name} value={index}>{name}</option>)}
            </select>
          </div>
          <div className={styles.tabs} role="group" aria-label={t.viewLabel}>
            {(['mail','result'] as const).map((tab,index) =>
              <button key={tab} type="button" aria-controls={'workshop-' + tab} aria-pressed={view === tab} onClick={() => setView(tab)}>{t.views[index]}</button>
            )}
          </div>
          <div className={styles.body}>
            <section className={styles.lane} id="workshop-mail" data-panel="mail">
              <h3>{t.inbox}</h3>
              <button type="button" className={styles.prepare} disabled={!message.trim()} onClick={prepare}>{t.prepare} <span aria-hidden="true">→</span></button>
              <label htmlFor="workshop-message">{t.editMail}</label>
              <textarea id="workshop-message" rows={7} value={message} onChange={event => {
                setMessage(event.target.value)
                if (result) {
                  setResult(null)
                  setReviewed(false)
                  setStatus(t.edited)
                }
              }} />
              <p className={styles.hint}>{t.hint}</p>
            </section>
            <section className={styles.lane} id="workshop-result" data-panel="result">
              <div className={styles.laneHead}>
                <h3 ref={resultHeading} tabIndex={-1}>{t.result}</h3>
                {result && <span>{readyToDownload ? t.checked : t.awaiting}</span>}
              </div>
              {result ? <div className={styles.result}>
                <dl className={styles.findings}>
                  {result.values.map((value,index) => (
                    <div key={t.fields[index]} data-open={result.open[index]}>
                      <dt>{t.fields[index]}</dt>
                      <dd>{value || t.missing}{result.open[index] && <span>{t.open[index]}</span>}</dd>
                    </div>
                  ))}
                </dl>
                <label htmlFor="workshop-reply">{t.editReply}</label>
                <textarea id="workshop-reply" rows={7} value={reply} onChange={event => {
                  setReply(event.target.value)
                  setReviewed(false)
                }} />
                <label className={styles.check}><input type="checkbox" checked={reviewed} onChange={event => setReviewed(event.target.checked)} />{t.check}</label>
                <button className={styles.download} type="button" onClick={download} disabled={!readyToDownload}>{t.download} <span aria-hidden="true">↓</span></button>
              </div> : <p className={styles.empty}>{t.empty}</p>}
            </section>
          </div>
          <p className={styles.status} role="status">{status || t.private}</p>
        </div>
      </div>
    </section>
  )
}
