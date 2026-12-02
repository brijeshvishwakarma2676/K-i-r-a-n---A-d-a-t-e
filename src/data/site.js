/*
  ARTIST AND STUDIO INFORMATION
  The site is Kiran Adate's (name as spelt by the owner in the meeting of 2026-10-24);
  Invent Fine Art is the studio Kiran Adate leads, and all works shown are made there.
  Source: the old inventfineart.com (raw_html), as checked for site-v4 (app/data/site.js,
  content.js, clients.js). Values marked CONFIRM are carried over from site-v4's
  CONTENT-GAPS.md and still need the owner's confirmation before launch.
*/

export const site = {
  name: 'Kiran Adate',
  // The title written before the name, as is usual for artists in India: "Sculptor Kiran Adate".
  // Wherever the name stands as the artist's name (header, hero, headings, page titles) it carries
  // the title; in running text ("by Kiran Adate", "Kiran Adate is a sculptor…") it does not.
  role: 'Sculptor',
  fullName: 'Sculptor Kiran Adate',
  short: 'Sculptor, Mumbai',
  studio: 'Invent Fine Art',
  studioRole: 'Studio of sculptors, painters and designers',
  tagline: 'Contemporary sculptor. Stone, bronze, stainless steel.', // from the profile's title page (portfolio cover)
  // The home page's opening line (asked for 2026-12-01, in place of the tagline and the workshop line).
  heroLine: 'Founder of Invent Fine Art', // beside the portrait in the opening; Kiran Adate: no comma after Founder (2026-12-02)
  heroRole: 'Contemporary sculptor', // the small line over the name in the opening (also About and the home intro)
  basedIn: 'Mumbai',
  since: 2008, // the studio's founding year. CONFIRM: the old home page says 2008, the old about page 2009
  url: 'https://kiranadate.com', // the live domain (www and http redirect here), 2026-12-02
  description:
    'Kiran Adate is a contemporary sculptor in Mumbai, trained at the Sir J.J. School of Art: figures, devotional forms, animals and abstract work in stone, bronze and stainless steel, and relief murals.',

  // The home page's search snippet (about 150 characters; Google cuts longer ones).
  metaDescription:
    'Kiran Adate, contemporary sculptor in Mumbai trained at Sir J.J. School of Art: figures, devotional and abstract works in stone, bronze and stainless steel.',

  // Kiran Adate's own email and address, from his resume (2 Sep 2025): the only ones shown (2026-12-02).
  email: 'kiranadate@gmail.com',
  phones: [
    { label: '+91 93232 10327', tel: '+919323210327' },
    { label: '+91 96196 60089', tel: '+919619660089' },
    { label: '+91 89767 77123', tel: '+918976777123' },
  ],
  whatsapp: 'https://wa.me/919323210327', // CONFIRM: which number has WhatsApp

  address: {
    label: 'Address',
    lines: ['A-001, Bldg. no. 82, 3rd Road', 'Sriprastha Complex', 'Nalasopara West 401203'],
    area: 'Nalasopara West', // named in running text ("at Nalasopara West, near Mumbai")
    map: 'https://www.google.com/maps/search/?api=1&query=Sriprastha+Complex,+Nalasopara+West,+401203',
    lat: 19.42, // Nalasopara West, for the map of public works
    lon: 72.79,
  },
  visits: 'Studio visits by appointment.',
  // Visitor statistics without cookies (so no cookie banner is needed). Off while both are null.
  // Cloudflare Web Analytics (free): paste the token from its dashboard. Plausible (paid): the
  // site's domain as registered there. Only one is used; Cloudflare wins if both are set.
  analytics: { cloudflareToken: null, plausibleDomain: null },

  // Two PDFs to download (About, Contact):
  //   profile    Kiran Adate's own artist profile, as he made it: his statement and eight works with
  //              sizes and concepts (a copy with its photographs stored more compactly, 18 MB to
  //              3.4 MB, same size and look; the text is unchanged).
  //   portfolio  the /portfolio page saved by scripts/make-portfolio-pdf.mjs: everything on the
  //              site (public works, more works, press, contact). Remake it when works change.
  pdfs: {
    profile: { href: '/kiran-adate-profile.pdf', label: 'Artist profile', pages: 9, size: '3.4 MB' },
    portfolio: { href: '/kiran-adate-portfolio.pdf', label: 'Full portfolio', pages: 17, size: '3.2 MB' },
  },
  portfolioPdf: '/kiran-adate-portfolio.pdf',

  // The studio's product lines (planters, FRP and GRC architectural work, water and garden work)
  // are not part of the portfolio; one line in the footer and on the Works page points to them.
  products: { name: 'Invent Fine Art', url: 'https://www.inventfineart.com', note: 'Planters, architectural work in FRP and GRC, and water and garden work' },

  certification: 'ISO 9001 certified', // CONFIRM: the old site says ISO 9001:2008, a version withdrawn in 2018

  // No gallery represents the studio. Set { name, city, href } to show a line, or leave null.
  representation: null,

  // The studio's Instagram (added 2026-12-02), in the footer, on Contact and in the studio's search data.
  instagram: { handle: '@inventfineart', href: 'https://www.instagram.com/inventfineart/' },

  social: [{ label: 'YouTube', href: 'https://www.youtube.com/watch?v=cVt-3vbENOQ' }], // the film linked from the old home page

  credit: null, // no website credit in the footer (removed 2026-12-01)
}

// The main menu (2026-12-02). Material and light is not in it: it opens from the home page's
// studies, the footer and the About page. `isNew` shows a small "New" beside the label.
export const nav = [
  { to: '/about', label: 'About' },
  { to: '/works', label: 'Works' },
  { to: '/exhibitions', label: 'Exhibitions' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

// The artist. The statement, vision and mediums are Kiran Adate's own words, as written in his
// artist profile (Kiran Adate_ Profile.pdf, 2026), which he gave as the official text: keep them
// word for word. Only spelling slips are corrected (see CONTENT-TO-CONFIRM.md).
export const artist = {
  // The profile's closing line of the artist statement.
  statement:
    'For me, sculpture is an ongoing dialogue between material, imagination, and space—a process of transforming matter into a meaningful visual experience.',
  statementSource: 'Kiran Adate, artist profile',

  // The profile's artist statement, in full.
  statementFull: [
    'My artistic journey has evolved through a continuous exploration of form, material, texture, and space. Having created numerous sculptures in stone and bronze, I have developed a deep appreciation for their timeless qualities, expressive strength, and permanence.',
    'In my contemporary practice, I am increasingly drawn towards stainless steel as a medium that reflects the spirit of modern life. Its strength, durability, and reflective surfaces allow me to explore abstract forms, geometric compositions, and organic expressions while creating a dynamic interaction with light and the surrounding environment. My transition from stone and bronze to stainless steel represents an evolution in my artistic language, while my core interests remain rooted in form, balance, proportion, and spatial harmony. Through my sculptures, I seek to establish a meaningful dialogue between material, imagination, and space, transforming solid matter into an engaging visual experience.',
  ],

  // The profile's "Contemporary artistic vision".
  vision:
    'My current artistic vision centres on stainless steel as a medium of contemporary expression. Inspired by the evolving character of urban spaces and modern material culture, I explore reflective surfaces, fluid geometries, and figurative sculptural forms that interact with their surroundings. I aspire to create artworks that engage viewers through light, reflection, proportion, and spatial experience, bringing together material innovation, artistic sensitivity, and the enduring spirit of sculpture.',

  // The About page opens with his own first sentence from the profile's artist statement.
  lead: 'My artistic journey has evolved through a continuous exploration of form, material, texture, and space.',
  // A short factual line (home page's artist section, portfolio), kept to two sentences.
  shortBio:
    'I am a freelance sculptor and the founder of Invent Fine Art, with over two decades of expertise in creating monumental and intricate fine art installations.', // his own words, from his resume

  // Kiran Adate's own words, from his text on the Statue of Freedom of Press (sent 2026-12-01), shown
  // on the home page under the statue. His words on the Sculpture of Hawker (Lokmat Times, 7 January
  // 2015) stay on that work's page.
  quote: {
    text: 'The Statue of Freedom of Press is more than a representation of a daily ritual; it is a tribute to freedom of expression, the power of information and the essential role of journalism in a democratic society.',
    work: 'Statue of Freedom of Press',
  },

  // Facts reported in the same article: home village, art school, and how the two Nagpur works began.
  // The client's clippings from 7 January 2015, all on the unveiling of the Sculpture of Hawker.
  press: [
    { year: 2015, title: 'Salute to untiring efforts!', outlet: 'Lokmat Times, Nagpur, 7 January 2015, front page', image: 'kiran/press-lokmat-times-front', work: 'sculpture-of-hawker' },
    { year: 2015, title: 'Capturing commitment in a tough task: Adate', outlet: 'Lokmat Times, Nagpur, 7 January 2015', image: 'kiran/press-lokmat-times-adate', work: 'sculpture-of-hawker' },
    { year: 2015, title: 'श्रम को सलाम', outlet: 'Lokmat Samachar, Nagpur, 7 January 2015, front page', image: 'kiran/press-lokmat-samachar-front', work: 'sculpture-of-hawker' },
    { year: 2015, title: 'समर्पण का शिल्प बनाना चुनौतीपूर्ण', outlet: 'Lokmat Samachar, Nagpur, January 2015', image: 'kiran/press-lokmat-samachar-inside', work: 'sculpture-of-hawker' },
    { year: 2015, title: 'कष्टाला सलाम, त्यागाचा गौरव', outlet: 'Lokmat, Nagpur, 7 January 2015', image: 'kiran/press-lokmat-marathi', work: 'sculpture-of-hawker' },
  ],
  // His major commissions: those with a page (slug) and his own text, then the project references in his
  // resume (2 Dec 2026), which have no photographs yet. year '' where not yet known.
  majorCommissions: [
    { year: '2024–25', slug: 'spiral', place: 'K Raheja Corp, Worli, Mumbai' },
    { year: 2024, title: 'GRC water-body wall features', place: 'Nano Grand Central Park, Thane' },
    { year: 2022, title: 'Chhatrapati Shivaji Maharaj statue', place: 'for the Maratha Battalion, Jhansi' },
    { year: 2019, title: 'Representing Strength of the Indian Navy, wall mural', place: 'Navy Nagar, Mumbai' },
    { year: 2023, slug: 'soaring-higher', place: 'SBI Capital Markets Limited, BKC, Mumbai, with The Good Edge' },
    { year: 2018, slug: 'nine-sacred-rivers', place: 'Prerna Sthal, Nagpur, for Shri Vijay Darda' },
    { year: '', slug: 'ribbon-in-a-reception-lobby', place: 'NECO corporate office, Nagpur' },
    { year: '', slug: 'gossip', place: 'Yavatmal House, Nagpur, for Mr. Vijay Darda' },
    { year: '', slug: 'running-figure', place: 'House of Abhinandan Lodha, Dapoli' },
    { year: 2007, slug: 'statue-of-freedom-of-press', place: 'Lokmat Media, Butibori, Nagpur' },
  ],
  // From his resume (2 Dec 2026), newest first.
  awards: [
    { year: 2019, text: 'The Bombay Art Society Award, Mumbai' },
    { year: 2019, text: 'Art Society of India Award, Mumbai' },
    { year: 2016, text: 'National Exhibition of Art Award, Delhi' },
    { year: 2014, text: 'Award for Sculpture, Maharashtra State Art Exhibition' },
    { year: 2013, text: 'Award for Sculpture, The Bombay Art Society' },
    { year: 2005, text: 'Award for Sculpture, Annual Art Exhibition, Mumbai' },
    { year: 2004, text: 'Award for Sculpture, Annual Art Exhibition, Sir J.J. School of Art' },
    { year: 2003, text: 'Mayo Memorial Award, for “Family”, a sculpture in stone' },
  ],
  // Collections (2026-12-02): who has Kiran Adate's work, and which work: his clients and collectors.
  // Each entry names the works made for them (`slug` for a work with a page, else `title` and `year`).
  // Shown as a section of its own on About.
  collections: [
    { name: 'Mr. Vijay Darda and Lokmat Media', works: [{ slug: 'nine-sacred-rivers' }, { slug: 'gossip' }, { slug: 'statue-of-freedom-of-press' }, { slug: 'sculpture-of-hawker' }] },
    { name: 'K Raheja Corp', works: [{ slug: 'spiral' }] },
    { name: 'SBI Capital Markets', works: [{ slug: 'soaring-higher' }] },
    { name: 'NECO, Nagpur', works: [{ slug: 'ribbon-in-a-reception-lobby' }] },
    { name: 'Mr. Abhinandan Lodha', works: [{ slug: 'running-figure' }] },
    { name: 'Indian Navy', works: [{ title: 'Representing Strength of the Indian Navy, wall mural', year: 2019 }] },
    { name: 'Maratha Battalion, Indian Army', works: [{ title: 'Chhatrapati Shivaji Maharaj statue', year: 2022 }] },
  ],
  // Also collectors, from his resume (spellings corrected: Singhania). Which works they have is not
  // known yet (CONTENT-TO-CONFIRM.md); when it is, move each into `collections` with its works.
  privateCollections: ['Mrs. Sangita Jindal', 'Dr. Vijaypat Singhania', 'Mr. Aditya Vikram Ramesh Somani', 'Mr. Rohan Shah', 'Mr. Ramesh Jayswal'],
  publicWorks: [
    // lat/lon place each work on the chart on the About page (town level, not exact); `map` opens
    // the place in Google Maps by name.
    { year: 2007, slug: 'statue-of-freedom-of-press', place: 'Lokmat Media printing press, Butibori, Nagpur', town: 'Butibori', lat: 20.93, lon: 78.95, map: 'https://www.google.com/maps/search/?api=1&query=Lokmat+printing+press+Butibori+Nagpur' },
    { year: 2015, slug: 'sculpture-of-hawker', place: 'Samvidhan Square, Nagpur; unveiled 6 January 2015', town: 'Nagpur', lat: 21.15, lon: 79.08, map: 'https://www.google.com/maps/search/?api=1&query=Samvidhan+Square+Nagpur' },
  ],
  education: { course: 'G.D. Art, Sculpture & Modelling', school: 'Sir J.J. School of Art, Mumbai', year: 2005 },

  // The artist's work in progress: carving stone with a pointing machine (client photograph, 2012).
  portrait: { id: 'kiran/carving-with-a-pointing-machine', alt: 'Carving stone with a pointing machine, 2012' },

  materialsNote: 'Stone, bronze and stainless steel, and mixed media. For relief murals the studio also works in FRP and GRC.',

  // Clients named on the old site (our_client.html, 2017), shown only on the About page as a
  // record of commissions. CONFIRM: is the list current, and may it be published?
  commissions: [
    'Ashoka Restaurant, Nagpur',
    'B.E. Billimoria & Co. Ltd.',
    'Bombay Realty',
    'Chromed Design Studio, New Delhi',
    'CRISIL Risk & Infrastructure Solutions Ltd.',
    'Everest Moscot, Mumbai',
    'HiMedia Laboratories Pvt. Ltd., Mumbai',
    'India Fashion, Mumbai',
    'Indian Army, HQ 54 Inf Div., Hyderabad',
    'Indian Navy, HQ Magna, Porbandar',
    'Jay Associates',
    'Kalpataru, Mumbai',
    'Kotak Mahindra Bank',
    'L&T Finance Limited',
    'Lokmat News Paper Pvt. Ltd.',
    'M Moser Design Associates India Pvt. Ltd.',
    'Mahaavir, Navi Mumbai',
    'Mahindra Lifespace Developers Ltd., Mumbai',
    'Make Well Construction',
    'Mantri Developers',
    'Naik Navare Developers Pvt. Ltd., Mumbai',
    'Pendse & Associates',
    'Raymond Ltd., Mumbai',
    'Runwal Developers Pvt. Ltd.',
    'S.K. Associate, Mumbai',
    'Sanderson Group (India) Pvt. Ltd.',
    'Shree Mahalaxmi Developers, Neral',
    'Struct-Mast Engineers, Mumbai',
    'The Wadhwa Group, Mumbai',
    'Vardan Nursing Home Pvt. Ltd., Mumbai',
    'Vikram Tea Processor Pvt. Ltd., Jalna',
    'Wadhawan Holdings Pvt. Ltd., Mumbai',
    'White Shadow, Coimbatore',
    'Zenith Group, Kamothe',
  ],
}

// A WhatsApp chat with the studio, opened with a first message already written (about one work,
// when `work` is given). Visitors can edit it before sending.
export function whatsappLink(work) {
  const text = work
    ? `Hello, I would like to ask about “${work.title}” by ${site.name}: ${site.url}/works/${work.discipline}/${work.slug}`
    : `Hello, I would like to ask about a work by ${site.name}.`
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`
}
