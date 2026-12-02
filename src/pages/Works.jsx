import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import Seo, { breadcrumbLd, collectionLd } from '../components/Seo'
import ProjectCard from '../components/ProjectCard'
import Masonry from '../components/Masonry'
import Invitation from '../sections/Invitation'
import { ease, SplitText } from '../components/Motion'
import { projects, workPath } from '../data/projects'
import { CATEGORIES, FIRST, worksInCategory } from '../data/categories'
import { site } from '../data/site'
import useHydrated from '../hooks/useHydrated'
import { useT } from '../i18n'

// Two hand-composed arrangements, alternated chapter by chapter so no two read the same.
const arrangements = [
  [
    { cls: 'md:col-span-7', ratio: '4/5' },
    { cls: 'md:col-span-4 md:col-start-9 md:mt-[34%]', ratio: '3/4' },
    { cls: 'md:col-span-5 md:col-start-2', ratio: '1/1' },
    { cls: 'md:col-span-5 md:col-start-8 md:mt-[20%]', ratio: '4/5' },
    { cls: 'md:col-span-6 md:col-start-3', ratio: '16/10' },
  ],
  [
    { cls: 'md:col-span-5 md:mt-[22%]', ratio: '3/4' },
    { cls: 'md:col-span-6 md:col-start-7', ratio: '4/5' },
    { cls: 'md:col-span-7 md:col-start-1', ratio: '16/10' },
    { cls: 'md:col-span-4 md:col-start-9 md:mt-[14%]', ratio: '1/1' },
    { cls: 'md:col-span-5 md:col-start-4', ratio: '4/5' },
  ],
]

const WORKS_DESCRIPTION = 'Sculpture and relief murals by Kiran Adate, Mumbai: figures, devotional forms, animals and abstract works in stone, bronze, stainless steel and fibre.'
const worksLd = [
  collectionLd({ name: 'Works', description: WORKS_DESCRIPTION, path: '/works', works: projects.map((p) => ({ name: p.title, path: workPath(p) })) }),
  breadcrumbLd([{ name: 'Works', path: '/works' }]),
]

// The works of each category, in the portfolio's order (a category's FIRST works leading); worked out once, not on every filter change.
// No prototype, so ?category=constructor (or any address that is not a category) shows all works.
const worksIn = Object.assign(Object.create(null), Object.fromEntries(CATEGORIES.map((c) => [c.slug, worksInCategory(projects, c.slug)])))
// Addresses from before the categories (2026-12-02) still open the matching list.
const OLD_ADDRESSES = { material: Object.assign(Object.create(null), { stone: 'stone' }), kind: Object.assign(Object.create(null), { murals: 'others' }) }

export default function Works() {
  const t = useT()
  // The chosen category is part of the address (/works?category=steel): Back from a work returns
  // to it, and the filtered list can be shared. Read once the page is taken over, so the first
  // render matches the pre-rendered page (which shows all works).
  const [params, setParams] = useSearchParams()
  const ready = useHydrated()
  const asked = params.get('category') || OLD_ADDRESSES.material[params.get('material')] || OLD_ADDRESSES.kind[params.get('kind')]
  const filter = ready && worksIn[asked] ? asked : 'all'
  const setFilter = (slug) => setParams(slug === 'all' ? {} : { category: slug }, { replace: true, preventScrollReset: true })
  const options = [
    { slug: 'all', name: 'All', count: projects.length },
    ...CATEGORIES.map((c) => ({ ...c, count: worksIn[c.slug].length })),
  ]

  return (
    <>
      <Seo title="Works" description={WORKS_DESCRIPTION} jsonLd={worksLd} />
      <header className="wrap pb-14 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <SplitText as="h1" className="display col-span-12 text-[clamp(4rem,2rem+9vw,11rem)] font-light leading-[0.82] md:col-span-7" text="Works" immediate delay={0.3} />
          <p className="col-span-12 max-w-[46ch] self-end text-[1.02rem] md:col-span-4 md:col-start-9">
            {t('Sculpture in steel and stone.')}
          </p>
        </div>

        <div role="group" aria-label={t('Show works by category')} className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-stone md:mt-20">
          {options.map((o) => (
            <button
              key={o.slug}
              type="button"
              aria-pressed={filter === o.slug}
              onClick={() => setFilter(o.slug)}
              className={`-mb-px flex items-baseline gap-1.5 border-b pb-3 text-[1.35rem] display transition-colors duration-300 ${
                filter === o.slug ? 'border-ink italic text-ink' : 'border-transparent text-ink-soft hover:text-ink'
              }`}
            >
              {t(o.name)}
              <sup className="font-sans text-[0.68rem] not-italic tabular-nums">{o.count}</sup>
            </button>
          ))}
        </div>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, ease }}>
          {filter === 'all' ? (
            CATEGORIES.map((c, ci) => <Chapter key={c.slug} c={c} arrangement={arrangements[ci % 2]} onAll={() => setFilter(c.slug)} />)
          ) : (
            <div className="wrap pb-20 pt-6">
              <Masonry projects={worksIn[filter]} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <p className="wrap caption pt-10">
        {t('{what} by the studio are on', { what: site.products.note })}{' '}
        <a href={site.products.url} target="_blank" rel="noreferrer" className="text-link">{site.products.name}</a>.
      </p>
      <div className="pt-16">
        <Invitation />
      </div>
    </>
  )
}

// Each chapter shows five works of a category, its FIRST works and then featured ones first, and
// opens the whole category. A FIRST work is shown whole, in its photograph's own proportions.
function Chapter({ c, arrangement, onAll }) {
  const t = useT()
  const all = worksIn[c.slug]
  const lead = FIRST[c.slug] || []
  const rank = (p) => (lead.includes(p.slug) ? 0 : p.featured ? 1 : 2)
  const list = [...all].sort((a, b) => rank(a) - rank(b)).slice(0, arrangement.length)
  const showAll = () => {
    onAll()
    window.scrollTo({ top: 0 })
  }
  return (
    <section aria-labelledby={`ch-${c.slug}`} className="wrap border-t border-stone py-20 md:py-28">
      <div className="grid grid-cols-12 items-end gap-x-6 gap-y-5">
        <SplitText as="h2" id={`ch-${c.slug}`} className="display col-span-12 text-[clamp(2.4rem,1.4rem+3vw,4.2rem)] leading-none md:col-span-7" text={c.name} />
        <p className="caption col-span-12 md:col-span-4 md:col-start-9">{t('{n} works', { n: all.length })}</p>
      </div>
      <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:mt-20 md:grid-cols-12 md:gap-y-20">
        {list.map((p, i) => {
          const a = arrangement[i % arrangement.length]
          return <ProjectCard key={p.slug} project={p} ratio={lead.includes(p.slug) ? 'natural' : a.ratio} className={a.cls} showDiscipline={false} sizes="(min-width: 768px) 50vw, 100vw" />
        })}
      </div>
      {all.length > list.length && (
        <button type="button" onClick={showAll} className="arrow-link mt-16 md:mt-20">
          {t('All {n} works in {topic}', { n: all.length, topic: t(c.name).toLowerCase() })}
        </button>
      )}
    </section>
  )
}
