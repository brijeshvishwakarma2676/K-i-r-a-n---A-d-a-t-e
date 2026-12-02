import { useRef } from 'react'
import { Link } from 'react-router'
import ArtImage from '../components/ArtImage'
import useNear from '../hooks/useNear'
import { Reveal, SplitText } from '../components/Motion'
import { projectBySlug, workPath } from '../data/projects'
import { useT } from '../i18n'

// How a work is made, shown with one work: the Sculpture of Hawker, from its welded frame in the
// workshop to its unveiling in Nagpur (the Statue of Freedom of Press already has its own room
// higher up the page). Photographs are the client's own, dated from the camera.
const work = projectBySlug['sculpture-of-hawker']
export const steps = [
  { id: 'kiran/hawker-frame', label: 'The frame', note: 'The figure and the bicycle as a frame, September 2007' },
  { id: 'kiran/hawker-welding', label: 'Building up', note: 'The body built up over the frame, September 2007', position: '30% 50%' },
  { id: 'kiran/hawker-workshop', label: 'Finishing', note: 'Nearly complete in the workshop, September 2007' },
  { id: 'kiran/hawker-gate', label: 'On site', note: 'In Nagpur, before installation, January 2008' },
  { id: 'kiran/hawker-unveiling', label: 'Unveiled', note: 'Samvidhan Square, Nagpur, January 2015', position: '50% 45%' },
]

export default function Studio() {
  const t = useT()
  // Load every step's photo as the strip approaches, not one swipe at a time (hooks/useNear.js)
  const strip = useRef(null)
  const near = useNear(strip)
  return (
    <section aria-labelledby="studio-title" className="room-clay py-28 md:py-40">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-6 gap-y-8">
          <SplitText as="h2" id="studio-title" className="display col-span-12 text-[clamp(2.4rem,1.4rem+3.6vw,4.6rem)] md:col-span-6" text="From frame to statue" />
          <Reveal className="col-span-12 max-w-[52ch] self-end md:col-span-5 md:col-start-8">
            <p className="text-[1.02rem]">
              {t('A welded figure starts as a frame. The body is built up over it and finished by hand. Here, the')}{' '}
              <Link to={workPath(work)} className="text-link">{t(work.title)}</Link>{t(', from the first frame to its unveiling.')}
            </p>
          </Reveal>
        </div>

        <ol ref={strip} data-lenis-prevent-horizontal className="no-scrollbar -mx-[var(--gutter)] mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] md:mx-0 md:mt-24 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.id} delay={i * 0.08} className="group w-[68vw] shrink-0 snap-start sm:w-[40vw] md:w-auto">
              <div className="sheen overflow-hidden">
                <div className="transition-transform duration-[1.2s] ease-gallery group-hover:scale-[1.06]">
                  <ArtImage image={{ id: s.id, alt: `${t(work.title)}: ${t(s.note)}`, position: s.position }} ratio="3/4" sizes="(min-width: 768px) 20vw, 68vw" loading={near ? 'eager' : 'lazy'} />
                </div>
              </div>
              <p className="caption mt-4 tabular-nums">0{i + 1}</p>
              <h3 className="display mt-1 text-[1.6rem] leading-none">{t(s.label)}</h3>
              <p className="caption mt-2 max-w-[30ch]">{t(s.note)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
