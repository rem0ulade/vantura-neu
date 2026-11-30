export function ClosedSite({ locale = 'de' }: { locale?: 'de' | 'en' }) {
  const english = locale === 'en'

  return (
    <div lang={locale} className="flex min-h-svh flex-col bg-[#111111] px-6 text-[#f5f5f5] sm:px-12">
      <header className="py-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
        Jonathan Kokalj
      </header>
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center py-16">
        <h1 className="max-w-3xl text-[clamp(2.5rem,8vw,6rem)] font-semibold leading-[1.05] tracking-[-0.06em]">
          {english ? 'You can find me here now.' : 'Ihr findet mich jetzt hier.'}
        </h1>
        <a className="mt-8 inline-flex min-h-12 w-fit items-center gap-3 rounded-md bg-white px-4 py-3 text-base font-semibold text-[#111111] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="https://www.jonathankokalj.com/">
          jonathankokalj.com <span aria-hidden="true">↗</span>
        </a>
      </main>
      <footer className="flex flex-wrap gap-x-6 gap-y-2 py-8 text-xs text-white/50">
        <a className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-white" href="/impressum/">{english ? 'Legal notice' : 'Impressum'}</a>
        <a className="underline-offset-4 hover:text-white hover:underline focus-visible:outline-white" href="/datenschutz/">{english ? 'Privacy policy' : 'Datenschutz'}</a>
      </footer>
    </div>
  )
}
