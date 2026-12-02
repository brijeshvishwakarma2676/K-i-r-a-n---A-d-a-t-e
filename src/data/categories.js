/*
  CATEGORIES OF THE WORKS PAGE
  The Works page sorts every listed work into one of three, by what it is made of:
    steel   Steel sculpture: fabricated stainless steel, and welded steel (rod, wire, mesh, scrap)
    stone   Stone sculpture: carved stone and marble
    others  Others: everything else - murals and wall features (unless their material is given as
            steel or stone), bronze and cast works, and works whose material is not yet known
  /works?category=steel|stone|others opens the page on one of them.

  The sorting (2026-12-02) reads each work's material, its technique (`process`), its description
  and its photographs. Works whose material could not be told with confidence are in Others and are
  listed in CONTENT-TO-CONFIRM.md; move one by changing its line in CATEGORY_OF below.
  A work added later without a line here is sorted by its fields (`categoryFromFields`).
*/

export const CATEGORIES = [
  { slug: 'steel', name: 'Steel sculpture' },
  { slug: 'stone', name: 'Stone sculpture' },
  { slug: 'others', name: 'Others' },
]

// Work slug -> category, from the review of every listed work.
const CATEGORY_OF = {
  // Steel: material given as stainless steel or steel
  gossip: 'steel',
  freedom: 'steel',
  'running-figure': 'steel',
  'beyond-boundaries': 'steel',
  'extraction-of-negative-energy': 'steel',
  'eternal-orbit': 'steel',
  'kinetic-equilibrium': 'steel',
  'ribbon-in-a-reception-lobby': 'steel',
  // Steel: fabricated steel installations (technique and photographs)
  'figure-in-flight': 'steel',
  'polished-oval-with-an-opening': 'steel',
  'rising-ribbon-with-a-drop': 'steel',
  'twisted-helix-at-a-building-entrance': 'steel',
  'column-of-mirrored-cubes': 'steel',
  'twisted-form-on-a-terrace': 'steel',
  'interlocking-rings': 'steel',
  'tall-twisting-form': 'steel',
  'steel-arch': 'steel',
  'rings-of-steel-rod-in-a-garden': 'steel',
  'pierced-steel-lanterns': 'steel',
  'sliced-figures-on-a-rock': 'steel', // slices of steel; the rock is the base
  // Steel: welded from steel rod, wire, mesh and scrap (technique, description and photographs)
  'fruits-from-scrap-metal': 'steel',
  'sculpture-of-hawker': 'steel',
  'lion-of-machine-parts': 'steel',
  'rhinoceros-in-metal-mesh': 'steel',
  'figure-with-kites': 'steel',
  'leaping-figure': 'steel',
  'abstract-ring-form': 'steel',

  // Stone: material given as stone or marble
  hugging: 'stone',
  spectator: 'stone',
  'statue-of-freedom-of-press': 'stone',
  'expectant-couple': 'stone',
  'standing-couple': 'stone',
  'two-torsos': 'stone',
  'stone-column': 'stone',
  'stylised-ganesha': 'stone', // pale stone on a marble plinth (description and photograph)
  'nine-sacred-rivers': 'stone', // confirmed by the studio (2026-12-02)
  // Placed in stone by the studio (2026-12-02)
  couple: 'stone', // its material is written as Bronze (from the profile): to check
  'portrait-statue': 'stone',
  'leaning-figure-with-a-silver-mane': 'stone',

  // Others: bronze and cast works
  'seated-buddha': 'others',
  'buddha-head': 'others',
  'gandhi-statue': 'others',
  // Others: material not known yet (to confirm: CONTENT-TO-CONFIRM.md)
  'saraswati-with-veena': 'others',
  'twisted-ribbon-form': 'others',
  'columns-of-climbing-figures': 'others',
  'wall-of-climbing-figures': 'others',
  'reclining-ganesha': 'others',
  'embracing-couple': 'others',
  'runner-around-a-column': 'others',
  'tall-standing-figure': 'others',
  // Murals and wall features: by their material where it is given (Soaring Higher, stainless
  // steel, is in Steel), otherwise Others (categoryFromFields)
}

const STONE = /\b(stone|marble|granite|sandstone)\b/i
const STEEL = /\bsteel\b/i

// For a work with no line in CATEGORY_OF: its material where given (for murals too); otherwise
// murals are Others and sculpture goes by its technique.
export function categoryFromFields(p) {
  if (STONE.test(p.medium || '')) return 'stone'
  if (STEEL.test(p.medium || '')) return 'steel'
  if (p.discipline !== 'sculpture') return 'others'
  if (p.process === 'stone') return 'stone'
  if (p.process === 'steel') return 'steel'
  return 'others'
}

export const categoryOf = (p) => CATEGORY_OF[p.slug] || categoryFromFields(p)
