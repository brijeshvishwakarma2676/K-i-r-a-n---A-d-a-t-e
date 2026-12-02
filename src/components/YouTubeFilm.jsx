import { useState } from 'react'
import { Play } from 'lucide-react'
import { useT } from '../i18n'

/*
  A YouTube film that loads only when asked: until then it is the film's own still (kept on this
  site, so nothing is fetched from YouTube) with a play button. Pressing play swaps in the player
  (youtube-nocookie.com) and starts it. film: { youtube, title, by, poster: { src, srcSet } }.
*/
export default function YouTubeFilm({ film, className = '' }) {
  const t = useT()
  const [on, setOn] = useState(false)
  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-stone ${className}`}>
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.youtube}?autoplay=1&rel=0`}
          title={film.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 block h-full w-full" aria-label={t('Play the film: {title}', { title: film.title })}>
          <img src={film.poster.src} srcSet={film.poster.srcSet} sizes="(min-width: 768px) 70vw, 100vw" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/70 text-white transition-transform duration-500 ease-gallery group-hover:scale-110 md:h-20 md:w-20">
              <Play size={26} strokeWidth={1.5} className="ml-1" fill="currentColor" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
