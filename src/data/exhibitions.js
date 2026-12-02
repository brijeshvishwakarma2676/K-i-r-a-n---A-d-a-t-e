/*
  EXHIBITIONS
  Source: the exhibition poster on the old inventfineart.com (gallery/other_products/10).
  Add each new exhibition, sculpture camp or art fair here; the newest appears first.

  Dates are ISO strings (YYYY-MM-DD), or the year alone ('2023') when only that is known, or ''
  when the show is not dated yet (it is listed under "Undated"). Whether a show is upcoming, current or past is worked
  out from today's date, so nothing needs to change when an exhibition opens or closes.

  kind     - 'Solo exhibition' | 'Group exhibition' | 'Sculpture camp' | 'Residency' | 'Art fair'
  works    - slugs from projects.js that were shown (none recorded yet)
  image    - a poster or installation view

  Each exhibition has its own page (/exhibitions/<slug>) telling the story of the opening, like the
  coverage of an occasion. Optional, as far as they are known:
  opening  - { date, time } of the opening or inauguration
  hours    - opening hours while the show runs
  address  - the venue's street address; `map` a directions link
  show     - what was shown ('Paintings and sculpture')
  guests   - [{ name, role, chief?, sample? }]: the chief guest (chief: true) first
  story    - the day itself:
               intro    a paragraph
               day      [{ time?, label, note, image?, sample? }], in order, shown as a timeline
               moments  [{ image, caption }], the photographs of the day
               words    [{ text, by }], from the visitors' book or the press
  press    - [{ image, caption }]: pages from newspapers and magazines about the show
  approx   - true when only the month is known: dates read "April 2012"
  imageCaption - the caption under the header picture (else "The invitation")
  sampleNote   - what the note above the story says is still sample or unconfirmed
  sample   - true while any of it is SAMPLE content (placeholder pictures, made-up wording, "name
             to come"), waiting for the studio's photographs and names. The page then says so
             above the story, marks each sample part, and is kept out of search engines (noindex,
             not in the sitemap). Replace the sample parts and remove `sample` when the real
             material arrives; a part marked `sample: true` on its own is sample even then.
*/

// A placeholder picture (ArtImage draws it, labelled "Placeholder image") until the photograph exists.
const placeholder = (alt, kind, material, seed, variant, ratio = '3/2') => ({ alt, ratio, plate: { kind, material, seed, variant } })

export const exhibitions = [
  // From Kiran Adate's own list (2 Dec 2026), which is the whole list shown; exact dates, images and
  // works shown to come.
  {
    slug: 'bombay-art-society-2013',
    title: 'Bombay Art Society Annual Exhibition',
    kind: 'Group exhibition',
    venue: 'The Bombay Art Society',
    city: 'Mumbai',
    start: '2013',
    end: '2013',
    text: 'Kiran Adate was awarded for sculpture by The Bombay Art Society in 2013.',
    works: [],
  },
  {
    slug: 'maharashtra-state-art-2014',
    title: 'Maharashtra State Art Exhibition',
    kind: 'Group exhibition',
    venue: '',
    city: 'Mumbai',
    start: '2014',
    end: '2014',
    text: 'The annual exhibition; Kiran Adate was awarded for sculpture at the Maharashtra State Art Exhibition in 2014.',
    works: [],
  },
  {
    // From its poster (sent 2026-12-02): "Dynamic Divine – The Art of Sculpture".
    slug: 'dynamic-divine-2026',
    title: 'Dynamic Divine',
    kind: 'Group exhibition',
    venue: 'Jehangir Art Gallery (Auditorium Hall)',
    city: 'Mumbai',
    start: '2026-08-25',
    end: '2026-08-31',
    hours: '11:00 am to 7:00 pm',
    address: '161-B, M.G. Road, Kala Ghoda, Mumbai 400 001',
    map: 'https://www.google.com/maps/search/?api=1&query=Jehangir+Art+Gallery+Mumbai',
    show: 'Sculpture',
    text: 'The Art of Sculpture: a group exhibition of sculpture by Kiran Adate, Sushma Walavalkar Adate, Kiran Shigvan and Karuna Shigvan.',
    works: ['freedom', 'couple', 'eternal-orbit', 'emotions', 'mother-and-child', 'family'],
    image: { id: 'kiran/poster-dynamic-divine', alt: 'Poster for Dynamic Divine, The Art of Sculpture, a group exhibition of sculpture at the Jehangir Art Gallery, Mumbai, 25 to 31 August 2026' },
    imageCaption: 'The poster',
    // The studio's photographs of the show and three press pages (sent 2026-12-02). Works are named
    // only where the press or the site says whose they are; people are not named (to confirm).
    story: {
      moments: [
        { image: { id: 'kiran/dynamic-divine-lamp', alt: 'The lamp lit to open Dynamic Divine at the Jehangir Art Gallery' }, caption: 'The lamp is lit to open the exhibition.' },
        { image: { id: 'kiran/dynamic-divine-hall', alt: 'The Auditorium Hall of the Jehangir Art Gallery with the sculptures of Dynamic Divine' }, caption: 'The Auditorium Hall during the show.' },
        { image: { id: 'kiran/dynamic-divine-eternal-orbit', alt: 'Two visitors beside Eternal Orbit, a stainless steel sculpture by Kiran Adate' }, caption: 'Eternal Orbit, stainless steel, by Kiran Adate.' },
        { image: { id: 'kiran/dynamic-divine-emotions', alt: 'Emotions, a black marble sculpture of two figures in an embrace by Kiran Adate' }, caption: 'Emotions, carved by hand in black marble, by Kiran Adate.' },
        { image: { id: 'kiran/dynamic-divine-guests', alt: 'Artists and guests standing together beside Couple, a sculpture by Kiran Adate' }, caption: 'Artists and guests beside Couple, by Kiran Adate.' },
        { image: { id: 'kiran/dynamic-divine-flowers', alt: 'A group of guests with flowers for the artists' }, caption: 'Flowers for the artists.' },
        { image: { id: 'kiran/dynamic-divine-setting-up', alt: 'Placing the sculptures on their plinths in the hall' }, caption: 'Placing the works in the hall.' },
        { image: { id: 'kiran/dynamic-divine-marble', alt: 'Two visitors beside a black marble sculpture' }, caption: 'Beside a black marble sculpture.' },
        { image: { id: 'kiran/dynamic-divine-marble-close', alt: 'A black marble sculpture with a carved grey figure, close' }, caption: 'Black marble, close.' },
        { image: { id: 'kiran/dynamic-divine-friends', alt: 'Friends of the artists with flowers in the hall' }, caption: 'Friends of the show.' },
        { image: { id: 'kiran/dynamic-divine-dancing', alt: 'Two visitors beside Dynamic Dancing, a bronze by Sushma Walavalkar Adate' }, caption: 'Dynamic Dancing, bronze, by Sushma Walavalkar Adate.' },
        { image: { id: 'kiran/dynamic-divine-dancing-guests', alt: 'Three visitors beside Dynamic Dancing' }, caption: 'Visitors at Dynamic Dancing.' },
        { image: { id: 'kiran/dynamic-divine-artists', alt: 'Two people beside a black marble sculpture' }, caption: 'Beside a black marble sculpture, at the opening.' },
        { image: { id: 'kiran/dynamic-divine-visitors', alt: 'Visitors walking among the sculptures' }, caption: 'Visitors among the sculptures.' },
        { image: { id: 'kiran/dynamic-divine-ring', alt: 'A steel figure inside a ring, with two visitors in the hall' }, caption: 'A figure in a ring of steel.' },
        // The same photograph as on the Freedom page, so the same id (the Gallery shows it once).
        { image: { id: 'kiran/freedom-on-show', alt: 'Guests on either side of Freedom, a stainless steel figure by Kiran Adate' }, caption: 'Guests beside Freedom, stainless steel, by Kiran Adate.' },
        { image: { id: 'kiran/dynamic-divine-seated', alt: 'Three guests beside a sculpture of seated figures' }, caption: 'Guests beside a work of seated figures.' },
        { image: { id: 'kiran/dynamic-divine-bronzes', alt: 'Visitors talking beside two bronzes of animals' }, caption: 'Talking by the bronzes.' },
        { image: { id: 'kiran/dynamic-divine-bronze-close', alt: 'A small bronze of entwined figures on a wooden base' }, caption: 'A small bronze, close.' },
      ],
    },
    // A film of the show by Art Circle Media, on YouTube (3 min 9 s, 28 August 2026). Its still is
    // kept on this site (public/film), so the page fetches nothing from YouTube until play is pressed.
    film: {
      youtube: 'naBKF0OHUWE',
      title: 'Dynamic Divine, a group exhibition of sculpture at the Jehangir Art Gallery',
      by: 'Art Circle Media',
      date: '2026-08-28',
      duration: 'PT3M9S',
      poster: { src: '/film/dynamic-divine-film-1280.webp', srcSet: '/film/dynamic-divine-film-640.webp 640w, /film/dynamic-divine-film-1280.webp 1280w' },
    },
    // Pages from the art press about the show.
    press: [
      { image: { id: 'kiran/press-art-affairs-2026', alt: 'Art Affairs, Art News, August 2026: Dynamic Divine, a group exhibition of sculptures' }, caption: 'Art Affairs, August 2026' },
      { image: { id: 'kiran/press-art-blogazine-2026', alt: 'Art Blogazine, 24 August 2026: Dynamic Divine, a group exhibition of sculptures in the Jehangir Art Gallery' }, caption: 'Art Blogazine, 24 August 2026' },
      { image: { id: 'kiran/press-art-gazette-2026', alt: 'Art Gazette, 28 August 2026: Dynamic Divine, a group exhibition of sculptures' }, caption: 'Art Gazette, 28 August 2026' },
    ],
  },

  {
    // Dates and "second solo show" from the description of Kala Samvad's film of it (to confirm).
    slug: 'life-journey-of-emotions-2023',
    title: 'Life – Journey of Emotions',
    kind: 'Solo exhibition',
    venue: 'Jehangir Art Gallery',
    city: 'Mumbai',
    start: '2023-04-11',
    end: '2023-04-17',
    address: '161 M.G. Road, Kala Ghoda, Mumbai 400 023',
    map: 'https://www.google.com/maps/search/?api=1&query=Jehangir+Art+Gallery+Mumbai',
    show: 'Sculpture',
    text: 'Kiran Adate’s second solo sculpture exhibition at the Jehangir Art Gallery.',
    works: [],
    // A film of the show by Kala Samvad, on YouTube (7 min 7 s, 17 April 2023).
    film: {
      youtube: '-80Wdv9pl1k',
      title: 'Life – Journey of Emotions, an exhibition of sculpture by Kiran Adate',
      by: 'Kala Samvad',
      date: '2023-04-17',
      duration: 'PT7M7S',
      poster: { src: '/film/life-journey-of-emotions-film-1280.webp', srcSet: '/film/life-journey-of-emotions-film-640.webp 640w, /film/life-journey-of-emotions-film-1280.webp 1280w' },
    },
  },
  {
    slug: 'monsoon-show-2005',
    title: 'Monsoon Show',
    kind: 'Group exhibition',
    venue: 'Jehangir Art Gallery',
    city: 'Mumbai',
    start: '2005',
    end: '2005',
    address: '161 M.G. Road, Kala Ghoda, Mumbai 400 023',
    map: 'https://www.google.com/maps/search/?api=1&query=Jehangir+Art+Gallery+Mumbai',
    works: [],
  },
  {
    slug: 'arpanam',
    title: 'Arpanam',
    kind: 'Charity exhibition',
    venue: 'P. L. Deshpande Academy, Dadar',
    city: 'Mumbai',
    start: '',
    end: '',
    text: 'A charity exhibition dedicated to farmers.',
    works: [],
  },
  {
    slug: 'les-tresors-curated-show',
    title: 'Masters & Contemporary Artists',
    kind: 'Curated group exhibition',
    venue: 'One International Center, Dadar',
    city: 'Mumbai',
    start: '',
    end: '',
    text: 'A curated group show of masters and contemporary artists by Les Trésors Art Gallery.',
    works: [],
  },
  {
    // From the printed invitation (sent 2026-12-02): "Life – Journey of Emotions…", Kiran Adate's solo
    // sculpture exhibition, 18 to 24 April 2012. His list calls the 2012 show "Journey of Life"; the
    // invitation's own title is used (see CONTENT-TO-CONFIRM.md). The page keeps its address.
    slug: 'jehangir-art-gallery-2012',
    title: 'Life – Journey of Emotions',
    kind: 'Solo exhibition',
    venue: 'Jehangir Art Gallery',
    city: 'Mumbai',
    start: '2012-04-18',
    end: '2012-04-24',
    opening: { date: '2012-04-18', time: '6:00 pm' },
    hours: '11:00 am to 7:00 pm',
    address: '161-B, M.G. Road, Kala Ghoda, Mumbai 400 005',
    map: 'https://www.google.com/maps/search/?api=1&query=Jehangir+Art+Gallery+Mumbai',
    show: 'Sculpture',
    text: 'Kiran Adate’s solo sculpture exhibition, opened on 18 April 2012 by the chief guest, Devendra Darda, Managing Director of Lokmat.',
    works: [],
    image: { id: 'kiran/invitation-2012', alt: 'Invitation to Life – Journey of Emotions, Kiran Adate’s solo sculpture exhibition at the Jehangir Art Gallery, 18 to 24 April 2012' },
    guests: [
      { name: 'Devendra Darda', role: 'Chief guest, Managing Director of Lokmat', chief: true },
      { name: 'Dr. Vijaypat Singhania', role: 'Former Chairman of the Raymond Group' },
    ],
    story: {
      moments: [
        {
          image: { id: 'kiran/exhibition-2012', position: '50% 28%', alt: 'Dr. Vijaypat Singhania beside a stone sculpture by Kiran Adate at the Jehangir Art Gallery, April 2012' },
          caption: 'Dr. Vijaypat Singhania, former Chairman of the Raymond Group, beside a stone sculpture by Kiran Adate at the exhibition, 21 April 2012.',
        },
        {
          image: { id: 'kiran/exhibition-2012-couple', alt: 'Dr. Vijaypat Singhania beside a stone sculpture of two figures in an embrace by Kiran Adate, April 2012' },
          caption: 'Dr. Vijaypat Singhania with a second stone sculpture by Kiran Adate: two figures in an embrace, 21 April 2012.',
        },
      ],
    },
  },

  {
    slug: 'vision-of-art',
    title: 'Vision of Art',
    kind: 'Group exhibition',
    venue: 'Jehangir Art Gallery (Auditorium Hall)',
    city: 'Mumbai',
    start: '2016-05-17',
    end: '2016-05-23',
    text: 'A group show of paintings and sculpture, opened on 17 May 2016 by the chief guest, Devendra Darda, Managing Director of Lokmat.',
    works: [],
    // The printed invitation card (sent 2026-12-02), with his stone sculpture on its front; the earlier
    // poster from the old site was 'gallery/other_products/10'.
    image: { id: 'kiran/invitation-vision-of-art', alt: 'Invitation card for Vision of Art, a paintings and sculpture group show at Jehangir Art Gallery, Mumbai, 17 to 23 May 2016, with a stone sculpture by Kiran Adate' },
    // From the poster: the opening, the chief guest, the hours and the address.
    opening: { date: '2016-05-17', time: '4:00 pm' },
    hours: '11:00 am to 7:00 pm',
    address: '161 M.G. Road, Kala Ghoda, Mumbai 400 023',
    map: 'https://www.google.com/maps/search/?api=1&query=Jehangir+Art+Gallery+Mumbai',
    show: 'Paintings and sculpture',
    // SAMPLE CONTENT below (marked `sample`), until the studio sends the photographs of the day and
    // the names of the guests. Only the chief guest, the dates, times and place are from the poster.
    sample: true,
    guests: [
      { name: 'Devendra Darda', role: 'Chief guest, Managing Director of Lokmat', chief: true },
      { name: 'Name to come', role: 'Guest of honour', sample: true },
      { name: 'Name to come', role: 'Participating artist', sample: true },
      { name: 'Name to come', role: 'Participating artist', sample: true },
    ],
    story: {
      intro: 'At four in the afternoon of 17 May 2016 the Auditorium Hall of the Jehangir Art Gallery opened on Vision of Art, a group show of paintings and sculpture. Kiran Adate’s sculpture stood among the paintings, and the hall filled with artists, collectors, family and friends for the inauguration.',
      day: [
        { time: '4:00 pm', label: 'The doors open', note: 'Guests arrive at the Auditorium Hall, where the works have been hung and placed the day before.', image: placeholder('Guests arriving at the Auditorium Hall', 'studio', 'stone', 11), sample: true },
        { label: 'The inauguration', note: 'The chief guest, Devendra Darda, Managing Director of Lokmat, lights the lamp and declares the exhibition open.', image: placeholder('The chief guest lighting the lamp', 'portrait', 'bronze', 12), sample: true },
        { label: 'Through the hall', note: 'The chief guest walks through the show with the artists, stopping at each work; Kiran Adate speaks about his sculpture and how it was made.', image: placeholder('The chief guest with Kiran Adate at his sculpture', 'sculpture', 'bronze', 13), sample: true },
        { label: 'The evening', note: 'Conversations, photographs and the first notes in the visitors’ book, until the gallery closes.', image: placeholder('Guests talking in the hall in the evening', 'studio', 'steel', 14), sample: true },
        { label: 'The week', note: 'The exhibition stays open every day until 23 May, from 11:00 am to 7:00 pm.' },
      ],
      moments: [
        { image: placeholder('The lamp, lit', 'texture', 'bronze', 21, 'bronze'), caption: 'The lamp, lit for the inauguration' },
        { image: placeholder('Kiran Adate with the chief guest', 'portrait', 'stone', 22), caption: 'Kiran Adate with the chief guest' },
        { image: placeholder('A sculpture under the gallery lights', 'sculpture', 'steel', 23), caption: 'A sculpture under the gallery lights' },
        { image: placeholder('Guests in the Auditorium Hall', 'studio', 'stone', 24), caption: 'Guests in the Auditorium Hall' },
        { image: placeholder('The artists together', 'portrait', 'bronze', 25), caption: 'The artists of the show together' },
        { image: placeholder('The visitors’ book', 'texture', 'stone', 26, 'stone'), caption: 'The visitors’ book' },
      ],
      words: [
        { text: 'A show where the sculpture holds its own among the paintings.', by: 'From the visitors’ book' },
        { text: 'The sculpture stays with you after you leave the hall.', by: 'From the visitors’ book' },
      ],
    },
  },
]

const today = () => new Date().toISOString().slice(0, 10)

export function statusOf(x, now = today()) {
  if (!x.start) return 'past' // not dated yet
  if (now < x.start) return 'upcoming'
  if (now > x.end) return 'past'
  return 'current'
}

// Dates are written in the visitor's language (en, hi, mr), with Latin digits throughout.
const LOCALE = { en: 'en-GB', hi: 'hi-IN-u-nu-latn', mr: 'mr-IN-u-nu-latn' }
const TO = { en: ' to ', hi: ' से ', mr: ' ते ' }
// English dates ("17 May 2016") are written directly. Hindi and Marathi use the browser's date
// formatter, which is slow to set up, so each one (per language and style) is made once and kept.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const formatters = new Map()
function fmt(iso, opts, lang = 'en') {
  if (!LOCALE[lang] || lang === 'en') {
    const [y, m, d] = iso.split('-').map(Number)
    return [opts.day && d, opts.month && MONTHS[m - 1], opts.year && y].filter(Boolean).join(' ')
  }
  const key = `${lang} ${JSON.stringify(opts)}`
  if (!formatters.has(key)) formatters.set(key, new Intl.DateTimeFormat(LOCALE[lang], opts))
  return formatters.get(key).format(new Date(`${iso}T00:00:00`))
}

// "17 to 23 May 2016", "16 October to 20 December 2026", or with both years across a new year
export function dateRange(x, lang = 'en') {
  if (!x.start) return ''
  if (x.start.length === 4) return x.start // only the year is known
  if (x.approx) return fmt(x.start, { month: 'long', year: 'numeric' }, lang)
  const [ys, ms] = [x.start.slice(0, 4), x.start.slice(5, 7)]
  const [ye, me] = [x.end.slice(0, 4), x.end.slice(5, 7)]
  const to = TO[lang] || TO.en
  const b = fmt(x.end, { day: 'numeric', month: 'long', year: 'numeric' }, lang)
  if (ys !== ye) return `${fmt(x.start, { day: 'numeric', month: 'long', year: 'numeric' }, lang)}${to}${b}`
  if (ms !== me) return `${fmt(x.start, { day: 'numeric', month: 'long' }, lang)}${to}${b}`
  return `${fmt(x.start, { day: 'numeric' }, lang)}${to}${b}`
}

// One day: "17 May 2016"
export const dateOf = (iso, lang = 'en') => fmt(iso, { day: 'numeric', month: 'long', year: 'numeric' }, lang)

// Where a show was: venue and city, or the city alone when the venue is not known.
export const placeOf = (x, t = (v) => v) => [x.venue, x.city].filter(Boolean).map((v) => t(v)).join(', ')

/*
  Sample content stays in the data (the structure of a page, ready for the real material) but is not
  shown while SHOW_SAMPLE is false: no placeholder pictures, no "Name to come", no sample texts.
  Set it to true to preview a page with its sample parts. `visible(x)` is what a page may show.
*/
export const SHOW_SAMPLE = false
export function visible(x) {
  const story = x.story || {}
  const real = (item) => SHOW_SAMPLE || !item.sample
  const photo = (image) => SHOW_SAMPLE || Boolean(image?.id) // a placeholder picture has no photograph id
  const isSample = !!x.sample && !SHOW_SAMPLE // the page's own story texts are sample while x.sample
  const day = (story.day || []).filter(real).map((s) => (photo(s.image) ? s : { ...s, image: undefined }))
  return {
    sample: !!x.sample && SHOW_SAMPLE,
    intro: isSample ? null : story.intro,
    day: day.length > 1 ? day : [], // a single step is not a story
    moments: (story.moments || []).filter((m) => real(m) && photo(m.image)),
    words: isSample ? [] : story.words || [],
    guests: (x.guests || []).filter(real),
  }
}
// Whether a show has a story of its own day to tell (photographs or a timeline) once sample parts are hidden.
export const hasStory = (x) => {
  const v = visible(x)
  return v.day.length > 0 || v.moments.length > 0
}

export const yearOf = (x) => (x.start ? Number(x.start.slice(0, 4)) : null)

// The exhibition to feature on the home page: a current one, else the next upcoming, else the latest.
export function featuredExhibition(now = today()) {
  if (!exhibitions.length) return null
  const sorted = [...exhibitions].sort((a, b) => (a.start < b.start ? 1 : -1))
  return (
    sorted.find((x) => statusOf(x, now) === 'current') ||
    [...sorted].reverse().find((x) => statusOf(x, now) === 'upcoming') ||
    // else the latest past show that has a picture to show (a bare year-only listing is not featured)
    sorted.find((x) => x.image) ||
    sorted[0]
  )
}
