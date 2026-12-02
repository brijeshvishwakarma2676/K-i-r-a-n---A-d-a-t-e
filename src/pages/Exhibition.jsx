import { Link, useParams } from 'react-router'
import Seo, { breadcrumbLd, exhibitionLd, videoLd } from '../components/Seo'
import ArtImage from '../components/ArtImage'
import Lightbox from '../components/Lightbox'
import MakingTimeline from '../components/MakingTimeline'
import ProjectCard from '../components/ProjectCard'
import YouTubeFilm from '../components/YouTubeFilm'
import { ClipReveal, Reveal, SplitText } from '../components/Motion'
import Invitation from '../sections/Invitation'
import NotFound from './NotFound'
import useOverlay from '../hooks/useOverlay'
import { dateOf, dateRange, exhibitions, placeOf, statusOf, visible } from '../data/exhibitions'
import { projectBySlug } from '../data/projects'
import { useLang, useT } from '../i18n'
import { useToday } from '../lib/useToday'

/*
  One exhibition, told like the coverage of an occasion: the poster and the facts (when, where,
  who opened it), then the day itself as a timeline, the photographs of the day, the guests, words
  from the visitors' book, and the works that were shown. Each part appears only when it is known
  (src/data/exhibitions.js). While the story is sample content the page says so, marks each sample
  part, and stays out of search engines.
*/
// The photographs of the day, hand placed like an album spread: wide, tall, small, small, small, wide.
const MOMENT_LAYOUT = [
  { cls: 'col-span-2 md:col-span-7', ratio: '16/10' },
  { cls: 'md:col-span-5 md:mt-[22%]', ratio: '4/5' },
  { cls: 'md:col-span-4', ratio: '4/5' },
  { cls: 'md:col-span-4 md:mt-[12%]', ratio: '4/5' },
  { cls: 'col-span-2 md:col-span-4', ratio: '4/5' },
  { cls: 'col-span-2 md:col-span-6 md:col-start-4', ratio: '16/10' },
]

function Sample({ show = true }) {
  const t = useT()
  if (!show) return null
  return <span className="ml-2 inline-block bg-geru/12 px-1.5 py-0.5 align-middle font-sans text-[0.68rem] not-italic leading-none tracking-[0.04em] text-geru">{t('Sample')}</span>
}

export default function Exhibition() {
  const { slug } = useParams()
  const t = useT()
  const { lang } = useLang()
  const today = useToday()
  const photos = useOverlay('photo')
  const x = exhibitions.find((e) => e.slug === slug)
  if (!x) return <NotFound />

  // Only what may be shown: sample parts are hidden while SHOW_SAMPLE is off (exhibitions.js).
  const shown = visible(x)
  const story = { intro: shown.intro, words: shown.words }
  const sample = shown.sample
  const day = shown.day
  const guests = shown.guests
  const works = x.works.map((s) => projectBySlug[s]).filter(Boolean)
  // A photograph appears once on a page: a moment already shown as the header picture, in the
  // timeline, earlier among the moments or on a card under "Works shown" is left out of the moments.
  const used = new Set([x.image?.id, ...day.map((s) => s.image?.id), ...works.map((w) => w.cover?.id)])
  const moments = shown.moments.filter((m) => !used.has(m.image.id) && used.add(m.image.id))
  const press = (x.press || []).filter((m) => !used.has(m.image.id) && used.add(m.image.id))
  const many = moments.length > MOMENT_LAYOUT.length
  // The viewer shows the header picture, then the photographs of the day (the timeline's, then the
  // moments), then the press pages.
  const lead = x.image ? [{ ...x.image, caption: t(x.imageCaption || x.image.alt) }] : []
  const viewer = [
    ...lead,
    ...day.filter((s) => s.image).map((s) => ({ ...s.image, caption: `${t(s.label)}. ${t(s.note)}` })),
    ...moments.map((m) => ({ ...m.image, caption: t(m.caption) })),
    ...press.map((m) => ({ ...m.image, caption: t(m.caption) })),
  ]
  const open = photos.open ? photos.state.view ?? 0 : null
  const openAt = (i) => photos.show({ view: i })
  const status = statusOf(x, today)
  const chief = guests.find((g) => g.chief)
  const facts = [
    x.opening && { term: 'Opening', value: <>{dateOf(x.opening.date, lang)}{x.opening.time && <>, {x.opening.time}</>}</> },
    chief && { term: 'Chief guest', value: <>{chief.name}<span className="block text-ink-soft">{t(chief.role.replace(/^Chief guest, /, ''))}</span></> },
    x.start && { term: status === 'past' ? 'Shown' : 'On view', value: <>{dateRange(x, lang)}{x.hours && <span className="block text-ink-soft">{t('Daily, {hours}', { hours: x.hours })}</span>}</> },
    {
      term: 'Venue',
      value: <>{t(x.venue || x.city)}{(x.address || x.venue) && <span className="block text-ink-soft">{x.address || t(x.city)}</span>}{x.map && <a href={x.map} target="_blank" rel="noreferrer" className="text-link mt-1 inline-block text-[0.9rem]">{t('Directions')} ↗</a>}</>,
    },
    x.show && { term: 'The show', value: <>{t(x.show)}<span className="block text-ink-soft">{t(x.kind)}</span></> },
  ].filter(Boolean)

  return (
    <>
      <Seo
        title={x.title}
        description={`${x.title}: ${x.kind.toLowerCase()} at ${placeOf(x)}${x.start ? `, ${dateRange(x)}` : ''}. ${x.text || ''}`}
        noindex={!!x.sample && sample}
        jsonLd={[exhibitionLd(x), ...(x.film ? [videoLd(x.film)] : []), breadcrumbLd([{ name: 'Exhibitions', path: '/exhibitions' }, { name: x.title, path: `/exhibitions/${x.slug}` }])]}
      />

      <header className="wrap pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24 md:pt-[calc(var(--header-h)+5rem)]">
        <Link to="/exhibitions" className="text-link text-[0.9rem]">← {t('All exhibitions')}</Link>
        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10 md:mt-14">
          <div className="col-span-12 self-end md:col-span-7">
            <p className="caption">{t(x.kind)}{x.start && ` · ${x.start.slice(0, 4)}`}</p>
            <SplitText as="h1" className="display mt-3 text-[clamp(3.2rem,1.6rem+6.5vw,8.5rem)] font-light italic leading-[0.88]" text={x.title} immediate delay={0.25} />
            <p className="mt-8 text-[1.05rem]">
              {placeOf(x, t)}
              <br />
              {x.start && <span className="text-ink-soft">{dateRange(x, lang)}</span>}
            </p>
            {x.text && <p className="mt-6 max-w-[46ch] text-ink-soft">{t(x.text)}</p>}
          </div>
          {x.image && (
            <div className="col-span-12 sm:col-span-8 md:col-span-5">
              <button type="button" onClick={() => openAt(0)} className="block w-full cursor-zoom-in" aria-label={t('View {title} full screen', { title: t(x.imageCaption || 'The invitation') })}>
                <ClipReveal>
                  <ArtImage image={x.image} ratio="natural" priority sizes="(min-width: 768px) 40vw, 90vw" />
                </ClipReveal>
              </button>
              <p className="caption mt-3 max-w-[52ch]">{t(x.imageCaption || 'The invitation')}</p>
            </div>
          )}
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-stone pt-8 md:mt-24 md:grid-cols-5">
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="caption">{t(f.term)}</dt>
              <dd className="mt-1.5 text-[0.98rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {sample && (
        <div className="wrap">
          <p className="border-l-2 border-geru bg-paper px-5 py-4 text-[0.95rem] text-ink-soft">
            {t(x.sampleNote || 'The story of the day below is sample content, waiting for the photographs of the opening and the names of the guests. The dates, times, place and chief guest are from the invitation.')}
          </p>
        </div>
      )}

      {(story.intro || day.length > 0) && (
        <section aria-labelledby="day-title" className="cv-auto wrap py-24 md:py-36">
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            <SplitText as="h2" id="day-title" className="display col-span-12 text-[clamp(2.4rem,1.4rem+3.2vw,4.4rem)] md:col-span-6" text="About the show" />
            {story.intro && (
              <p className="col-span-12 max-w-[48ch] self-end text-[1.02rem] md:col-span-5 md:col-start-8">
                {t(story.intro)}
                <Sample show={sample} />
              </p>
            )}
          </div>
          {day.length > 0 && (
            <MakingTimeline
              steps={day.map((s) => ({ date: s.time, label: s.label, note: s.note, image: s.image }))}
              onOpen={(im) => openAt(viewer.findIndex((v) => v.alt === im.alt))}
              className="mt-16 md:mt-24"
            />
          )}
        </section>
      )}

      {moments.length > 0 && (
        <section aria-labelledby="moments-title" className="cv-auto room-clay">
          <div className="wrap py-24 md:py-36">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SplitText as="h2" id="moments-title" className="display text-[clamp(2.4rem,1.4rem+3.2vw,4.4rem)]" text="Photographs" />
              <p className="caption">{moments.length === 1 ? t('1 photograph') : t('{n} photographs', { n: moments.length })}</p>
            </div>
            <ul className={`mt-14 md:mt-20 ${many ? 'columns-2 gap-x-4 md:columns-3 md:gap-x-6' : 'grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-12 md:gap-x-6'}`}>
              {moments.map((m, i) => {
                // One or two photographs: side by side at their own proportions, not the album spread.
                // Many (a whole set from the day): in columns, each whole at its own proportions.
                const l = many ? { cls: 'break-inside-avoid pb-10', ratio: 'natural' } : moments.length < 3 ? { cls: `col-span-2 md:col-span-6 ${moments.length === 1 ? 'md:col-start-4' : ''}`, ratio: 'natural' } : MOMENT_LAYOUT[i % MOMENT_LAYOUT.length]
                return (
                  <Reveal as="li" key={i} delay={(i % 3) * 0.08} className={l.cls}>
                    <button type="button" onClick={() => openAt(lead.length + day.filter((s) => s.image).length + i)} className="group block w-full cursor-zoom-in text-left" aria-label={t('View {title} full screen', { title: t(m.caption) })}>
                      <div className="sheen overflow-hidden">
                        <div className="transition-transform duration-[1.2s] ease-gallery group-hover:scale-[1.04]">
                          <ArtImage image={m.image} ratio={l.ratio} sizes="(min-width: 768px) 45vw, 50vw" />
                        </div>
                      </div>
                      <span className="caption mt-3 block">{t(m.caption)}</span>
                    </button>
                  </Reveal>
                )
              })}
            </ul>
            <Link to="/gallery?show=exhibitions" className="arrow-link mt-14 flex w-fit md:mt-20">{t('All exhibition photographs')}</Link>
          </div>
        </section>
      )}

      {x.film && (
        <section aria-labelledby="film-title" className="cv-auto wrap py-24 md:py-36">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SplitText as="h2" id="film-title" className="display text-[clamp(2.4rem,1.4rem+3.2vw,4.4rem)]" text="The film" />
            <a href={`https://www.youtube.com/watch?v=${x.film.youtube}`} target="_blank" rel="noreferrer" className="text-link text-[0.9rem]">{t('Watch on YouTube')} ↗</a>
          </div>
          <Reveal className="mt-14 md:mt-20 md:w-[80%]">
            <YouTubeFilm film={x.film} />
            <p className="caption mt-3">{t('A film of the exhibition by {by}', { by: x.film.by })}</p>
          </Reveal>
        </section>
      )}

      {press.length > 0 && (
        <section aria-labelledby="press-title" className="cv-auto wrap py-24 md:py-36">
          <SplitText as="h2" id="press-title" className="display text-[clamp(2.4rem,1.4rem+3.2vw,4.4rem)]" text="In the press" />
          <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-20 md:grid-cols-3 md:gap-x-6">
            {press.map((m, i) => (
              <Reveal as="li" key={m.image.id} delay={i * 0.08} className={i === press.length - 1 && press.length % 2 ? 'col-span-2 mx-auto w-1/2 md:col-span-1 md:w-full' : ''}>
                <button type="button" onClick={() => openAt(viewer.length - press.length + i)} className="block w-full cursor-zoom-in text-left" aria-label={t('View {title} full screen', { title: t(m.caption) })}>
                  <ArtImage image={m.image} ratio="natural" sizes="(min-width: 768px) 30vw, 50vw" />
                  <span className="caption mt-3 block">{t(m.caption)}</span>
                </button>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {guests.length > 0 && (
        <section aria-labelledby="guests-title" className="cv-auto wrap py-24 md:py-36">
          <div className="grid grid-cols-12 gap-x-6 gap-y-10">
            <SplitText as="h2" id="guests-title" className="display col-span-12 text-[clamp(2.4rem,1.4rem+3.2vw,4.4rem)] md:col-span-4" text="Guests" />
            <ul className="col-span-12 md:col-span-8">
              {guests.map((g, i) => (
                <Reveal as="li" key={i} className="grid grid-cols-12 gap-x-6 border-b border-stone py-6 first:border-t">
                  <p className={`label-title col-span-12 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] leading-tight sm:col-span-6 ${g.sample ? 'text-ink-soft' : ''}`}>
                    {t(g.name)}
                    <Sample show={!!g.sample} />
                  </p>
                  <p className="col-span-12 mt-1 text-[0.98rem] text-ink-soft sm:col-span-6 sm:mt-0 sm:self-center">{t(g.role)}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {story.words?.length > 0 && (
        <section aria-labelledby="words-title" className="cv-auto room-dark">
          <div className="wrap py-24 md:py-36">
            <h2 id="words-title" className="caption">{t('From the visitors’ book')}</h2>
            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2">
              {story.words.map((w, i) => (
                <Reveal as="figure" key={i} delay={i * 0.1}>
                  <blockquote className="display text-[clamp(1.7rem,1.2rem+1.6vw,2.8rem)] italic leading-[1.15]">“{t(w.text)}”</blockquote>
                  <figcaption className="caption mt-5">
                    {t(w.by)}
                    <Sample show={sample} />
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {works.length > 0 && (
        <section aria-labelledby="shown-title" className="cv-auto wrap py-24 md:py-36">
          <SplitText as="h2" id="shown-title" className="display text-[clamp(2.4rem,1.4rem+3.2vw,4.4rem)]" text="Works shown" />
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
            {works.map((p) => <ProjectCard key={p.slug} project={p} ratio="4/5" sizes="(min-width: 768px) 33vw, 100vw" />)}
          </div>
        </section>
      )}

      <Invitation title="For exhibitions, loans and curatorial enquiries." />
      <Lightbox images={viewer} index={open} onIndex={(i) => photos.update({ view: i })} onClose={photos.hide} title={t(x.title)} />
    </>
  )
}
