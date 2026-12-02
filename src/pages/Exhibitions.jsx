import { Link } from 'react-router'
import Seo, { breadcrumbLd, exhibitionLd } from '../components/Seo'
import ArtImage from '../components/ArtImage'
import { ClipReveal, SplitText } from '../components/Motion'
import Invitation from '../sections/Invitation'
import { dateRange, exhibitions, statusOf, yearOf, placeOf, hasStory } from '../data/exhibitions'
import { projectBySlug, workPath } from '../data/projects'
import { useLang, useT } from '../i18n'
import { useToday } from '../lib/useToday'

const LABEL = { current: 'Now showing', upcoming: 'Upcoming' }

export default function Exhibitions() {
  const t = useT()
  const { lang } = useLang()
  const today = useToday()
  const sorted = [...exhibitions].sort((a, b) => (a.start < b.start ? 1 : -1))
  const live = sorted.filter((x) => statusOf(x, today) !== 'past')
  const past = sorted.filter((x) => statusOf(x, today) === 'past')
  const years = [...new Set(past.map(yearOf))]

  return (
    <>
      <Seo
        title="Exhibitions"
        description="Exhibitions of sculptor Kiran Adate: solo and group shows, sculpture camps and residencies, with their dates, venues and cities."
        jsonLd={[...exhibitions.map(exhibitionLd), breadcrumbLd([{ name: 'Exhibitions', path: '/exhibitions' }])]}
      />

      <header className="wrap pb-10 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <SplitText
            as="h1"
            className="display col-span-12 text-[clamp(3.6rem,1.8rem+8vw,10rem)] font-light leading-[0.84] md:col-span-8"
            text="Exhibitions"
            immediate
            delay={0.3}
          />
          <div className="col-span-12 self-end md:col-span-4">
            <p className="max-w-[42ch] text-[1.02rem]">{t('Solo and group exhibitions, sculpture camps and residencies.')}</p>
            <Link to="/gallery?show=exhibitions" className="arrow-link mt-5 flex w-fit">{t('All exhibition photographs')}</Link>
          </div>
        </div>
      </header>

      {live.map((x) => (
        <section key={x.slug} aria-labelledby={`x-${x.slug}`} className="wrap py-16 md:py-24">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            {x.image && (
              <div className="col-span-12 md:col-span-8">
                <ClipReveal>
                  <ArtImage image={x.image} ratio="16/10" priority sizes="(min-width: 768px) 66vw, 100vw" />
                </ClipReveal>
              </div>
            )}
            <div className={`col-span-12 self-end ${x.image ? 'md:col-span-4' : 'md:col-span-8'}`}>
              <p className="caption text-geru">{t(LABEL[statusOf(x, today)])}</p>
              <h2 id={`x-${x.slug}`} className="label-title mt-3 text-[clamp(2.4rem,1.6rem+2.6vw,4rem)] leading-[0.98]">{t(x.title)}</h2>
              <p className="mt-5 text-[1.02rem]">
                {t(x.kind)}
                <br />
                {placeOf(x, t)}
                <br />
                <span className="text-ink-soft">{dateRange(x, lang)}</span>
              </p>
              <p className="mt-6 max-w-[40ch] text-ink-soft">{t(x.text)}</p>
              <ShownWorks x={x} />
              <Link to={`/exhibitions/${x.slug}`} className="arrow-link mt-6 flex w-fit">{t('About the exhibition')}</Link>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="past-title" className="wrap pb-24 pt-12 md:pb-32">
        <h2 id="past-title" className="caption border-b border-stone pb-4">{t('Past')}</h2>
        {years.map((y) => (
          <div key={y} className="grid grid-cols-12 gap-x-6 border-b border-stone py-10 md:py-14">
            <p className="display col-span-12 text-[2.4rem] leading-none tabular-nums text-ink-soft md:col-span-2">{y ?? t('Undated')}</p>
            <ul className="col-span-12 mt-6 space-y-12 md:col-span-10 md:mt-0">
              {past.filter((x) => yearOf(x) === y).map((x) => (
                <li key={x.slug} className="grid grid-cols-12 gap-x-6 gap-y-5">
                  <div className="col-span-12 md:col-span-6">
                    <p className="caption">{t(x.kind)}</p>
                    <h3 className="label-title mt-1 text-[clamp(1.7rem,1.3rem+1.2vw,2.4rem)] leading-tight">
                      <Link to={`/exhibitions/${x.slug}`} className="hover:text-geru">{t(x.title)}</Link>
                    </h3>
                    <p className="mt-2 text-[0.98rem]">
                      {placeOf(x, t)}.{x.start && <> <span className="text-ink-soft">{dateRange(x, lang)}</span></>}
                    </p>
                    <p className="mt-3 max-w-[48ch] text-[0.95rem] text-ink-soft">{t(x.text)}</p>
                    <ShownWorks x={x} />
                    {!hasStory(x) && <Link to={`/exhibitions/${x.slug}`} className="arrow-link mt-6 flex w-fit text-[1.1rem]">{t('About the exhibition')}</Link>}
                  </div>
                  {(x.film || x.image) && (
                    <Link to={`/exhibitions/${x.slug}`} className="col-span-8 block sm:col-span-6 md:col-span-4 md:col-start-9" aria-label={t('{title}: photographs', { title: t(x.title) })}>
                      {/* A show with a film: its landscape still (the title reads whole); else the poster */}
                      {x.film ? (
                        <img src={x.film.poster.src} srcSet={x.film.poster.srcSet} sizes="(min-width: 768px) 25vw, 66vw" alt={x.film.title} loading="lazy" decoding="async" className="aspect-video w-full bg-stone object-cover" />
                      ) : (
                        <ArtImage image={x.image} ratio="4/3" sizes="(min-width: 768px) 25vw, 66vw" />
                      )}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Invitation title="For exhibitions, loans and curatorial enquiries." />
    </>
  )
}

function ShownWorks({ x }) {
  const t = useT()
  const works = x.works.map((s) => projectBySlug[s]).filter(Boolean)
  if (!works.length) return null
  return (
    <p className="caption mt-4">
      {t('Works shown:')}{' '}
      {works.map((p, i) => (
        <span key={p.slug}>
          {i > 0 && ', '}
          <Link to={workPath(p)} className="underline decoration-ink/25 underline-offset-4 hover:text-geru">
            {t(p.title)}
          </Link>
        </span>
      ))}
    </p>
  )
}
