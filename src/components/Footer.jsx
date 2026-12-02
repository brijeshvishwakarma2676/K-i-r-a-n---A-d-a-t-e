import { useRef } from 'react'
import { Link } from 'react-router'
import { useReveal } from '../lib/reveal'
import { useToday } from '../lib/useToday'
import { site } from '../data/site'
import { disciplines } from '../data/disciplines'
import { useT } from '../i18n'

export default function Footer() {
  const year = useToday().slice(0, 4)
  const t = useT()
  const name = useRef(null)
  useReveal(name)
  return (
    <footer className="on-dark overflow-hidden bg-basalt text-bone">
      <div className="wrap pb-10 pt-20 md:pt-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="caption mb-2">{t(site.role)}</p>
            <p className="display text-[clamp(1.8rem,1.3rem+1.6vw,2.6rem)] leading-tight">{site.name}</p>
            <p className="caption mt-2">{t(site.basedIn)}</p>
            <a href={`mailto:${site.email}`} className="text-link mt-8 inline-block text-[1.05rem] text-bone/90 hover:text-bone">
              {site.email}
            </a>
            <p className="mt-3 text-[0.95rem] text-bone/80">
              <a href={`tel:${site.phones[0].tel}`} className="-my-1 inline-block py-1 tabular-nums hover:text-bone">{site.phones[0].label}</a>
            </p>
            <p className="mt-1 text-[0.95rem] text-bone/80">
              <a href={site.instagram.href} target="_blank" rel="noreferrer" className="-my-1 inline-block py-1 hover:text-bone">{t('Instagram')} {site.instagram.handle}</a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-6 md:col-start-7">
            <div>
              <h2 className="caption mb-3">{t('Works')}</h2>
              <ul className="text-[0.9rem]">
                {disciplines.map((d) => (
                  <li key={d.slug}>
                    <Link to={`/works/${d.slug}`} className="inline-block py-1 text-bone/85 hover:text-bone">{t(d.shortName)}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="caption mb-3">{t('Site')}</h2>
              <ul className="text-[0.9rem]">
                <li><Link to="/about" className="inline-block py-1 text-bone/85 hover:text-bone">{t('About')}</Link></li>
                <li><Link to="/exhibitions" className="inline-block py-1 text-bone/85 hover:text-bone">{t('Exhibitions')}</Link></li>
                <li><Link to="/gallery" className="inline-block py-1 text-bone/85 hover:text-bone">{t('Gallery')}</Link></li>
                <li><Link to="/material" className="inline-block py-1 text-bone/85 hover:text-bone">{t('Material and light')}</Link></li>
                <li><Link to="/contact" className="inline-block py-1 text-bone/85 hover:text-bone">{t('Contact')}</Link></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="caption mb-4">{t('Studio')}</h2>
              <p className="text-[0.9rem] leading-relaxed text-bone/85">
                {t('{place}, near {city}', { place: site.address.area, city: site.basedIn })}
              </p>
              <p className="caption mt-5 max-w-[24ch]">
                {t('The studio’s architectural and garden work is on')}{' '}
                <a href={site.products.url} target="_blank" rel="noreferrer" className="underline decoration-bone/30 underline-offset-4 hover:text-bone">
                  {site.products.name}
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* The name, rising letter by letter as the page ends */}
        <p
          ref={name}
          aria-hidden="true"
          className="rv-words display latin mt-16 select-none whitespace-nowrap pb-[0.16em] text-center text-[13.5vw] font-light leading-[0.8] tracking-[-0.03em] text-bone/[0.08] md:mt-20"
          style={{ '--rv-step': '0.05s', '--rv-dur': '1.2s', '--rv-from': '100%', '--rv-turn': '0deg' }}
        >
          {site.name.split('').map((ch, i) => (
            <span key={i} className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em]">
              <span className="rv-word inline-block whitespace-pre" style={{ '--rv-i': i }}>
                {ch}
              </span>
            </span>
          ))}
        </p>

        <div className="flex flex-col gap-2 border-t border-bone/15 pt-6 sm:flex-row sm:justify-between">
          <p className="caption">© {year} {site.name}</p>
          {site.credit && (
            <p className="caption">
              <a href={site.credit.url} target="_blank" rel="noreferrer" className="underline decoration-bone/30 underline-offset-4 hover:text-bone">
                {site.credit.name}
              </a>
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
