import { Link } from 'react-router'
import ArtImage from '../components/ArtImage'
import { ClipReveal, Parallax, Reveal, SplitText } from '../components/Motion'
import { disciplineBySlug } from '../data/disciplines'
import { projectBySlug, workPath } from '../data/projects'
import { useT } from '../i18n'

// One work given a room of its own, the way a museum hangs a major piece. `view` picks which
// photograph of the work to show (0 is the cover); `position` frames it and `aspect` sets the plate's
// shape. The default shows the whole 4:3 daylight photograph, from the figures' heads to the plaque,
// full width on phones and as a large centred plate on wider screens.
export default function Monument({ slug = 'statue-of-freedom-of-press', view = 2, position = '50% 50%', aspect = 'aspect-[4/3]', narrow = false, text }) {
  const t = useT()
  const p = projectBySlug[slug]
  const image = { ...([p.cover, ...p.gallery][view] || p.cover), position }
  const d = disciplineBySlug[p.discipline]
  return (
    <section aria-labelledby={`monument-${slug}`} className="pt-28 md:pt-40">
      {/* `narrow` for an upright photograph: a smaller plate, so it does not fill several screens */}
      <ClipReveal className={`mx-auto ${narrow ? 'max-w-[34rem] px-[var(--gutter)] md:px-0' : 'max-w-[76rem] md:px-[var(--gutter)]'}`}>
        <Parallax amount={1.5} className={aspect}>
          <ArtImage image={image} fill sizes="(min-width: 76rem) 76rem, 100vw" />
        </Parallax>
      </ClipReveal>
      <div className={`mx-auto mt-6 grid grid-cols-12 gap-x-6 gap-y-4 px-[var(--gutter)] ${narrow ? 'max-w-[34rem] md:px-0 [&>*]:!col-span-12 [&>*]:!col-start-auto [&>*:last-child]:md:justify-self-start' : 'max-w-[76rem]'}`}>
        <div className="col-span-12 md:col-span-6">
          <SplitText as="h2" id={`monument-${slug}`} className="label-title text-[clamp(2rem,4vw,3.25rem)] leading-none" text={p.title} />
          <p className="caption mt-3">
            {[t(d.name), t(p.medium), p.year].filter(Boolean).join('. ')}
          </p>
        </div>
        <Reveal as="p" delay={0.15} className="col-span-12 max-w-[46ch] text-[0.98rem] md:col-span-4 md:col-start-8">
          {t(text || 'A husband and wife sharing their morning newspaper, carved from a single block of black marble from Bhainslana, Rajasthan: about 10 feet tall and nearly 9 tonnes. A tribute to the free press, at Lokmat Media’s printing press in Butibori, Nagpur.')}
        </Reveal>
        <div className="col-span-12 md:col-span-1 md:col-start-12 md:justify-self-end">
          <Link to={workPath(p)} className="text-link whitespace-nowrap text-[0.95rem]">
            {t('View work')}
          </Link>
        </div>
      </div>
    </section>
  )
}
