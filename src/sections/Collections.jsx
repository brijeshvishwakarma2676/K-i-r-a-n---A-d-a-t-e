import { Link } from 'react-router'
import { Reveal, SplitText } from '../components/Motion'
import { artist } from '../data/site'
import { projectBySlug, workPath } from '../data/projects'
import { useT } from '../i18n'

/*
  Collections: who has Kiran Adate's work, and which work. Each client or collector with the works
  made for them, each work linked to its page where it has one; then the collectors named in his
  resume whose works are not yet known, in one line. On About, after his statement. It takes its
  colours from the room it stands in (dark or light).
*/
const worksOf = (c) =>
  c.works.map((w) => {
    const p = w.slug && projectBySlug[w.slug]
    return p ? { key: p.slug, title: p.title, year: p.year, to: workPath(p) } : { key: w.title, title: w.title, year: w.year }
  })

export default function Collections({ className = '' }) {
  const t = useT()
  const others = artist.privateCollections || []
  return (
    <section aria-labelledby="collections-title" className={`wrap pb-28 pt-4 md:pb-40 ${className}`}>
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <div className="col-span-12 md:col-span-4">
          <p className="caption">{t('Collections')}</p>
          <SplitText as="h2" id="collections-title" className="display mt-3 text-[clamp(2.2rem,1.4rem+2.8vw,3.8rem)] leading-[1.02] [text-wrap:balance]" text="In the collections of" />
        </div>
        <div className="col-span-12 md:col-span-8">
          <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
            {artist.collections.map((c, i) => (
              <Reveal as="li" key={c.name} delay={(i % 2) * 0.08} className="border-b border-stone py-5 sm:[&:nth-child(-n+2)]:border-t [&:first-child]:border-t">
                <p className="label-title text-[clamp(1.35rem,1.1rem+0.8vw,1.75rem)] leading-tight">{t(c.name)}</p>
                <ul className="mt-2 space-y-1 text-[0.95rem]">
                  {worksOf(c).map((w) => (
                    <li key={w.key}>
                      {w.to ? <Link to={w.to} className="text-link">{t(w.title)}</Link> : t(w.title)}
                      {w.year ? <span className="caption ml-2 tabular-nums">{t(String(w.year))}</span> : null}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
          {others.length > 0 && (
            <Reveal as="p" className="mt-8 max-w-[60ch] text-[0.98rem] text-ink-soft">
              {t('Also in the private collections of {names}.', { names: others.join(', ') })}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
