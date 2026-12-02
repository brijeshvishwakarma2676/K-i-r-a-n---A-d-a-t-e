import { Link } from 'react-router'
import ProjectCard from '../components/ProjectCard'
import { projectBySlug } from '../data/projects'
import { SplitText } from '../components/Motion'
import { useT } from '../i18n'

// Hand-placed rather than a uniform grid: each work gets a size and position of its own.
// This is the first look at the work, so only the strongest, sharpest photographs go here (large
// files, clean backgrounds, nothing in the way). Kiran Adate's own recent pieces lead.
// Steel sculpture (named so on 2026-12-02, was Selected works): four steel works with Kiran Adate's
// own texts, so the home page stays short; the rest are one click away (/works?category=steel).
// Nine Sacred Rivers, placed in stone, moved to the Stone sculpture room (InStone.jsx).
// Ratios follow each photograph's own orientation so nothing important is cropped away.
// `view` picks another of the work's photographs (0 = its cover).
const layout = [
  { slug: 'freedom', ratio: '4/5', cls: 'md:col-span-7' },
  { slug: 'beyond-boundaries', ratio: '3/4', cls: 'md:col-span-4 md:col-start-9 md:mt-[30%]' },
  { slug: 'gossip', ratio: '4/5', position: '50% 42%', cls: 'md:col-span-4 md:col-start-2' },
  { slug: 'eternal-orbit', ratio: '3/4', cls: 'md:col-span-4 md:col-start-7 md:mt-[18%]' },
]

export default function SelectedWorks() {
  const t = useT()
  return (
    <section aria-labelledby="selected-title" className="wrap py-28 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SplitText as="h2" id="selected-title" className="display text-[clamp(2.4rem,1.4rem+3.6vw,4.6rem)]" text="Steel sculpture" />
        <Link to="/works" className="text-link text-[0.95rem]">{t('All works')}</Link>
      </div>
      <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-24 md:grid-cols-12 md:gap-y-24">
        {layout.map(({ slug, view = 0, ratio, position, cls }) => {
          const p = projectBySlug[slug]
          const image = [p.cover, ...p.gallery][view]
          return <ProjectCard key={slug} project={p} image={position ? { ...image, position } : image} ratio={ratio} className={cls} sizes="(min-width: 768px) 50vw, 100vw" />
        })}
      </div>
      <Link to="/works?category=steel" className="arrow-link mt-16 flex w-fit md:mt-24">{t('See the works')}</Link>
    </section>
  )
}
