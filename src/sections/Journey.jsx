import { Link } from 'react-router'
import ArtImage from '../components/ArtImage'
import { Reveal } from '../components/Motion'
import { artist, site } from '../data/site'
import { dateRange, exhibitions, placeOf } from '../data/exhibitions'
import { projectBySlug, workPath } from '../data/projects'
import { useLang, useT } from '../i18n'

/*
  Journey (About, 2026-12-02): his record as one timeline, year by year from the first award to
  now, in place of separate lists. It is made from the same data as before, nothing typed twice:
    education, studio founding, awards                     artist.education, site.since, artist.awards
    works (with a small photograph when they have a page)  artist.majorCommissions, artist.publicWorks
    exhibitions (each opens its own page)                  exhibitions.js
  Entries without a year are gathered at the end, under "Undated".
*/
const yearOf = (y) => parseInt(String(y ?? ''), 10) || null

function entries() {
  const list = [
    { year: artist.education.year, kind: 'Education', title: artist.education.course, place: artist.education.school },
    { year: site.since, kind: 'Studio', title: site.studio, place: site.basedIn, founded: true },
    ...artist.awards.map((a) => ({ year: a.year, kind: 'Award', title: a.text })),
  ]
  // Works: the major commissions, then any public work not already among them.
  const seen = new Set()
  for (const w of [...artist.majorCommissions, ...artist.publicWorks]) {
    if (w.slug && seen.has(w.slug)) continue
    if (w.slug) seen.add(w.slug)
    const p = w.slug && projectBySlug[w.slug]
    list.push({ year: w.year, label: w.year, kind: 'Work', title: p ? p.title : w.title, place: w.place, project: p })
  }
  for (const x of exhibitions) {
    list.push({ year: x.start, kind: x.kind, title: x.title, exhibition: x, to: `/exhibitions/${x.slug}`, solo: /solo/i.test(x.kind) })
  }
  // Group by year, oldest first; undated last.
  const groups = new Map()
  for (const e of list) {
    const y = yearOf(e.year)
    if (!groups.has(y)) groups.set(y, [])
    groups.get(y).push(e)
  }
  return [...groups.entries()].sort(([a], [b]) => (a ?? 1e4) - (b ?? 1e4))
}

const JOURNEY = entries()
const KIND_ORDER = ['Education', 'Studio', 'Work', 'Award']
const rank = (e) => (KIND_ORDER.includes(e.kind) ? KIND_ORDER.indexOf(e.kind) : 1.5) // exhibitions after works

// `shown`: ids of photographs the page already shows elsewhere; those works get no thumbnail here,
// so no photograph appears twice on a page.
export default function Journey({ shown = new Set() }) {
  const t = useT()
  const { lang } = useLang()
  return (
    <ol aria-label={t('Journey')}>
      {JOURNEY.map(([year, items]) => (
        <Reveal as="li" key={year ?? 'undated'} className="grid grid-cols-[4.5rem_1fr] gap-x-5 border-t border-stone py-7 sm:grid-cols-[6.5rem_1fr] md:py-9">
          <p className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] leading-none tabular-nums">{year ?? <span className="text-[0.6em]">{t('Undated')}</span>}</p>
          <ul className="space-y-5">
            {[...items].sort((a, b) => rank(a) - rank(b)).map((e) => (
              <li key={`${e.kind}-${e.title}`} className="flex items-start gap-4">
                {e.project && !shown.has(e.project.cover?.id) && (
                  <Link to={workPath(e.project)} className="block w-14 shrink-0 sm:w-16" tabIndex={-1} aria-hidden="true">
                    <ArtImage image={e.project.cover} ratio="1/1" sizes="64px" tag={false} />
                  </Link>
                )}
                <div className="min-w-0">
                  <p className={`caption ${e.solo || e.founded ? 'text-geru' : ''}`}>{t(e.kind)}</p>
                  <p className="mt-1 text-[1rem] leading-snug">
                    {e.project ? (
                      <Link to={workPath(e.project)} className="label-title text-[1.14em] hover:text-geru">{t(e.title)}</Link>
                    ) : e.to ? (
                      <Link to={e.to} className="label-title text-[1.14em] hover:text-geru">{t(e.title)}</Link>
                    ) : e.kind === 'Award' ? (
                      t(e.title)
                    ) : (
                      <span className="label-title text-[1.14em]">{t(e.title)}</span>
                    )}
                    {e.place ? `, ${t(e.place)}` : ''}
                    {e.exhibition ? `, ${placeOf(e.exhibition, t)}` : ''}
                    {e.exhibition && e.exhibition.start?.length > 4 ? `. ${dateRange(e.exhibition, lang)}` : ''}
                    {e.label && String(e.label) !== String(year) ? <span className="caption ml-2 tabular-nums">{e.label}</span> : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </ol>
  )
}
