import { Link } from 'react-router'
import ArtImage from '../components/ArtImage'
import { ImageReveal, Reveal, SplitText } from '../components/Motion'
import { artist } from '../data/site'
import { useT } from '../i18n'

/*
  Recognition (home page, 2026-12-02): Kiran Adate with the people his work is made for, on the
  days it was handed over, then the clients and collectors his work is with (the full list, with
  the works, is on About). In the dark room, between Recent exhibition (light) and Studio (clay).
  Captions say only what the work's record says about each photograph; nobody is named from
  their face. Each photograph opens the work or the exhibition it belongs to.
*/
const moments = [
  {
    // Not the Hawker unveiling: Studio, further down the home page, already shows it.
    id: 'kiran/freedom-of-press-unveiling',
    to: '/works/sculpture/statue-of-freedom-of-press',
    caption: 'At the unveiling of the Statue of Freedom of Press by Lokmat Media, Butibori.',
    ratio: '3/2',
    position: '50% 35%',
    cls: 'md:col-span-7',
  },
  {
    id: 'kiran/freedom-of-press-memento',
    to: '/works/sculpture/statue-of-freedom-of-press',
    caption: 'A memento of the Statue of Freedom of Press presented on stage by Lokmat Media.',
    ratio: '3/2',
    position: '40% 40%',
    cls: 'md:col-span-5 md:mt-[18%]',
  },
  {
    id: 'kiran/exhibition-2012',
    to: '/exhibitions/jehangir-art-gallery-2012',
    caption: 'With Dr. Vijaypat Singhania, former Chairman of the Raymond Group, at his solo show at the Jehangir Art Gallery, Mumbai, April 2012.',
    ratio: '4/5',
    position: '50% 28%',
    cls: 'md:col-span-4 md:col-start-2',
  },
]

export default function Recognition() {
  const t = useT()
  const names = artist.collections.map((c) => t(c.name))
  return (
    <section aria-labelledby="recognition-title" className="room-dark py-28 md:py-40">
      <div className="wrap">
        <SplitText as="h2" id="recognition-title" className="display text-[clamp(2.4rem,1.4rem+3.6vw,4.6rem)]" text="Recognition" />
        <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-14 md:mt-20 md:grid-cols-12 md:gap-y-20">
          {moments.map((m) => (
            <figure key={m.id} className={m.cls}>
              <Link to={m.to} className="group block">
                <ImageReveal>
                  <ArtImage image={{ id: m.id, alt: t(m.caption), position: m.position }} ratio={m.ratio} sizes="(min-width: 768px) 50vw, 100vw" />
                </ImageReveal>
              </Link>
              <figcaption className="caption mt-3 max-w-[52ch]">{t(m.caption)}</figcaption>
            </figure>
          ))}
          <Reveal className="self-end md:col-span-6 md:col-start-7">
            <p className="caption">{t('Collections')}</p>
            <p className="display mt-3 text-[clamp(1.35rem,1.1rem+0.9vw,1.9rem)] leading-snug">
              {t('His work is with {names}, and in private collections.', { names: names.join(', ') })}
            </p>
            <Link to="/about" className="arrow-link mt-8 flex w-fit">{t('The works in each collection')}</Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
