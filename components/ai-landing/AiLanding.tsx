import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Boxes, Check, Compass, Minus, Plus, UsersRound } from 'lucide-react'
import { BOOKING_HREF, SITE } from '@/lib/site'
import { de, en } from './content'
import styles from './ai-landing.module.css'

const contactEmail = 'hello@jonathankokalj.com'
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
  const sectionIds = ['leistungen', 'beispiele', 'pakete', 'ablauf'].map(id => locale + '-' + id)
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
                <a className={styles.secondary} href={'#' + sectionIds[1]}>{t.examplesLink}<ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <ul className={styles.trust}>{t.trust.map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
            </div>
            <div className={styles.art}>
              <Image src={basePath + '/images/workflow-hero.webp'} width={1450} height={816}
                sizes="(max-width: 740px) 100vw, (max-width: 1280px) 55vw, 740px"
                priority alt="" />
            </div>
          </div>
        </section>

        <section className={styles.services} id={sectionIds[0]} aria-labelledby="services-title">
          <div className={styles.shell}>
            <h2 id="services-title">{t.servicesTitle}</h2>
            <p className={styles.sectionIntro}>{t.servicesIntro}</p>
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

        <section className={styles.examples} id={sectionIds[1]} aria-labelledby="examples-title">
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

        <section className={styles.packages} id={sectionIds[2]} aria-labelledby="packages-title">
          <div className={styles.shell}>
            <h2 id="packages-title">{t.packagesTitle}</h2>
            <p className={styles.sectionIntro}>{t.packagesIntro}</p>
            <div className={styles.packageGrid}>
              {t.packages.map(([title, scope, price, features], i) => (
                <article className={i === 1 ? styles.recommended : undefined} key={title}>
                  {i === 1 && <p className={styles.recommendation}>{t.recommended}</p>}
                  <h3>{title}</h3>
                  <p className={styles.scope}>{scope}</p>
                  <p className={styles.price}>{price}</p>
                  <ul>{features.map(feature => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
                </article>
              ))}
            </div>
            <p className={styles.pricingNote}>{t.pricingNote}</p>
          </div>
        </section>

        <section className={styles.process} id={sectionIds[3]} aria-labelledby="process-title">
          <div className={styles.shell}>
            <div className={styles.split}>
              <h2 id="process-title">{t.processTitle}</h2>
              <ol>{t.process.map(([title, description]) => (
                <li key={title}><strong>{title}</strong><p>{description}</p></li>
              ))}</ol>
            </div>
            <aside className={styles.about}>
              <h3>{t.aboutTitle}</h3>
              <p>{t.about}</p>
            </aside>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="contact-title">
          <div className={styles.shell + ' ' + styles.ctaInner}>
            <div><h2 id="contact-title">{t.closing}</h2><p>{t.closingText}</p></div>
            <div className={styles.contactActions}>
              <a className={styles.button} href={BOOKING_HREF}>{t.contact}<ArrowUpRight size={19} aria-hidden="true" /></a>
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </div>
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
