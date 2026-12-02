import { Link } from 'react-router'
import ProjectCard from '../components/ProjectCard'
import { projectBySlug, projects } from '../data/projects'
import { categoryOf } from '../data/categories'
import { SplitText } from '../components/Motion'
import { useT } from '../i18n'

/*
  Stone sculpture: Kiran Adate's carved stone figures, on the home page in a room of their own
  (the clay-coloured room), straight after the opening and the stone monument, before Steel
  sculpture: the stone work is the first body of work a visitor meets. Three works, hand placed
  like Steel sculpture, so the page grows by about one screen; the rest of the Works page's Stone
  sculpture category is one click away (/works?category=stone).
  The two black-marble figures (each from a single block, in his own profile), then Nine Sacred
  Rivers (2026-12-02: placed in stone, moved here from Steel sculpture; its photograph is wide, so
  it has the wide place, full width on phones). Ratios keep each standing figure whole, head to base.
*/
const layout = [
  { slug: 'hugging', ratio: '2/3', cls: 'md:col-span-3 md:col-start-1' },
  { slug: 'spectator', ratio: '2/3', cls: 'md:col-span-3 md:col-start-4 md:mt-[24%]' },
  { slug: 'nine-sacred-rivers', ratio: '4/3', cls: 'col-span-2 md:col-span-6 md:col-start-7 md:mt-[12%]' },
]
const stoneCount = projects.filter((p) => categoryOf(p) === 'stone').length

export default function InStone() {
  const t = useT()
  return (
    <section aria-labelledby="stone-title" className="room-clay">
      <div className="wrap py-28 md:py-40">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <SplitText as="h2" id="stone-title" className="display col-span-12 text-[clamp(2.4rem,1.4rem+3.6vw,4.6rem)] md:col-span-6" text="Stone sculpture" />
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="max-w-[44ch] text-[1.02rem]">
              {t('Stone is where the work began. Figures carved by hand: in black marble, each from a single block, and couples worked out of the stone with the marks of the tools left in the surface.')}
            </p>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-20 md:grid-cols-12 md:gap-x-6">
          {layout.map(({ slug, ratio, cls }) => (
            <ProjectCard key={slug} project={projectBySlug[slug]} ratio={ratio} className={cls} showDiscipline={false} sizes={ratio === '4/3' ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'} />
          ))}
        </div>
        <Link to="/works?category=stone" className="arrow-link mt-16 flex w-fit md:mt-20">
          {t('All {n} works in stone', { n: stoneCount })}
        </Link>
      </div>
    </section>
  )
}
