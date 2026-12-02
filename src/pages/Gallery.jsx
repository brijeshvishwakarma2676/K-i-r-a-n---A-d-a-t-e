import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import Seo, { breadcrumbLd } from '../components/Seo'
import ArtImage from '../components/ArtImage'
import AmbientVideo, { AmbientPause } from '../components/AmbientVideo'
import Lightbox from '../components/Lightbox'
import { SplitText } from '../components/Motion'
import Invitation from '../sections/Invitation'
import useOverlay from '../hooks/useOverlay'
import useHydrated from '../hooks/useHydrated'
import { disciplines } from '../data/disciplines'
import { projects, workPath } from '../data/projects'
import { exhibitions } from '../data/exhibitions'
import { scrollToY } from '../lib/smoothScroll'
import { useT } from '../i18n'

/*
  Gallery: every photograph on the site in one place. Each work's views and its own making
  photographs, then the real photographs of the exhibitions (placeholders are left out), filtered
  by body of work, PER_PAGE to a page. The page and the filter are in the address (?show=murals&page=2),
  so Back returns to them and a page can be shared. Each frame keeps its photograph's own shape
  while it loads (no jumping), the first row loads at once and the rest as they come near.
  A photograph opens full screen (zoom, swipe) and its caption links to its work or exhibition.
*/
const PER_PAGE = 24

function collect() {
  const items = []
  const seen = new Set()
  const add = (image, caption, to, title, show) => {
    if (!image?.id || seen.has(image.id)) return
    seen.add(image.id)
    items.push({ image, caption, to, title, show })
  }
  for (const p of projects) {
    for (const im of [p.cover, ...p.gallery]) add(im, im.caption || p.title, workPath(p), p.title, p.discipline)
    if (p.ownMaking) for (const m of p.making || []) if (m.image) add(m.image, `${p.title}: ${[m.label, m.date].filter(Boolean).join(', ')}`, workPath(p), p.title, p.discipline)
  }
  for (const x of exhibitions) {
    const to = `/exhibitions/${x.slug}`
    if (x.image) add(x.image, x.imageCaption || x.title, to, x.title, 'exhibitions')
    for (const m of x.story?.moments || []) add(m.image, m.caption, to, x.title, 'exhibitions')
    for (const m of x.press || []) add(m.image, m.caption, to, x.title, 'exhibitions')
  }
  return items
}
const ALL = collect()

export default function Gallery() {
  const t = useT()
  const ready = useHydrated()
  const [params, setParams] = useSearchParams()
  const grid = useRef(null)
  // The film: paused by the visitor (held, so scrolling back does not restart it) and its sound.
  const film = useRef(null)
  const [paused, setPaused] = useState(false)
  const [muted, setMuted] = useState(true)
  const toggleSound = () => {
    const v = film.current?.querySelector('video')
    if (!v) return
    v.muted = !muted
    if (!v.muted && paused) setPaused(false) // turning the sound on also plays it
    if (!v.muted) v.play?.().catch(() => {})
    setMuted(v.muted)
  }
  const photos = useOverlay('photo')

  const shows = [
    { slug: 'all', label: 'All' },
    ...disciplines.map((d) => ({ slug: d.slug, label: d.shortName })),
    { slug: 'exhibitions', label: 'Exhibitions' },
  ].map((o) => ({ ...o, count: o.slug === 'all' ? ALL.length : ALL.filter((x) => x.show === o.slug).length }))
  const wanted = params.get('show')
  const show = ready && shows.some((o) => o.slug === wanted) ? wanted : 'all'
  const list = useMemo(() => (show === 'all' ? ALL : ALL.filter((x) => x.show === show)), [show])
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE))
  const page = ready ? Math.min(pages, Math.max(1, Number(params.get('page')) || 1)) : 1
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const go = (next) => {
    const p = {}
    if (next.show && next.show !== 'all') p.show = next.show
    if (next.page > 1) p.page = String(next.page)
    setParams(p, { replace: next.replace ?? false, preventScrollReset: true })
  }
  // A new page or filter starts at the top of the grid.
  const first = useRef(true)
  useEffect(() => {
    if (first.current) return void (first.current = false)
    const el = grid.current
    if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - 140)
  }, [page, show])

  // The viewer walks through every photograph of the current filter, across pages.
  const viewer = useMemo(() => list.map((x) => ({ ...x.image, caption: t(x.caption) })), [list, t])
  const open = photos.open ? photos.state.view ?? 0 : null

  return (
    <>
      <Seo
        title="Gallery"
        description="Every photograph of Kiran Adate’s sculpture, murals and exhibitions in one place: the works, how they were made, and where they stand."
        jsonLd={breadcrumbLd([{ name: 'Gallery', path: '/gallery' }])}
      />

      <header className="wrap pb-12 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <SplitText as="h1" className="display col-span-12 text-[clamp(4rem,2rem+9vw,11rem)] font-light leading-[0.82] md:col-span-7" text="Gallery" immediate delay={0.3} />
          <div className="col-span-12 self-end md:col-span-4 md:col-start-9">
            <p className="max-w-[42ch] text-[1.02rem]">{t('Every photograph in one place: the works, their making, and the exhibitions.')}</p>
            {/* A short walk among the works (Kiran Adate's own video, 2 Dec 2026): upright, so a narrow
                frame. It plays by itself, muted and looping, only while on screen, with nothing drawn
                over it (AmbientVideo: not at all with reduced motion or data saver, the still instead). */}
            <figure ref={film} className="mt-8 w-[min(15rem,60vw)]">
              <AmbientPause.Provider value={paused}>
                <AmbientVideo
                  src="/film/among-the-works.mp4"
                  poster="/film/among-the-works.webp"
                  className="block aspect-[464/832] w-full bg-stone object-cover"
                />
              </AmbientPause.Provider>
              {/* Pause and sound sit under the film, never over it */}
              <figcaption className="mt-3 flex items-center justify-between gap-3">
                <span className="caption">{t('A walk among the works')}</span>
                <span className="flex shrink-0 gap-1">
                  <button type="button" onClick={() => setPaused((p) => !p)} aria-label={t(paused ? 'Play the film' : 'Pause the film')} className="flex h-9 w-9 items-center justify-center border border-stone text-ink-soft transition-colors hover:border-ink hover:text-ink">
                    {paused ? <Play size={14} strokeWidth={1.5} /> : <Pause size={14} strokeWidth={1.5} />}
                  </button>
                  <button type="button" onClick={toggleSound} aria-label={t(muted ? 'Turn the sound on' : 'Turn the sound off')} className="flex h-9 w-9 items-center justify-center border border-stone text-ink-soft transition-colors hover:border-ink hover:text-ink">
                    {muted ? <VolumeX size={14} strokeWidth={1.5} /> : <Volume2 size={14} strokeWidth={1.5} />}
                  </button>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div role="group" aria-label={t('Show photographs of')} className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-stone md:mt-20">
          {shows.map((o) => (
            <button
              key={o.slug}
              type="button"
              aria-pressed={show === o.slug}
              onClick={() => go({ show: o.slug, page: 1, replace: true })}
              className={`display -mb-px flex items-baseline gap-1.5 border-b pb-3 text-[1.35rem] transition-colors duration-300 ${
                show === o.slug ? 'border-ink italic text-ink' : 'border-transparent text-ink-soft hover:text-ink'
              }`}
            >
              {t(o.label)}
              <sup className="font-sans text-[0.68rem] not-italic tabular-nums">{o.count}</sup>
            </button>
          ))}
        </div>
      </header>

      <section aria-label={t('Photographs')} className="wrap pb-16">
        <ul ref={grid} className="columns-2 gap-4 md:columns-3 md:gap-6 xl:columns-4">
          {shown.map((x, i) => {
            const index = (page - 1) * PER_PAGE + i
            return (
              <li key={x.image.id} className="mb-6 break-inside-avoid md:mb-8">
                <button
                  type="button"
                  onClick={() => photos.show({ view: index })}
                  className="group block w-full cursor-zoom-in"
                  aria-label={t('View {title} full screen', { title: t(x.caption) })}
                >
                  <div className="sheen overflow-hidden">
                    <div className="transition-transform duration-[1.2s] ease-gallery group-hover:scale-[1.04]">
                      <ArtImage image={x.image} ratio="natural" priority={i < 4} sizes="(min-width: 1280px) 24vw, (min-width: 768px) 32vw, 48vw" />
                    </div>
                  </div>
                </button>
                <Link to={x.to} className="caption mt-2 block leading-snug hover:text-geru">{t(x.caption)}</Link>
              </li>
            )
          })}
        </ul>

        {pages > 1 && (
          <nav aria-label={t('Pages')} className="mt-12 flex flex-wrap items-center justify-center gap-2 border-t border-stone pt-10">
            <button type="button" disabled={page <= 1} onClick={() => go({ show, page: page - 1 })} aria-label={t('Previous page')} className="flex h-11 w-11 items-center justify-center border border-stone transition-colors hover:border-ink disabled:opacity-30">
              <ChevronLeft size={18} strokeWidth={1.25} />
            </button>
            {Array.from({ length: pages }, (_, k) => k + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === page ? 'page' : undefined}
                onClick={() => go({ show, page: n })}
                className={`h-11 min-w-11 px-3 text-[0.95rem] tabular-nums transition-colors ${n === page ? 'bg-ink text-limestone' : 'border border-stone hover:border-ink'}`}
              >
                {n}
              </button>
            ))}
            <button type="button" disabled={page >= pages} onClick={() => go({ show, page: page + 1 })} aria-label={t('Next page')} className="flex h-11 w-11 items-center justify-center border border-stone transition-colors hover:border-ink disabled:opacity-30">
              <ChevronRight size={18} strokeWidth={1.25} />
            </button>
            <p className="caption w-full pt-3 text-center tabular-nums">{t('Page {n} of {total}', { n: page, total: pages })}</p>
          </nav>
        )}
      </section>

      <Invitation />
      <Lightbox images={viewer} index={open} onIndex={(i) => photos.update({ view: i })} onClose={photos.hide} title={t('Gallery')} />
    </>
  )
}
