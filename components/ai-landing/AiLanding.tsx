import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Boxes, Compass, Minus, Plus, UsersRound } from 'lucide-react'
import { BOOKING_HREF, SITE } from '@/lib/site'
import { de, en } from './content'
import styles from './ai-landing.module.css'

const sectionIds = ['leistungen', 'beispiele', 'ablauf']
const serviceIcons = [Compass, Boxes, UsersRound]
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function landingMetadata(locale: 'de' | 'en') {
  const title = locale === 'de' ? 'KI-Beratung und Workflows · Jonathan Kokalj' : 'AI consulting and workflows · Jonathan Kokalj'
  const description = locale === 'de' ? de.intro : en.intro
  const canonical = locale === 'de' ? '/' : '/en/'
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: { de: '/', en: '/en/', 'x-default': '/' } },
    robots: { index: true, follow: true },
    openGraph: { title, description, siteName: 'Jonathan Kokalj', locale: locale === 'de' ? 'de_DE' : 'en_GB', url: new URL(canonical, SITE.url).href },
    twitter: { card: 'summary' as const, title, description },
  }
}

export function AiLanding({ locale }: { locale: 'de' | 'en' }) {
  const t = locale === 'de' ? de : en
  const other = locale === 'de' ? 'en' : 'de'
  return (
    <div lang={locale} className={styles.site}>
      <a className={styles.skip} href="#inhalt">{locale === 'de' ? 'Zum Inhalt' : 'Skip to content'}</a>
      <header className={styles.header}>
        <div className={styles.shell + ' ' + styles.headerInner}>
          <Link href={locale === 'de' ? '/' : '/en/'} className={styles.brand}>
            <span className={styles.mark} aria-hidden="true">↗</span>
            Jonathan Kokalj
          </Link>
          <nav className={styles.nav} aria-label={locale === 'de' ? 'Hauptnavigation' : 'Main navigation'}>
            {t.nav.map((label, i) => <a href={'#' + sectionIds[i]} key={label}>{label}</a>)}
          </nav>
          <div className={styles.headerActions}>
            <Link href={other === 'en' ? '/en/' : '/'} hrefLang={other} lang={other} className={styles.lang}
              aria-label={other === 'en' ? 'Read in English' : 'Auf Deutsch lesen'}>{other.toUpperCase()}</Link>
            <a className={styles.headerContact} href={BOOKING_HREF}>{t.contact}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </header>

      <main id="inhalt">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.shell + ' ' + styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>{t.heroLabel}</p>
              <h1 id="hero-title">{t.title[0]}<br />{' '}<span>{t.title[1]}</span></h1>
              <p className={styles.intro}>{t.intro}</p>
              <div className={styles.actions}>
                <a className={styles.button} href={BOOKING_HREF}>{t.work}<ArrowUpRight size={19} aria-hidden="true" /></a>
                <a className={styles.secondary} href="#beispiele">{t.examplesLink}<ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
            <div className={styles.art}>
              <Image src={basePath + '/images/workflow-hero.webp'} width={1450} height={816}
                sizes="(max-width: 740px) 100vw, (max-width: 1280px) 55vw, 740px"
                priority alt="" />
            </div>
          </div>
        </section>

        <section className={styles.services} id="leistungen" aria-labelledby="services-title">
          <div className={styles.shell}>
            <h2 id="services-title">{t.servicesTitle}</h2>
            <div className={styles.serviceGrid}>
              {t.services.map(([title, text], i) => {
                const Icon = serviceIcons[i]
                return (
                  <article key={title}>
                    <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className={styles.examples} id="beispiele" aria-labelledby="examples-title">
          <div className={styles.shell + ' ' + styles.split}>
            <div>
              <h2 id="examples-title">{t.examplesTitle}</h2>
              <p>{t.examplesIntro}</p>
            </div>
            <div className={styles.exampleList}>
              {t.examples.map(([title, text, steps], index) => (
                <details key={title} name="workflow-example" open={index === 0}>
                  <summary>
                    <h3>{title}</h3>
                    <Plus className={styles.plus} size={20} aria-hidden="true" />
                    <Minus className={styles.minus} size={20} aria-hidden="true" />
                  </summary>
                  <div className={styles.exampleContent}>
                    <p>{text}</p>
                    <ol>
                      {steps.map((step, i) => (
                        <li key={step}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{step}</li>
                      ))}
                    </ol>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.process} id="ablauf" aria-labelledby="process-title">
          <div className={styles.shell + ' ' + styles.split}>
            <h2 id="process-title">{t.processTitle}</h2>
            <div>
              <p>{t.processText}</p>
              <ol>{t.process.map(step => <li key={step}>{step}</li>)}</ol>
            </div>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="contact-title">
          <div className={styles.shell + ' ' + styles.ctaInner}>
            <div><h2 id="contact-title">{t.closing}</h2><p>{t.closingText}</p></div>
            <a className={styles.button} href={BOOKING_HREF}>{t.contact}<ArrowUpRight size={19} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.shell + ' ' + styles.headerInner}>
          <span>Jonathan Kokalj</span>
          <div><Link href="/impressum/">{t.legal[0]}</Link><Link href="/datenschutz/">{t.legal[1]}</Link></div>
        </div>
      </footer>
    </div>
  )
}
