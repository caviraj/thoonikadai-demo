import {photo} from './products';

export type Material = {
  name: string;
  family: string;
  weave: string;
  spec: string;
  care: string;
  note: string;
  swatch: string;
};

/** The ten fabrics the counter actually stocks, with what a buyer would ask. */
export const materials: Material[] = [
  {
    name: 'Pure Mulberry Silk',
    family: 'Animal fibre',
    weave: 'Korvai handloom',
    spec: '3-ply · 6.3 m · 420 GSM',
    care: 'Dry clean, muslin storage',
    note: 'Reeled in Karnataka, woven in Kanchipuram. Holds a pleat for decades and takes real zari without puckering.',
    swatch: photo('photo-1619043518800-7f14be467dca', 600),
  },
  {
    name: 'Silk–Cotton',
    family: 'Blended',
    weave: 'Jacquard handloom',
    spec: '2-ply · 260 GSM',
    care: 'Dry clean or cold hand wash',
    note: 'Silk warp, cotton weft. Gives you the sheen of silk at two-thirds the weight — our most-bought function saree.',
    swatch: photo('photo-1606259457945-67dc66271ee6', 600),
  },
  {
    name: 'Handloom Cotton 80s',
    family: 'Plant fibre',
    weave: 'Plain handloom',
    spec: '80s count · 120 GSM',
    care: 'Hand wash cold, shade dry',
    note: 'Fine count, breathable, and cool against the skin. The count is the number of yarn hanks per pound — higher is finer.',
    swatch: photo('photo-1615799998603-7c6270a45196', 600),
  },
  {
    name: 'Kora Cotton',
    family: 'Plant fibre, unbleached',
    weave: 'Raw handloom',
    spec: '2-ply · 180 GSM',
    care: 'Wash separately first time',
    note: 'Straight off the loom with the natural starch left in. Stiff on day one, softest by month three.',
    swatch: photo('photo-1591195854242-8804547cdcab', 600),
  },
  {
    name: 'Combed Cotton',
    family: 'Plant fibre',
    weave: 'Plain weave, mill finish',
    spec: '60s count · 140 GSM',
    care: 'Machine wash, mild detergent',
    note: 'Short fibres combed out, so it pills less than carded cotton. This is what keeps our ₹620 saree looking new.',
    swatch: photo('photo-1619459074324-33d5f591c53e', 600),
  },
  {
    name: 'Chanderi',
    family: 'Silk-warp cotton',
    weave: 'Handloom with zari buti',
    spec: '80s count · 90 GSM',
    care: 'Gentle hand wash only',
    note: 'Woven in Madhya Pradesh. Almost transparent, still strong — the lightness is the point, not a defect.',
    swatch: photo('photo-1695131022320-c42cd294863f', 600),
  },
  {
    name: 'Sungudi',
    family: 'Cotton, tie-dyed',
    weave: 'Hand tie-and-dye',
    spec: '80s count · 110 GSM',
    care: 'Separate wash, first three times',
    note: 'Madurai\u2019s GI-tagged craft. The dots are tied by hand before dyeing, so no two sarees match exactly.',
    swatch: photo('photo-1617055407123-3d7130c1f940', 600),
  },
  {
    name: 'Bamboo Viscose',
    family: 'Regenerated cellulose',
    weave: 'Knit / plain',
    spec: '160 GSM',
    care: 'Cold wash, no wringing',
    note: 'Our modern line\u2019s answer to Chennai summer. Falls like rayon, breathes better, and takes dye deeply.',
    swatch: photo('photo-1592467674756-a834c5010612', 600),
  },
  {
    name: 'Linen, 60 Lea',
    family: 'Flax',
    weave: 'Plain, garment washed',
    spec: '60 Lea · 180 GSM',
    care: 'Cold wash, iron damp',
    note: 'Lea is the fineness of the flax yarn. 60 Lea is fine enough for a dress shirt and still holds a crease badly — by design.',
    swatch: photo('photo-1518893063132-36e46dbe2428', 600),
  },
  {
    name: 'Tissue & Zari',
    family: 'Silk with metallic wrap',
    weave: 'Zari tissue',
    spec: '2-ply · metallic wrap',
    care: 'Dry clean, never fold on zari',
    note: 'Real zari is silver wound with silk, then gilded. Half-fine zari uses a copper core — we label which one is which.',
    swatch: photo('photo-1600832331197-ad575931911b', 600),
  },
];

/** The pinned loom story: four stages, four images, one shuttle. */
export const loomStages = [
  {
    kicker: 'Stage 01',
    title: 'Yarn',
    body: 'The count is chosen before anything is wound. 80s for a saree that breathes, 2-ply for a dhoti that must hold its pleat through a full ceremony.',
    detail: 'Hank → bobbin → warp beam',
    image: photo('photo-1517146783983-418c681b56c5', 1400),
  },
  {
    kicker: 'Stage 02',
    title: 'Dye',
    body: 'Madder, indigo, turmeric. A dye lot is fixed before the first metre, so the saree and its blouse bit come out the same shade — not merely similar.',
    detail: 'Dye lot locked · colourfast tested',
    image: photo('photo-1617055407123-3d7130c1f940', 1400),
  },
  {
    kicker: 'Stage 03',
    title: 'Weave',
    body: 'Six to eighteen days on the pit loom for a Kanchipuram. The border is joined while weaving, which is why a Korvai saree never separates at the edge.',
    detail: 'Pit loom · 6–18 days per saree',
    image: photo('photo-1578314874366-1975eac6e32a', 1400),
  },
  {
    kicker: 'Stage 04',
    title: 'Drape',
    body: 'Measured by the thooni, checked for skips, folded with the pallu out. What you carry home is the same piece the weaver finished.',
    detail: 'Measured · checked · folded',
    image: photo('photo-1705248382842-e5c7fddde756', 1400),
  },
] as const;
