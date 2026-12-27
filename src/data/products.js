import variantManifest from './variantManifest.json'

export const CATEGORIES = [
  {
    id: 'hand-embroidery',
    name: 'Hand Embroidery',
    subtitle: 'One artisan · 6–14 hours per piece',
    description:
      'Human-worked chain stitch, Kantha running lines, and French knots embracing the subtle warmth of handcraft.',
    badge: 'Signature Craft',
    stitchSpec: 'Kantha · Chain · French Knot',
    image: '/images/model-goa-resort-shirt.jpg',
  },
  {
    id: 'machine-embroidery',
    name: 'Machine Embroidery',
    subtitle: 'Precision multi-head geometric motifs',
    description:
      'High-density 12,000+ stitch botanical and architectural patterns engineered for crisp everyday wear.',
    badge: 'Precision Loom',
    stitchSpec: 'Tatami · High-Density Satin',
    image: '/images/machine-embroidery-range.jpg',
  },
  {
    id: 'plain',
    name: 'Plain Essentials',
    subtitle: 'The unembellished 260 GSM canvas',
    description:
      'European flax linen shirts and bio-washed Supima tees tailored with clean drape and zero surface noise.',
    badge: 'Natural Canvas',
    stitchSpec: 'Flatlock · Twin-Needle Hem',
    image: '/images/model-plain-linen-shirt.jpg',
  },
]

export const THREAD_PALETTE = [
  { id: 'terracotta', name: 'Terracotta Silk', hex: '#D9532F' },
  { id: 'indigo', name: 'Atelier Navy', hex: '#2E3D59' },
  { id: 'brass', name: 'Antique Gold', hex: '#DFA837' },
  { id: 'sage', name: 'Botanical Moss', hex: '#2D6A4F' },
]

export const GARMENT_COLOURS = [
  { id: 'ivory', name: 'Raw Ivory', hex: '#F6F1E7' },
  { id: 'charcoal', name: 'Kohl Charcoal', hex: '#1B1D24' },
  { id: 'sage', name: 'Olive Sage', hex: '#4A5D4E' },
  { id: 'indigo', name: 'Deep Indigo', hex: '#1E2B58' },
  { id: 'sand', name: 'Warm Sand', hex: '#D8CBB8' },
]

export const SIZE_CHARTS = {
  shirt: {
    fitLabel: 'Tailored Boxy Shirt Fit',
    note: 'Pre-washed Belgian flax & handloom cotton for zero shrinkage. Between sizes? Size up for a breezier resort drape.',
    rows: [
      { size: 'S', chest: 40, shoulder: 17.5, length: 27.5, sleeve: 9.5 },
      { size: 'M', chest: 42, shoulder: 18.2, length: 28.5, sleeve: 10.0 },
      { size: 'L', chest: 44, shoulder: 19.0, length: 29.5, sleeve: 10.5 },
      { size: 'XL', chest: 46, shoulder: 19.8, length: 30.2, sleeve: 11.0 },
      { size: 'XXL', chest: 48, shoulder: 20.5, length: 31.0, sleeve: 11.4 },
    ],
  },
  tee: {
    fitLabel: 'Drop-Shoulder 260 GSM Boxy Fit',
    note: 'Enzyme-washed heavyweight jersey with a structured 1.2" crew rib. True to chest with an intentional relaxed shoulder.',
    rows: [
      { size: 'S', chest: 40, shoulder: 18.5, length: 27.0, sleeve: 8.5 },
      { size: 'M', chest: 42, shoulder: 19.2, length: 28.0, sleeve: 9.0 },
      { size: 'L', chest: 44, shoulder: 20.0, length: 29.0, sleeve: 9.4 },
      { size: 'XL', chest: 46, shoulder: 20.8, length: 29.8, sleeve: 9.8 },
      { size: 'XXL', chest: 48, shoulder: 21.5, length: 30.5, sleeve: 10.2 },
    ],
  },
}

const BASE_PRODUCTS = [
  {
    id: 'aravalli-botanical-shirt',
    name: 'Aravalli Botanical Hand-Embroidered Shirt',
    shortName: 'Aravalli Botanical Shirt',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    silhouette: 'shirt',
    garmentType: 'Camp-Collar Linen Shirt',
    price: 3890,
    originalPrice: 4490,
    badge: 'Flagship Craft',
    stitchCount: '4,820 hand stitches',
    artisanHours: '9.5 hours',
    threadType: 'Mercerised Mulberry & Cotton',
    images: [
      '/images/product-hero-shirt.jpg',
      '/images/details/aravalli-collar.jpg',
      '/images/details/aravalli-pocket.jpg',
      '/images/hero-courtyard-models.jpg',
    ],
    description:
      'Cut from breathable 180 GSM Belgian-blend linen cotton, each Aravalli shirt carries a hand-drawn wildflower and vine motif worked in chain stitch, bullion knots, and shaded satin along the chest pocket and collar.',
    embroideryDetails:
      'Executed on a 10-inch beechwood hoop using 6-strand mercerised cotton and raw mulberry silk highlights. Slight organic variations in stitch angle make every piece one of one.',
    fabricDetails: '55% European Flax Linen, 45% Long-Staple Combed Cotton (180 GSM), pre-washed for zero shrinkage.',
    fitDetails: 'Relaxed tailored boxy fit with mother-of-pearl buttons and a camp collar. Model is 6\'0" wearing size M.',
    washCare: 'Hand wash cold inside-out with mild pH-neutral detergent. Dry flat in shade. Steam on reverse; do not iron directly over embroidery.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['ivory', 'sage', 'charcoal'],
  },
  {
    id: 'goa-kadhai-resort-shirt',
    name: 'Goa Kadhai Coastal Cuban Shirt',
    shortName: 'Goa Kadhai Resort Shirt',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    silhouette: 'shirt',
    garmentType: 'Cuban-Collar Cotton-Linen',
    price: 3490,
    originalPrice: 3990,
    badge: 'Resort Edit',
    stitchCount: '3,940 hand stitches',
    artisanHours: '7.5 hours',
    threadType: '2-Ply Combed Anchor Cotton',
    images: [
      '/images/model-goa-resort-shirt.jpg',
      '/images/details/goa-pocket.jpg',
      '/images/details/goa-collar.jpg',
      '/images/hero-courtyard-models.jpg',
    ],
    description:
      'Inspired by sunlit coastal verandahs, the Goa Resort Shirt pairs crisp Cuban tailoring with hand-worked coral and cobalt botanical kadhai along the chest pocket.',
    embroideryDetails:
      'Freehand chain and satin stitch worked directly onto slub cotton-linen, sealed underneath with featherlight tricot.',
    fabricDetails: '60% Handloom Cotton, 40% European Flax (165 GSM).',
    fitDetails: 'Breezy resort drape with side hem vents. Model is 5\'11" wearing size M.',
    washCare: 'Gentle cold hand wash inside-out. Dry in shade.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['sand', 'sage', 'charcoal'],
  },
  {
    id: 'spiti-kantha-popover',
    name: 'Spiti Kantha Indigo Popover Shirt',
    shortName: 'Spiti Kantha Popover',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    silhouette: 'shirt',
    garmentType: 'Handloom Popover Shirt',
    price: 3690,
    originalPrice: null,
    badge: 'Kantha Craft',
    stitchCount: '3,200 running stitches',
    artisanHours: '6.5 hours',
    threadType: 'Unbleached Mulberry Cotton',
    images: [
      '/images/model-spiti-popover.jpg',
      '/images/details/spiti-placket.jpg',
      '/images/details/spiti-collar.jpg',
      '/images/craft-atelier.jpg',
    ],
    description:
      'An architectural half-placket popover dyed in deep royal indigo and traced with ivory and marigold Kantha hand-stitching down the placket and cuffs.',
    embroideryDetails:
      'Traditional Bengali-style Kantha running stitches worked by hand along structural seams for subtle tonal contrast.',
    fabricDetails: '100% Hand-Spun Handloom Cotton Slub (190 GSM).',
    fitDetails: 'Relaxed popover fit with corozo placket buttons. Model is 6\'1" wearing size L.',
    washCare: 'Cold wash separately inside-out. Mild liquid detergent.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['indigo', 'sage', 'charcoal'],
  },
  {
    id: 'kutch-crest-tee',
    name: 'Kutch Crest Hand-Stitched Heavy Tee',
    shortName: 'Kutch Crest Heavy Tee',
    category: 'hand-embroidery',
    categoryLabel: 'Hand Embroidery',
    silhouette: 'tee',
    garmentType: '260 GSM Boxy T-Shirt',
    price: 2190,
    originalPrice: 2490,
    badge: 'Artisan Limited',
    stitchCount: '2,650 hand stitches',
    artisanHours: '5.5 hours',
    threadType: '2-Ply Combed Anchor Cotton',
    images: [
      '/images/hand-embroidery-range.jpg',
      '/images/details/kutch-chest.jpg',
      '/images/details/kutch-drape.jpg',
      '/images/product-macro-stitch.jpg',
    ],
    description:
      'A heavyweight 260 GSM organic cotton tee anchored by a geometric Kutch-inspired sun and wave medallion hand-stitched over the left chest.',
    embroideryDetails:
      'Backed with featherlight Japanese fusible tricot so the reverse feels soft against bare skin with zero scratchiness.',
    fabricDetails: '100% Organic Ring-Spun Combed Cotton, 260 GSM French Terry jersey.',
    fitDetails: 'Drop-shoulder relaxed streetwear fit with a thick 1.2-inch ribbed crew neck.',
    washCare: 'Gentle cold wash inside-out in a mesh laundry bag. Dry flat.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['ivory', 'charcoal', 'sage'],
  },
  {
    id: 'loom-monogram-overshirt',
    name: 'Loom Monogram Machine-Embroidered Overshirt',
    shortName: 'Loom Monogram Overshirt',
    category: 'machine-embroidery',
    categoryLabel: 'Machine Embroidery',
    silhouette: 'shirt',
    garmentType: 'Brushed Twill Overshirt',
    price: 3290,
    originalPrice: null,
    badge: '14,200 Stitches',
    stitchCount: '14,200 machine stitches',
    artisanHours: 'Precision digitised',
    threadType: 'High-Tenacity Rayon',
    images: [
      '/images/product-overshirt-hanger.jpg',
      '/images/machine-embroidery-range.jpg',
      '/images/details/overshirt-pocket.jpg',
      '/images/details/overshirt-yoke.jpg',
    ],
    description:
      'Architectural tonal linework digitised in-house and stitched across crisp 240 GSM cotton twill. Sharp, repeatable geometry with subtle sheen.',
    embroideryDetails:
      'Multi-head Tajima embroidery using tatami fill and satin outlines for clean, snag-free edges.',
    fabricDetails: '100% Brushed Cotton Twill (240 GSM) with corozo nut buttons.',
    fitDetails: 'Structured overshirt cut, wear solo or layered over our Plain Essential Tee.',
    washCare: 'Machine wash cold gentle cycle, inside-out. Hang dry.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['charcoal', 'sage', 'sand'],
  },
  {
    id: 'deccan-loom-botanical-tee',
    name: 'Deccan Loom Botanical 260 GSM Tee',
    shortName: 'Deccan Loom Tee',
    category: 'machine-embroidery',
    categoryLabel: 'Machine Embroidery',
    silhouette: 'tee',
    garmentType: '260 GSM Structured Tee',
    price: 1890,
    originalPrice: 2190,
    badge: '11,400 Stitches',
    stitchCount: '11,400 machine stitches',
    artisanHours: 'High-density loom',
    threadType: 'Matte Viscose Embroidery Thread',
    images: [
      '/images/model-deccan-tee.jpg',
      '/images/details/deccan-chest.jpg',
      '/images/details/deccan-fit.jpg',
      '/images/product-macro-stitch.jpg',
    ],
    description:
      'Clean contemporary botanical geometry stitched at high density onto our signature 260 GSM off-white Supima crewneck, built for sharp everyday rotation.',
    embroideryDetails:
      'Precision tatami and satin stitch density prevents fraying across 50+ washes.',
    fabricDetails: '100% Combed Supima Cotton (260 GSM), enzyme-washed.',
    fitDetails: 'Boxy tailored drop-shoulder. Model is 6\'0" wearing size M.',
    washCare: 'Machine wash cold inside-out. Do not tumble dry high.',
    sizes: ['S', 'M', 'L', 'XL'],
    colours: ['ivory', 'charcoal'],
  },
  {
    id: 'udaipur-flax-plain-shirt',
    name: 'Udaipur European Flax Plain Shirt',
    shortName: 'Udaipur Flax Shirt',
    category: 'plain',
    categoryLabel: 'Plain Essentials',
    silhouette: 'shirt',
    garmentType: 'Pure Flax Linen Shirt',
    price: 2790,
    originalPrice: null,
    badge: '100% European Flax',
    stitchCount: 'French-seam tailored',
    artisanHours: 'Cut & sewn in Ahmedabad',
    threadType: 'Core-Spun Cotton',
    images: [
      '/images/product-flax-hanger.jpg',
      '/images/model-plain-linen-shirt.jpg',
      '/images/details/flax-collar.jpg',
      '/images/details/flax-sleeve.jpg',
    ],
    description:
      'Unembellished resort tailoring cut from breathable olive-sage European flax linen, finished with mother-of-pearl buttons and a subtle coral bar-tack at the gusset.',
    embroideryDetails:
      'Minimalist craft detailing: single coral signature bar-tack stitch at the side hem gusset.',
    fabricDetails: '100% Long-Staple European Flax Linen (175 GSM), garment-washed.',
    fitDetails: 'Tailored relaxed fit with clean spread collar. Model is 6\'0" wearing size M.',
    washCare: 'Gentle machine wash cold or dry clean. Steam while slightly damp.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['sage', 'ivory', 'charcoal'],
  },
  {
    id: 'supima-atelier-plain-tee',
    name: 'Atelier 260 GSM Plain Essential Tee',
    shortName: 'Atelier Plain Tee',
    category: 'plain',
    categoryLabel: 'Plain Essentials',
    silhouette: 'tee',
    garmentType: 'Heavyweight Crew Tee',
    price: 1390,
    originalPrice: null,
    badge: 'Core Canvas',
    stitchCount: 'Twin-needle reinforced',
    artisanHours: 'Cut & sewn in Ahmedabad',
    threadType: 'Core-Spun Poly-Cotton',
    images: [
      '/images/plain-range.jpg',
      '/images/details/plain-ivory.jpg',
      '/images/details/plain-charcoal.jpg',
      '/images/craft-atelier.jpg',
    ],
    description:
      'The exact blank we embroider on, offered unembellished for days that call for pure drape, structured collar retention, and zero graphics.',
    embroideryDetails:
      'No surface motif; finished with our signature coral bar-tack stitch at the side hem.',
    fabricDetails: '100% Extra-Long Staple Supima Cotton, 260 GSM bio-washed.',
    fitDetails: 'Modern boxy fit with articulated shoulder seams.',
    washCare: 'Machine wash cold with like colours. Tumble dry low.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colours: ['ivory', 'charcoal', 'sage', 'sand'],
  },
]

const PRODUCT_EXTRAS = {
  'aravalli-botanical-shirt': {
    rating: 4.9,
    reviewCount: 42,
    craftDetails: {
      origin: 'Ahmedabad Karigar Workshop',
      weight: '180 GSM Linen-Cotton',
      storySteps: [
        {
          step: '01 · Chalk Transfer',
          detail: 'Freehand desert-wildflower template traced with tailor chalk onto pre-shrunk Belgian linen.',
        },
        {
          step: '02 · Hoop Needlework',
          detail: 'One artisan spends 9.5 hours working chain stitches, satin leaves, and terracotta bullion knots.',
        },
        {
          step: '03 · Zero-Scratch Seal',
          detail: 'Pocket and collar reverses are bonded with breathable Japanese micro-tricot for bare-skin comfort.',
        },
      ],
    },
    reviews: [
      {
        id: 'ar-1',
        author: 'Rohan Malhotra',
        city: 'Mumbai',
        rating: 5,
        size: 'M',
        colour: 'Raw Ivory',
        date: '12 days ago',
        helpful: 14,
        title: 'Bullion knots look museum-grade in person',
        comment:
          'Picked Raw Ivory in M (I am 5\'11", 75 kg). The hand-worked terracotta flowers on the pocket and collar have real 3D texture, and the soft backing inside means zero scratch even in humid Bombay evenings.',
      },
      {
        id: 'ar-2',
        author: 'Devansh Kulkarni',
        city: 'Bengaluru',
        rating: 5,
        size: 'L',
        colour: 'Kohl Charcoal',
        date: '3 weeks ago',
        helpful: 9,
        title: 'Camp collar drapes cleanly without billowing',
        comment:
          'Bought the Kohl Charcoal colourway. The 180 GSM Belgian linen holds its camp collar frame well and the gold-terracotta vine pops nicely against charcoal without screaming loud.',
      },
      {
        id: 'ar-3',
        author: 'Siddharth Nair',
        city: 'New Delhi',
        rating: 5,
        size: 'M',
        colour: 'Olive Sage',
        date: '1 month ago',
        helpful: 7,
        title: 'Worth every hour spent by the karigar',
        comment:
          'You can tell right away it isn’t flat screen-print or cheap fill. Passed two cold hand washes cleanly and the linen softened even more.',
      },
    ],
  },
  'goa-kadhai-resort-shirt': {
    rating: 4.8,
    reviewCount: 31,
    craftDetails: {
      origin: 'Siolim & Ahmedabad Bench',
      weight: '165 GSM Handloom Slub',
      storySteps: [
        {
          step: '01 · Coastal Slub Cut',
          detail: 'Lighter 165 GSM open-weave cotton-linen tailored with side vents for maximum airflow.',
        },
        {
          step: '02 · Pocket Kadhai',
          detail: '3,940 freehand chain and satin coral motifs stitched neatly along the chest pocket.',
        },
        {
          step: '03 · Featherlight Backing',
          detail: 'Sealed underneath with sheer tricot knit so the pocket hangs crisp without stiffness.',
        },
      ],
    },
    reviews: [
      {
        id: 'gk-1',
        author: 'Kabir Verma',
        city: 'Pune',
        rating: 5,
        size: 'M',
        colour: 'Warm Sand',
        date: '9 days ago',
        helpful: 11,
        title: 'Breeziest Cuban collar shirt I own',
        comment:
          'Took the Warm Sand Goa Kadhai shirt to Pondicherry. 165 GSM handloom breathes noticeably better than regular poplin and the side vents fall very cleanly.',
      },
      {
        id: 'gk-2',
        author: 'Arjun Menon',
        city: 'Kochi',
        rating: 5,
        size: 'L',
        colour: 'Olive Sage',
        date: '2 weeks ago',
        helpful: 8,
        title: 'Subtle pocket colour hits the sweet spot',
        comment:
          'Wanted embroidered menswear that wasn’t flashy. Olive Sage with coral-white pocket kadhai looks super refined with off-white trousers.',
      },
      {
        id: 'gk-3',
        author: 'Nikhil Bansal',
        city: 'Udaipur',
        rating: 4,
        size: 'M',
        colour: 'Kohl Charcoal',
        date: '1 month ago',
        helpful: 5,
        title: 'True relaxed cut, light fabric',
        comment:
          'Great resort drape. Fits comfortably in my regular M size with room across the chest.',
      },
    ],
  },
  'spiti-kantha-popover': {
    rating: 4.9,
    reviewCount: 28,
    craftDetails: {
      origin: 'Ahmedabad Indigo Vat & Bench',
      weight: '190 GSM Handloom Cotton',
      storySteps: [
        {
          step: '01 · Vat-Dyed Slub',
          detail: '100% hand-spun cotton woven with natural slub texture and deep royal indigo dye.',
        },
        {
          step: '02 · Kantha Placket Lines',
          detail: '3,200 hand-worked ivory and marigold running stitches reinforce the half-placket.',
        },
        {
          step: '03 · Corozo Closure',
          detail: 'Custom-turned natural corozo buttons stitched cleanly with reinforced shank wrap.',
        },
      ],
    },
    reviews: [
      {
        id: 'sp-1',
        author: 'Vikramaditya Rao',
        city: 'Hyderabad',
        rating: 5,
        size: 'L',
        colour: 'Deep Indigo',
        date: '6 days ago',
        helpful: 12,
        title: 'Kantha placket looks elevated for dinners',
        comment:
          'The ivory running stitches along the deep indigo placket catch evening light subtly. Fabric has that organic handloom character you never get from mill cloth.',
      },
      {
        id: 'sp-2',
        author: 'Pranav Joshi',
        city: 'Ahmedabad',
        rating: 5,
        size: 'M',
        colour: 'Olive Sage',
        date: '3 weeks ago',
        helpful: 6,
        title: 'Easy pullover fit across shoulders',
        comment:
          'Since it is a half-placket popover, I was worried about getting it on/off, but M has generous shoulder ease and zero pulling.',
      },
      {
        id: 'sp-3',
        author: 'Taranpreet Singh',
        city: 'Chandigarh',
        rating: 5,
        size: 'XL',
        colour: 'Kohl Charcoal',
        date: '1 month ago',
        helpful: 5,
        title: 'Zero colour bleed on cold wash',
        comment:
          'Washed inside-out in cold water as instructed; indigo stayed rich and the unbleached Kantha stitches look sharp.',
      },
    ],
  },
  'kutch-crest-tee': {
    rating: 4.9,
    reviewCount: 37,
    craftDetails: {
      origin: 'Bhuj Crest Craft Unit',
      weight: '260 GSM Organic French Terry',
      storySteps: [
        {
          step: '01 · 260 GSM Jersey',
          detail: 'Heavyweight organic combed cotton knitted tight so the medallion never weighs down the chest.',
        },
        {
          step: '02 · Medallion Handwork',
          detail: '2,650 sun-and-wave Kutch crest stitches anchored cleanly over the left chest.',
        },
        {
          step: '03 · Skin-Soft Fusion',
          detail: 'Micro-tricot lining sealed behind the chest crest protects bare skin all day.',
        },
      ],
    },
    reviews: [
      {
        id: 'kc-1',
        author: 'Yashvardhan Mehta',
        city: 'Surat',
        rating: 5,
        size: 'M',
        colour: 'Raw Ivory',
        date: '5 days ago',
        helpful: 10,
        title: 'Thick 260 GSM tee with real handwork',
        comment:
          'Most heavy tees just put a puff print on the chest. Having genuine 2-ply cotton hand embroidery on 260 GSM fabric feels completely different; thick collar sits flat.',
      },
      {
        id: 'kc-2',
        author: 'Aditya Khanna',
        city: 'Gurugram',
        rating: 5,
        size: 'L',
        colour: 'Kohl Charcoal',
        date: '2 weeks ago',
        helpful: 7,
        title: 'Boxy drop-shoulder nails the drape',
        comment:
          'I’m 6\'0" and L gives a structured boxy fit without drowning in fabric. Interior backing over the medallion doesn’t chafe at all.',
      },
      {
        id: 'kc-3',
        author: 'Samarth Iyer',
        city: 'Chennai',
        rating: 5,
        size: 'M',
        colour: 'Olive Sage',
        date: '1 month ago',
        helpful: 6,
        title: 'Olive Sage tone is super versatile',
        comment:
          'Clean earthy shade and the little Kutch medallion sparks conversations every time I wear it to studio meetings.',
      },
    ],
  },
  'loom-monogram-overshirt': {
    rating: 4.9,
    reviewCount: 24,
    craftDetails: {
      origin: 'Ahmedabad Tajima Precision Unit',
      weight: '240 GSM Brushed Cotton Twill',
      storySteps: [
        {
          step: '01 · Custom Digitising',
          detail: 'Geometric lattice drafted in-house with balanced tatami fill and snag-free satin borders.',
        },
        {
          step: '02 · 14,200 High-Density Stitches',
          detail: 'High-tenacity rayon thread woven precisely across pocket and back-yoke panels.',
        },
        {
          step: '03 · Brushed Twill Shell',
          detail: 'Structured 240 GSM cotton twill brushed softly for jacket-like structure without bulk.',
        },
      ],
    },
    reviews: [
      {
        id: 'lm-1',
        author: 'Karanveer Gill',
        city: 'New Delhi',
        rating: 5,
        size: 'L',
        colour: 'Kohl Charcoal',
        date: '1 week ago',
        helpful: 13,
        title: 'Architectural tonal embroidery is super sleek',
        comment:
          'The tonal stitching on Kohl Charcoal 240 GSM twill is razor crisp. Heavy enough to work as a light jacket over white tees all winter/spring.',
      },
      {
        id: 'lm-2',
        author: 'Rishabh Shah',
        city: 'Mumbai',
        rating: 5,
        size: 'M',
        colour: 'Olive Sage',
        date: '3 weeks ago',
        helpful: 8,
        title: 'Structured shoulders + clean corozo buttons',
        comment:
          'Ordered Olive Sage in M; fits cleanly layered over a 260 GSM tee without bunching under the arms.',
      },
      {
        id: 'lm-3',
        author: 'Varun Deshmukh',
        city: 'Pune',
        rating: 5,
        size: 'L',
        colour: 'Warm Sand',
        date: '1 month ago',
        helpful: 5,
        title: 'Zero loose threads after multiple washes',
        comment:
          'The 14,200 machine stitches feel bombproof. Corozo buttons and pocket alignment are spot on.',
      },
    ],
  },
  'deccan-loom-botanical-tee': {
    rating: 4.8,
    reviewCount: 22,
    craftDetails: {
      origin: 'Ahmedabad High-Density Loom',
      weight: '260 GSM Combed Supima',
      storySteps: [
        {
          step: '01 · Combed Supima Knitting',
          detail: 'Enzyme-washed 260 GSM Supima jersey pre-treated for low pilling and crisp silhouette.',
        },
        {
          step: '02 · Matte Viscose Fill',
          detail: '11,400 tight-pitch botanical geometry stitches engineered to resist fraying across 50+ washes.',
        },
        {
          step: '03 · Twin-Needle Hemming',
          detail: 'Reinforced shoulder seams and twin-needle sleeve hems keep drape boxy.',
        },
      ],
    },
    reviews: [
      {
        id: 'dl-1',
        author: 'Anirudh Sengupta',
        city: 'Kolkata',
        rating: 5,
        size: 'M',
        colour: 'Raw Ivory',
        date: '10 days ago',
        helpful: 9,
        title: 'Sharp matte stitching on creamy Supima',
        comment:
          'Matte viscose thread doesn’t have that plastic shiny look cheaper machine embroidery has. Supima cotton feels velvety right out of the box.',
      },
      {
        id: 'dl-2',
        author: 'Harshvardhan Patel',
        city: 'Vadodara',
        rating: 5,
        size: 'L',
        colour: 'Kohl Charcoal',
        date: '3 weeks ago',
        helpful: 6,
        title: 'Perfect boxy length, not overly long',
        comment:
          'Love that the length hits right below the belt without looking sloppy. Charcoal holds deep pigment cleanly.',
      },
      {
        id: 'dl-3',
        author: 'Manav Chawla',
        city: 'Bengaluru',
        rating: 4,
        size: 'M',
        colour: 'Raw Ivory',
        date: '1 month ago',
        helpful: 4,
        title: 'Solid everyday Supima rotation tee',
        comment:
          'Collar doesn’t bacon-neck at all after machine washing cold inside out.',
      },
    ],
  },
  'udaipur-flax-plain-shirt': {
    rating: 4.9,
    reviewCount: 45,
    craftDetails: {
      origin: 'Mewar Weaving & Ahmedabad Bench',
      weight: '175 GSM 100% European Flax',
      storySteps: [
        {
          step: '01 · Long-Staple European Flax',
          detail: 'Woven for cool breathability and washed in soft enzymes for immediate lived-in comfort.',
        },
        {
          step: '02 · French-Seam Construction',
          detail: 'Every internal side seam is enclosed twice so raw linen threads never touch your skin.',
        },
        {
          step: '03 · Coral Gusset Sign-Off',
          detail: 'Finished at the hem gusset with Threadcraft’s tiny hand-worked coral signature bar-tack.',
        },
      ],
    },
    reviews: [
      {
        id: 'uf-1',
        author: 'Aarav Khanna',
        city: 'New Delhi',
        rating: 5,
        size: 'M',
        colour: 'Olive Sage',
        date: '4 days ago',
        helpful: 15,
        title: 'Tailoring rivals European linen shirts at triple the price',
        comment:
          'Notice the French seams inside: zero scratchy overlock edges. The tiny terracotta stitch on the side gusset is such a classy signature touch.',
      },
      {
        id: 'uf-2',
        author: 'Siddhant Kapoor',
        city: 'Mumbai',
        rating: 5,
        size: 'L',
        colour: 'Raw Ivory',
        date: '2 weeks ago',
        helpful: 10,
        title: 'Pure flax slub with substance (175 GSM)',
        comment:
          'Not thin see-through linen! Raw Ivory has substantial opacity and keeps cool all afternoon.',
      },
      {
        id: 'uf-3',
        author: 'Nitin Hegde',
        city: 'Bengaluru',
        rating: 5,
        size: 'M',
        colour: 'Kohl Charcoal',
        date: '1 month ago',
        helpful: 8,
        title: 'Spread collar holds cleanly under blazers',
        comment:
          'Worn Charcoal both solo and beneath a summer linen jacket. Mother-of-pearl buttons catch light subtly.',
      },
    ],
  },
  'supima-atelier-plain-tee': {
    rating: 4.9,
    reviewCount: 54,
    craftDetails: {
      origin: 'Ahmedabad Cutting Room',
      weight: '260 GSM Extra-Long Staple Supima',
      storySteps: [
        {
          step: '01 · 260 GSM Supima Blank',
          detail: 'The identical heavy jersey canvas we use for our hand-embroidered tees, offered pure.',
        },
        {
          step: '02 · Articulated Shoulder Fit',
          detail: 'Forward-pitched shoulder seams create crisp drape without collar choking.',
        },
        {
          step: '03 · Coral Hem Signature',
          detail: 'Twin-needle hems finished with one hand-tacked coral thread mark at the lower gusset.',
        },
      ],
    },
    reviews: [
      {
        id: 'sa-1',
        author: 'Kunal Oberoi',
        city: 'Mumbai',
        rating: 5,
        size: 'M',
        colour: 'Raw Ivory',
        date: '3 days ago',
        helpful: 16,
        title: 'The exact blank beneath my Aravalli shirt, bought 3',
        comment:
          'Loved the fabric on the Kutch tee so grabbed the plain version in Ivory, Charcoal, and Sand. Collar never goes wavy after laundry.',
      },
      {
        id: 'sa-2',
        author: 'Zubin Irani',
        city: 'Pune',
        rating: 5,
        size: 'L',
        colour: 'Olive Sage',
        date: '2 weeks ago',
        helpful: 9,
        title: 'That little coral hem bar-tack is genius',
        comment:
          'Zero loud branding, just 260 GSM Supima softness and a crisp coral stitch at the side hem.',
      },
      {
        id: 'sa-3',
        author: 'Gautam Nair',
        city: 'Hyderabad',
        rating: 5,
        size: 'M',
        colour: 'Warm Sand',
        date: '1 month ago',
        helpful: 7,
        title: 'Ideal weight for Indian weather AC + outdoors',
        comment:
          'Heavy enough to drape neatly without clinging, yet breathable cotton.',
      },
    ],
  },
}

export const PRODUCTS = BASE_PRODUCTS.map((product) => {
  const colourGalleries = variantManifest[product.id] || {}
  const defaultGallery = colourGalleries[product.colours[0]] || product.images
  const extras = PRODUCT_EXTRAS[product.id] || {}
  return {
    ...product,
    images: defaultGallery,
    colourGalleries,
    ...extras,
  }
})
