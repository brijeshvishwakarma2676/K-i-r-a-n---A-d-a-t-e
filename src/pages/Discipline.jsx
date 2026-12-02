import { useState } from 'react'
import { Link, useParams } from 'react-router'
import Seo, { breadcrumbLd, collectionLd } from '../components/Seo'
import ArtImage from '../components/ArtImage'
import Masonry from '../components/Masonry'
import { ClipReveal, Parallax, SplitText } from '../components/Motion'
import Invitation from '../sections/Invitation'
import AmbientVideo from '../components/AmbientVideo'
import NotFound from './NotFound'
import { useT } from '../i18n'
import { disciplineBySlug, disciplines, materials } from '../data/disciplines'
import { projectsFor, workPath } from '../data/projects'

/*
  One template, four art directions, one per body of work. `discipline.variant` chooses the
  opening composition and the feature block:
    monument  - sculpture: tall plate beside the title, then the work in its setting
    landscape - vessels: wide garden plate with the title set into it, then a garden view
    relief    - reliefs: a dark room with the wall raked by light, then relief and field
    drawing   - architectural works: a drawing-sheet grid and the vocabulary of forms
*/
export default function Discipline() {
  const { slug } = useParams()
  const d = disciplineBySlug[slug]
  if (!d) return <NotFound />
  const list = projectsFor(d.slug)

  const Opening = { monument: MonumentOpening, landscape: LandscapeOpening, relief: ReliefOpening, drawing: DrawingOpening }[d.variant]
  const Feature = { monument: MonumentFeature, landscape: LandscapeFeature, relief: ReliefFeature, drawing: DrawingFeature }[d.variant]

  return (
    <div style={{ '--accent': d.accent }}>
      <Seo
        title={d.name}
        description={d.intro}
        jsonLd={[
          collectionLd({ name: d.name, description: d.intro, path: `/works/${d.slug}`, works: list.map((p) => ({ name: p.title, path: workPath(p) })) }),
          breadcrumbLd([{ name: 'Works', path: '/works' }, { name: d.name, path: `/works/${d.slug}` }]),
        ]}
      />
      <Opening d={d} />
      <Body d={d} />
      {d.slug === 'sculpture' && <SteelBand />}
      <Feature d={d} />

      <WorksGrid d={d} list={list} />

      <OtherDisciplines current={d.slug} />
      <Invitation />
    </div>
  )
}

function Title({ d, className = '' }) {
  const t = useT()
  return (
    <SplitText
      as="h1"
      className={`display text-[clamp(3.2rem,1.6rem+6vw,8rem)] font-light leading-[0.88] ${className}`}
      text={d.name}
      immediate
      delay={0.3}
    />
  )
}

function Crumb({ d, dark }) {
  const t = useT()
  return (
    <nav aria-label={t('Breadcrumb')} className="caption mb-6">
      <Link to="/works" className={`-my-1.5 inline-block py-1.5 hover:underline ${dark ? 'text-basalt-soft' : ''}`}>{t('Works')}</Link>
      <span aria-hidden="true" className="mx-2">/</span>
      <span aria-current="page">{t(d.shortName)}</span>
    </nav>
  )
}

/*
  Sculpture only: light sliding along polished steel, a generated mood clip of the material
  (VIDEO-GENERATION.md, V2), not a work, with the material and the artist's note on it.
*/
function SteelBand() {
  const t = useT()
  const steel = materials[0]
  return (
    <section aria-label={t(steel.name)} className="on-dark relative isolate overflow-hidden bg-basalt text-bone">
      <AmbientVideo src="/ambient/steel-light.mp4" poster="/ambient/steel-light.webp" className="absolute inset-0 -z-20 h-full w-full brightness-[0.8]" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_19_18/0.85),rgb(20_19_18/0.25)_60%,rgb(20_19_18/0.1))]" />
      <div className="wrap flex min-h-[62svh] flex-col justify-end pb-12 pt-32 md:min-h-[70svh] md:pb-16">
        <p className="caption">{t(steel.name)}</p>
        <p className="display mt-3 max-w-[22ch] text-[clamp(1.8rem,1.2rem+2.4vw,3.4rem)] leading-[1.04]">{t(steel.note)}</p>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- openings */

function MonumentOpening({ d }) {
  const t = useT()
  return (
    <header className="wrap grid grid-cols-12 gap-x-6 gap-y-12 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4rem)]">
      <div className="col-span-12 flex flex-col justify-end md:col-span-5 md:pb-6">
        <Crumb d={d} />
        <Title d={d} />
        <p className="display mt-8 text-[1.6rem] italic leading-snug text-[var(--accent)]">{t(d.headline)}</p>
        <p className="mt-6 max-w-[44ch] text-[1.02rem]">{t(d.intro)}</p>
      </div>
      <div className="col-span-12 md:col-span-6 md:col-start-7">
        <ClipReveal>
          <ArtImage image={d.cover} ratio="4/5" priority sizes="(min-width: 768px) 50vw, 100vw" />
        </ClipReveal>
      </div>
    </header>
  )
}

function LandscapeOpening({ d }) {
  const t = useT()
  return (
    <header className="pt-[calc(var(--header-h)+env(safe-area-inset-top,0px))]">
      <div className="relative">
        <ClipReveal>
          <Parallax amount={4} className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8]">
            <ArtImage image={d.cover} fill priority sizes="100vw" />
          </Parallax>
        </ClipReveal>
        <div className="wrap relative -mt-28 sm:-mt-40 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
          <div className="max-w-[40rem] bg-limestone px-6 pb-8 pt-8 sm:px-10 sm:pt-10">
            <Crumb d={d} />
            <Title d={d} />
            <p className="display mt-6 text-[1.5rem] italic leading-snug text-[var(--accent)]">{t(d.headline)}</p>
          </div>
        </div>
      </div>
      <div className="wrap grid grid-cols-12 gap-x-6 pt-10 lg:pt-16">
        <p className="col-span-12 max-w-[48ch] text-[1.05rem] md:col-span-6 md:col-start-1 lg:col-start-2 lg:px-10">{t(d.intro)}</p>
      </div>
    </header>
  )
}

function ReliefOpening({ d }) {
  const t = useT()
  return (
    <header className="on-dark bg-basalt text-bone">
      <div className="wrap pb-14 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <Crumb d={d} dark />
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <Title d={d} className="col-span-12 md:col-span-8" />
          <div className="col-span-12 self-end md:col-span-4">
            <p className="display text-[1.5rem] italic leading-snug text-[#D8BE8A]">{t(d.headline)}</p>
            <p className="mt-5 max-w-[42ch] text-[1rem] text-bone/85">{t(d.intro)}</p>
          </div>
        </div>
      </div>
      <ClipReveal>
        <Parallax amount={4} className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
          <ArtImage image={d.cover} fill priority sizes="100vw" />
        </Parallax>
      </ClipReveal>
      <div className="wrap py-5">
        <p className="caption">{t(d.cover.alt)}</p>
      </div>
    </header>
  )
}

function DrawingOpening({ d }) {
  const t = useT()
  const types = d.vocabulary
  return (
    <header className="drawing-grid border-b border-steel/20 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+4rem)]">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-12 pb-16 md:pb-24">
        <div className="col-span-12 md:col-span-7">
          <Crumb d={d} />
          <Title d={d} className="max-w-[14ch]" />
          <p className="display mt-8 text-[1.6rem] italic leading-snug text-[var(--accent)]">{t(d.headline)}</p>
          <p className="mt-6 max-w-[48ch] text-[1.02rem]">{t(d.intro)}</p>
        </div>
        <aside className="col-span-12 self-end bg-limestone/90 p-6 md:col-span-4 md:col-start-9" aria-label="Vocabulary">
          <ArtImage image={d.cover} ratio="4/5" priority sizes="(min-width: 768px) 33vw, 100vw" />
          <p className="caption mt-3">{d.cover.alt}</p>
          <h2 className="caption mt-6">Vocabulary</h2>
          <ul className="mt-2 text-[0.95rem]">
            {types.map((t) => (
              <li key={t.title} className="border-b border-steel/15 py-1.5">
                <span className="label-title">{t.title}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------- body */

function Body({ d }) {
  const t = useT()
  return (
    <section aria-label={t('About {topic}', { topic: t(d.shortName).toLowerCase() })} className="wrap py-24 md:py-32">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-2">
          <div className="prose-body text-[1.05rem]">
            {d.body.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>
        </div>
        <div className="col-span-12 grid grid-cols-2 gap-8 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-8">
          <div>
            <h2 className="caption">{t('Materials')}</h2>
            <ul className="mt-3 space-y-1.5 text-[0.98rem]">
              {d.materials.map((s) => <li key={s}>{t(s)}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- features */

function MonumentFeature({ d }) {
  const t = useT()
  return (
    <section aria-label={t('Sculpture in its setting')} className="bg-paper py-24 md:py-32">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 md:col-span-8">
          <ClipReveal>
            <Parallax amount={4} className="aspect-[4/3]">
              <ArtImage image={d.context} fill sizes="(min-width: 768px) 66vw, 100vw" />
            </Parallax>
          </ClipReveal>
        </div>
        <div className="col-span-12 self-end md:col-span-3 md:col-start-10">
          <p className="display text-[clamp(1.6rem,1.1rem+1.4vw,2.3rem)] leading-[1.12]">{t(d.note)}</p>
          <p className="caption mt-5">{t(d.context.alt)}</p>
        </div>
      </div>
    </section>
  )
}

function LandscapeFeature({ d }) {
  const t = useT()
  return (
    <section aria-label={`${d.name} in their setting`} className="bg-paper py-24 md:py-32">
      <div className="wrap grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 self-end md:col-span-4">
          {d.designs ? (
            <>
              <SplitText as="h2" className="display text-[clamp(1.8rem,1.2rem+1.6vw,2.6rem)] leading-[1.05]" text={d.note} />
              <dl className="mt-6">
                {d.designs.map((x) => (
                  <div key={x.title} className="border-t border-ink/20 py-4">
                    <dt className="label-title text-[1.35rem] leading-tight">{x.title}</dt>
                    <dd className="mt-1 text-[0.95rem] text-ink-soft">{x.text}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="display text-[clamp(1.6rem,1.1rem+1.4vw,2.3rem)] leading-[1.12]">{t(d.note)}</p>
          )}
          <p className="caption mt-5">{t(d.context.alt)}</p>
        </div>
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <ClipReveal>
            <Parallax amount={4} className="aspect-[5/4]">
              <ArtImage image={d.context} fill sizes="(min-width: 768px) 60vw, 100vw" />
            </Parallax>
          </ClipReveal>
        </div>
      </div>
    </section>
  )
}

function ReliefFeature({ d }) {
  const t = useT()
  return (
    <section aria-label={t('Murals and wall features')} className="bg-paper py-24 md:py-32">
      <div className="wrap">
        <dl className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {d.definitions.map((def) => (
            <div key={def.term} className="border-t border-ink/25 pt-6">
              <dt className="display text-[clamp(2.2rem,1.4rem+2.4vw,3.4rem)] leading-none">{def.term}</dt>
              <dd className="mt-4 max-w-[42ch] text-[1.02rem]">{def.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-20 grid grid-cols-12 gap-x-6 gap-y-6 md:mt-28">
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <ClipReveal>
              <ArtImage image={d.context} ratio="5/4" sizes="(min-width: 768px) 60vw, 100vw" />
            </ClipReveal>
          </div>
          <p className="display col-span-12 self-end text-[clamp(1.5rem,1.1rem+1.2vw,2.1rem)] leading-[1.15] md:order-first md:col-span-4">
            {d.note}
          </p>
        </div>
      </div>
    </section>
  )
}

function DrawingFeature({ d }) {
  const t = useT()
  return (
    <section aria-labelledby="catalogue-title" className="drawing-grid border-y border-steel/20 py-24 md:py-32">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-6">
          <SplitText as="h2" id="catalogue-title" className="display col-span-12 text-[clamp(2.2rem,1.4rem+2.8vw,3.8rem)] md:col-span-6" text="A vocabulary of forms" />
          <p className="col-span-12 max-w-[46ch] self-end text-[1rem] md:col-span-5 md:col-start-8">
            The elements the studio makes in FRP and GRC. {d.note}
          </p>
        </div>
        <dl className="mt-14 grid gap-x-10 md:grid-cols-2">
          {d.vocabulary.map((t) => (
            <div key={t.title} className="grid grid-cols-[1fr_1.2fr] items-baseline gap-6 border-t border-steel/25 py-5">
              <dt className="label-title text-[clamp(1.4rem,1.1rem+0.8vw,1.9rem)] leading-tight">{t.title}</dt>
              <dd className="text-[0.95rem] text-ink-soft">{t.text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-16 grid grid-cols-12 gap-x-6">
          <figure className="col-span-12 md:col-span-8 md:col-start-3">
            <ClipReveal>
              <ArtImage image={d.context} ratio="16/10" sizes="(min-width: 768px) 66vw, 100vw" />
            </ClipReveal>
            <figcaption className="caption mt-3">{d.context.alt}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

// All the works in this body, with a subject filter where the body has groups.
function WorksGrid({ d, list }) {
  const t = useT()
  const [group, setGroup] = useState('all')
  const groups = (d.groups || []).map((g) => ({ ...g, count: list.filter((p) => p.group === g.slug).length })).filter((g) => g.count)
  const shown = group === 'all' ? list : list.filter((p) => p.group === group)
  return (
    <section aria-labelledby="projects-title" className="wrap py-24 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SplitText as="h2" id="projects-title" className="display text-[clamp(2.2rem,1.4rem+2.8vw,3.8rem)]" text="Works" />
        <p className="caption">{t('{n} works', { n: list.length })}</p>
      </div>
      {groups.length > 1 && (
        <div role="group" aria-label={t('Show works by subject')} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-stone">
          {[{ slug: 'all', name: 'All', count: list.length }, ...groups].map((g) => (
            <button
              key={g.slug}
              type="button"
              aria-pressed={group === g.slug}
              onClick={() => setGroup(g.slug)}
              className={`-mb-px border-b pb-2.5 text-[1.1rem] display transition-colors duration-300 ${
                group === g.slug ? 'border-ink italic text-ink' : 'border-transparent text-ink-soft hover:text-ink'
              }`}
            >
              {t(g.name)} <sup className="font-sans text-[0.65rem] not-italic tabular-nums">{g.count}</sup>
            </button>
          ))}
        </div>
      )}
      <div className="mt-14">
        <Masonry key={group} projects={shown} />
      </div>
    </section>
  )
}

function OtherDisciplines({ current }) {
  const t = useT()
  const others = disciplines.filter((d) => d.slug !== current)
  return (
    <nav aria-label={t('Other bodies of work')} className="wrap pb-12">
      <ul className="grid gap-px border-y border-stone md:grid-cols-2">
        {others.map((d) => (
          <li key={d.slug}>
            <Link to={`/works/${d.slug}`} className="group flex h-full items-center gap-5 py-6 md:pr-6">
              <div className="w-20 shrink-0">
                <ArtImage image={d.cover} ratio="1/1" tag={false} sizes="80px" />
              </div>
              <span className="display text-[1.5rem] leading-tight group-hover:text-geru">{t(d.shortName)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
