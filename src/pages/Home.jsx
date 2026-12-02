import Seo, { personLd, studioLd, websiteLd } from '../components/Seo'
import { artist } from '../data/site'

// The site, the artist and his studio, described for search engines.
const jsonLd = [websiteLd(), personLd(artist), studioLd()]
import Hero from '../sections/Hero'
import Statement from '../sections/Statement'
import Monument from '../sections/Monument'
import SelectedWorks from '../sections/SelectedWorks'
import InStone from '../sections/InStone'
import RecentExhibition from '../sections/RecentExhibition'
import Recognition from '../sections/Recognition'
import Studio from '../sections/Studio'
import PressBand from '../sections/PressBand'
import InPlace from '../sections/InPlace'
import MaterialStudies from '../sections/MaterialStudies'
import ArtistIntro from '../sections/ArtistIntro'
import Invitation from '../sections/Invitation'

// Sections below the first screen are wrapped in .cv-auto: the browser skips rendering them until
// they come near the screen, which keeps scrolling light on modest computers.
export default function Home() {
  return (
    <>
      <Seo jsonLd={jsonLd} />
      <Hero />
      <div className="cv-auto room-dark">
        {/* The monument first, then his words on it (asked for by Kiran Adate, 2026-12-01) */}
        <Monument />
        <Statement />
      </div>
      <div className="cv-auto"><InStone /></div>
      {/* The Sculpture of Hawker in a section of its own, before Steel sculpture (2026-12-02) */}
      <div className="cv-auto pb-28 md:pb-40">
        <Monument
          slug="sculpture-of-hawker"
          view={4}
          aspect="aspect-[3/4]"
          narrow
          text="The country’s first sculpture of a hawker, welded in the workshop in 2007 and unveiled at Samvidhan Square, Nagpur, in January 2015."
        />
      </div>
      <div className="cv-auto"><SelectedWorks /></div>
      <div className="cv-auto"><RecentExhibition /></div>
      {/* Kiran Adate with the people his work is made for, and his clients (2026-12-02) */}
      <div className="cv-auto"><Recognition /></div>
      <div className="cv-auto"><Studio /></div>
      <div className="cv-auto"><PressBand /></div>
      <div className="cv-auto"><InPlace /></div>
      <div className="cv-auto"><MaterialStudies /></div>
      <div className="cv-auto">
        <ArtistIntro />
        <Invitation />
      </div>
    </>
  )
}
