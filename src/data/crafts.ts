import type {
  Craft,
  CraftFilterOptions,
  LearningTimeRange,
  MaterialGroup,
} from '../types/craft';

export const crafts: Craft[] = [
  {
    id: 'craft-block-print',
    slug: 'jaipur-block-printing',
    name: 'Jaipur Block Printing',
    shortDescription:
      'Hand-carved teak stamps and earthy plant dyes printed in rhythmic rows.',
    origin: 'Jaipur & Sanganer, India',
    region: 'South Asia',
    category: 'Textiles',
    difficulty: 'Beginner',
    era: 'Over 500 years of living heritage',
    accentColor: '#C15435',
    estimatedLearningTime: '25 min intro',
    estimatedLearningMinutes: 25,
    materialGroups: ['Cotton & Linen', 'Natural Dyes', 'Wood'],
    dateAdded: '2026-11-10',
    timeToRead: '5 min read',
    patternKey: 'block-print',
    illustration: {
      patternKey: 'block-print',
      alt: 'Repeating lotus block print motif in terracotta, cream, and indigo',
      palette: ['#B45339', '#FAF2E6', '#2B3E5E'],
      caption: 'Hand-carved floral repeat printed in natural madder red and indigo.',
    },
    summary:
      'Block printing transforms plain cotton into patterned cloth by pressing hand-carved wooden stamps dipped in natural dyes. Each subtle shift in pressure leaves a warm human fingerprint you never see in machine-printed fabric.',
    culturalContext:
      'In the towns surrounding Jaipur, such as Sanganer and Bagru, family workshops have passed carved teak blocks across generations. Traditional motifs often reflect local gardens—lotus buds, cypress leaves, mango paisleys, and geometric vines—colored with indigo, madder root, turmeric, and iron-rich clay.',
    materials: [
      'Pre-washed cotton or linen cloth',
      'Natural pigments (indigo, madder, turmeric)',
      'Plant-based mordants & guar gum binder',
      'Seasoned teak or sheesham wood',
    ],
    techniques: [
      'Relief wood carving (negative space)',
      'Multi-block color registration',
      'Natural mordant dyeing & sun-curing',
      'Hand-pressure rhythmic stamping',
    ],
    tools: [
      'Hand-carved outline & fill blocks',
      'Padded printing table',
      'Wooden dye tray with mesh screen',
      'Carving chisels & small mallet',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Sketch & Carve the Block',
        description:
          'An artisan transfers a repeating motif onto oiled wood and carves away negative space so the pattern stands in relief.',
        tip: 'A single multi-color design may need three to five separate blocks—one for each color.',
      },
      {
        step: 2,
        title: 'Prep the Cloth & Dye Tray',
        description:
          'Fabric is washed and stretched taut across a cushioned table so every stamp leaves crisp edges.',
        tip: 'Thick natural gum keeps the dye from feathering outward across the weave.',
      },
      {
        step: 3,
        title: 'Stamp & Align by Eye',
        description:
          'Dipping the block lightly into the tray, the printer presses down with a firm fist tap, lining up registration notches.',
        tip: 'Tiny overlaps or soft variations prove the piece was stamped by hand.',
      },
      {
        step: 4,
        title: 'Sun-Dry & Fix Colors',
        description:
          'Finished yardage dries outdoors in bright sun before gentle washing helps natural pigments set permanently.',
        tip: 'Sunlight actually deepens several traditional vegetable dyes.',
      },
    ],
    examples: [
      {
        id: 'bp-1',
        title: 'Botanical Lotus Grid',
        motif: 'Floral Repeat',
        caption: 'Balanced terracotta blooms framed by fine ivory stem outlines.',
        palette: ['#B45339', '#FAF2E6', '#2B3E5E'],
        variant: 1,
      },
      {
        id: 'bp-2',
        title: 'Indigo Border Stripe',
        motif: 'Geometric Frame',
        caption: 'Crisp indigo petals arranged as a rhythmic sari or scarf border.',
        palette: ['#2B3E5E', '#EDE4D7', '#B68334'],
        variant: 2,
      },
      {
        id: 'bp-3',
        title: 'Ochre Garden Diamond',
        motif: 'Trellis Motif',
        caption: 'Interlocking vine diamonds printed using two complementary fill blocks.',
        palette: ['#B68334', '#46664A', '#FAF4EC'],
        variant: 3,
      },
    ],
    glossaryIds: ['mordant', 'registration', 'relief-print'],
    lessonId: 'lesson-block-printing',
    learningLinks: [
      {
        id: 'll-bp-lesson',
        title: 'First Steps in Block Printing',
        type: 'lesson',
        href: '/learn?lesson=lesson-block-printing',
        isInternal: true,
        duration: '6 min',
        description: 'Interactive starter lesson covering relief carving, registration, and recap quiz.',
      },
      {
        id: 'll-bp-glossary',
        title: 'Printmaking & Dye Glossary',
        type: 'glossary',
        href: '/learn',
        isInternal: true,
        description: 'Look up terms like mordant, registration, and relief print.',
      },
      {
        id: 'll-bp-ref',
        title: 'V&A Guide to Indian Block-Printed Textiles',
        type: 'article',
        href: 'https://www.vam.ac.uk/articles/indian-block-printing',
        isInternal: false,
        description: 'Historical context and close-up examples of Sanganer and Bagru cloth.',
      },
    ],
  },
  {
    id: 'craft-kintsugi',
    slug: 'kintsugi',
    name: 'Kintsugi',
    shortDescription:
      'Mending broken pottery with warm tree lacquer and luminous gold seams.',
    origin: 'Kyoto, Japan',
    region: 'East Asia',
    category: 'Ceramics',
    difficulty: 'Intermediate',
    era: 'Late 15th century to present',
    accentColor: '#B97E26',
    estimatedLearningTime: '35 min intro',
    estimatedLearningMinutes: 35,
    materialGroups: ['Clay & Glaze', 'Lacquer & Metal'],
    dateAdded: '2026-11-18',
    timeToRead: '4 min read',
    patternKey: 'kintsugi',
    illustration: {
      patternKey: 'kintsugi',
      alt: 'Dark ceramic surface joined by branching golden lacquer seams',
      palette: ['#2F353B', '#D4A548', '#F2E7D3'],
      caption: 'Branching gold seams celebrate fracture lines as part of the vessel’s story.',
    },
    summary:
      'Kintsugi—literally “golden joinery”—repairs cracked or chipped ceramics using natural tree lacquer dusted with metallic powder. Rather than erasing damage, it invites learners to view repair as an art form.',
    culturalContext:
      'Rooted in Japanese aesthetics that treasure well-used objects, Kintsugi grew alongside tea ceremony culture. Every repaired bowl becomes one of a kind, with gilded veins tracing its unique path through time.',
    materials: [
      'Natural urushi tree lacquer',
      'Wheat flour & rice glue paste',
      'Fine gold, silver, or brass powder',
      'Broken stoneware or porcelain vessel',
    ],
    techniques: [
      'Urushi joinery & shard alignment',
      'Humidity-controlled curing (muro)',
      'Wet-sanding seam leveling',
      'Maki-e metallic powder dusting',
    ],
    tools: [
      'Bamboo spatula',
      'Fine hair maki-e brush',
      'Humidity curing box (muro)',
      'Waterproof sanding stones',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Clean & Dry-Fit Shards',
        description:
          'Every fragment is washed and gently tested together so the maker plans the order of assembly.',
        tip: 'Think of it like solving a gentle three-dimensional puzzle.',
      },
      {
        step: 2,
        title: 'Join Edges with Lacquer Paste',
        description:
          'Natural lacquer mixed with flour binds the pieces firmly; the vessel rests in a humid cabinet to cure slowly.',
        tip: 'Rushing curing time weakens the seam—patience builds durability.',
      },
      {
        step: 3,
        title: 'Fill & Smooth the Seam',
        description:
          'Tiny chips are leveled with lacquer putty and wet-sanded until your fingertips feel a seamless curve.',
        tip: 'Close your eyes and trace the rim; touch detects uneven bumps better than sight.',
      },
      {
        step: 4,
        title: 'Dust with Metallic Powder',
        description:
          'A razor-thin final stroke of lacquer is lightly dusted with gold powder to reveal glowing fault lines.',
        tip: 'Less powder goes a long way when applied with a soft sweeping motion.',
      },
    ],
    examples: [
      {
        id: 'kg-1',
        title: 'Tea Bowl Fault Line',
        motif: 'Branching Seam',
        caption: 'Warm gold river traces three rejoined shards across deep slate glaze.',
        palette: ['#2F353B', '#D4A548', '#F2E7D3'],
        variant: 1,
      },
      {
        id: 'kg-2',
        title: 'Rim Chip Restoration',
        motif: 'Golden Crescent',
        caption: 'A small missing bite along a cream bowl rim rebuilt with gilded clay.',
        palette: ['#E9DEC9', '#C89236', '#5A4A3C'],
        variant: 2,
      },
      {
        id: 'kg-3',
        title: 'Starburst Crack Map',
        motif: 'Radial Mend',
        caption: 'Fine radiating hairline seams turn a stoneware plate into a focal piece.',
        palette: ['#5A483E', '#E0B55E', '#EFE5D5'],
        variant: 3,
      },
    ],
    glossaryIds: ['urushi', 'maki-e'],
    lessonId: 'lesson-kintsugi',
    learningLinks: [
      {
        id: 'll-kg-lesson',
        title: 'Reading a Kintsugi Repair',
        type: 'lesson',
        href: '/learn?lesson=lesson-kintsugi',
        isInternal: true,
        duration: '5 min',
        description: 'Understand moisture curing, maki-e dusting, and the philosophy of repair.',
      },
      {
        id: 'll-kg-ref',
        title: 'Smithsonian Overview of Japanese Kintsugi',
        type: 'article',
        href: 'https://asia.si.edu/explore-art-culture/conservation/kintsugi/',
        isInternal: false,
        description: 'Museum conservation perspective on historic gold-mended tea vessels.',
      },
    ],
  },
  {
    id: 'craft-weaving',
    slug: 'backstrap-weaving',
    name: 'Backstrap Weaving',
    shortDescription:
      'Portable tension weaving anchored to the body to craft bold woven stories.',
    origin: 'Oaxaca & Chiapas, Mexico',
    region: 'Central America',
    category: 'Textiles',
    difficulty: 'Beginner',
    era: 'Pre-Hispanic roots, thriving today',
    accentColor: '#2C4468',
    estimatedLearningTime: '30 min intro',
    estimatedLearningMinutes: 30,
    materialGroups: ['Thread & Yarn', 'Natural Dyes', 'Cotton & Linen'],
    dateAdded: '2026-11-24',
    timeToRead: '5 min read',
    patternKey: 'weaving',
    illustration: {
      patternKey: 'weaving',
      alt: 'Woven stepped diamond motif in terracotta, indigo, and cream',
      palette: ['#B45339', '#2B3E5E', '#F4EBDC'],
      caption: 'Highland stepped diamond geometry woven on a body-tensioned backstrap loom.',
    },
    summary:
      'Backstrap weaving creates durable scarves, belts, and garments using nothing more than smooth wooden sticks, natural cotton or wool threads, and a strap wrapped comfortably behind the weaver’s waist.',
    culturalContext:
      'Across highland communities in Mexico and Central America, weavers encode landscapes, animals, and ancestral stories directly into stepped diamond motifs. Because the loom rolls up easily, weaving fits naturally into daily outdoor life.',
    materials: [
      'Spun cotton or wool yarn',
      'Natural cochineal red & indigo dyes',
      'Simple cotton strap or woven belt',
    ],
    techniques: [
      'Continuous figure-eight warping',
      'Body-tension posture control',
      'Supplementary-weft brocade picking',
      'Even batten beating',
    ],
    tools: [
      'Shed stick & heddle rod',
      'Smooth wooden batten (weaving sword)',
      'Shuttle wound with weft yarn',
      'Lease sticks to keep threads orderly',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Wind the Continuous Warp',
        description:
          'Yarn loops neatly in a figure-eight around wooden pegs to set the exact length and stripe rhythm.',
        tip: 'The figure-eight cross prevents tangled threads later.',
      },
      {
        step: 2,
        title: 'Anchor & Balance Tension',
        description:
          'One bar ties to a sturdy post; the other loops behind the weaver’s back so subtle posture shifts tighten the warp.',
        tip: 'Relaxed shoulders and steady posture keep the cloth width even.',
      },
      {
        step: 3,
        title: 'Pass the Weft & Beat Firmly',
        description:
          'The shuttle glides through the open shed, and the flat wooden batten taps each row into a tight weave.',
        tip: 'Listen for the rhythmic thump—consistent beats produce crisp patterns.',
      },
      {
        step: 4,
        title: 'Pick Up Decorative Motifs',
        description:
          'Extra colored threads weave over selected warp groups to build diamonds, zigzags, and stepped borders.',
        tip: 'Sketch motifs on graph paper first to count every thread cleanly.',
      },
    ],
    examples: [
      {
        id: 'wv-1',
        title: 'Stepped Mountain Diamonds',
        motif: 'Highland Geometry',
        caption: 'Repeating terracotta and cream diamonds representing surrounding peaks.',
        palette: ['#B45339', '#2B3E5E', '#F4EBDC'],
        variant: 1,
      },
      {
        id: 'wv-2',
        title: 'Cochineal Stripe Study',
        motif: 'Warp Stripes',
        caption: 'Rhythmic warm berry and ochre bands created entirely by warp layout.',
        palette: ['#8C3743', '#B68334', '#FAF3E8'],
        variant: 2,
      },
      {
        id: 'wv-3',
        title: 'Indigo Herringbone Band',
        motif: 'Border Sash',
        caption: 'Tightly woven belt pattern balancing deep indigo with soft sage accents.',
        palette: ['#2B3E5E', '#46664A', '#EFE6D7'],
        variant: 3,
      },
    ],
    glossaryIds: ['warp-weft', 'shed-stick'],
    lessonId: 'lesson-weaving',
    learningLinks: [
      {
        id: 'll-wv-lesson',
        title: 'Warp, Weft & Balance',
        type: 'lesson',
        href: '/learn?lesson=lesson-weaving',
        isInternal: true,
        duration: '5 min',
        description: 'Decode how warp and weft threads build patterns on a portable loom.',
      },
      {
        id: 'll-wv-guide',
        title: 'Backstrap Loom Beginner Diagram Notes',
        type: 'guide',
        href: '/explore?category=Textiles',
        isInternal: true,
        description: 'Compare weaving traditions alongside other textile crafts in Craftora.',
      },
    ],
  },
  {
    id: 'craft-zellige',
    slug: 'zellige-mosaic',
    name: 'Zellige Mosaic',
    shortDescription:
      'Hand-chipped glazed terracotta tiles arranged into radiant geometric stars.',
    origin: 'Fez, Morocco',
    region: 'North Africa',
    category: 'Tile & Stone',
    difficulty: 'Intermediate',
    era: '10th century to present',
    accentColor: '#2F6263',
    estimatedLearningTime: '35 min intro',
    estimatedLearningMinutes: 35,
    materialGroups: ['Clay & Glaze'],
    dateAdded: '2026-12-01',
    timeToRead: '5 min read',
    patternKey: 'zellige',
    illustration: {
      patternKey: 'zellige',
      alt: 'Eight-point teal, cream, and ochre geometric star tile tessellation',
      palette: ['#2F6263', '#FAF2E3', '#B68334'],
      caption: 'Interlocking star tessellations chipped freehand from glazed terracotta squares.',
    },
    summary:
      'Zellige turns colorful glazed clay squares into shimmering geometric tile panels. Every tiny star, wedge, and petal is chipped freehand with a sharp iron hammer and assembled upside down like a stone puzzle.',
    culturalContext:
      'Decorating courtyards, fountains, and archways across Morocco, Zellige celebrates harmony, symmetry, and light. Slight handmade variations in glaze depth catch sunlight differently throughout the day.',
    materials: [
      'Olive-grey Fez river clay',
      'Mineral glazes (cobalt, emerald, saffron, ivory)',
      'Fine gypsum plaster backing',
    ],
    techniques: [
      'Freehand tile chipping (beveled back)',
      'Geometric compass layout & scoring',
      'Face-down reverse tessellation assembly',
      'Gypsum plaster panel casting',
    ],
    tools: [
      'Menqach iron chipping hammer',
      'Compass & geometric scribe',
      'Flat assembly frame',
      'Sanding stone',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Shape & Glaze Flat Squares',
        description:
          'Clay slabs are molded, sun-dried, coated in vivid mineral glaze, and kiln-fired into glossy square tiles.',
        tip: 'Subtle color pooling in the glaze gives Zellige its living sparkle.',
      },
      {
        step: 2,
        title: 'Score & Chip Each Shape',
        description:
          'Patterns are drawn on the tile front and precisely chipped with a beveled back edge using the menqach.',
        tip: 'A clean bevel hides grout lines so patterns flow unbroken.',
      },
      {
        step: 3,
        title: 'Assemble Upside Down',
        description:
          'Artisans place each piece glaze-side down on a level floor, building intricate repeating stars from the center out.',
        tip: 'Working in reverse keeps every face flush on the finished wall.',
      },
      {
        step: 4,
        title: 'Pour Plaster & Reveal',
        description:
          'Liquid plaster locks the back of the mosaic together; once set, the entire panel lifts upright.',
        tip: 'Natural light immediately brings the interlocking angles to life.',
      },
    ],
    examples: [
      {
        id: 'zl-1',
        title: 'Eight-Point Courtyard Star',
        motif: 'Star Tessellation',
        caption: 'Classic teal and cream star geometry radiating outward in crisp symmetry.',
        palette: ['#2F6263', '#FAF2E3', '#B68334'],
        variant: 1,
      },
      {
        id: 'zl-2',
        title: 'Cobalt Fountain Band',
        motif: 'Interlocking Cross',
        caption: 'Cool cobalt ribbons woven between warm ivory diamond centers.',
        palette: ['#2B3E5E', '#EDE4D3', '#46664A'],
        variant: 2,
      },
      {
        id: 'zl-3',
        title: 'Saffron Honeycombs',
        motif: 'Hexagon Grid',
        caption: 'Sunlit ochre and terracotta wedges echoing Moroccan desert walls.',
        palette: ['#B68334', '#B45339', '#FAF3E7'],
        variant: 3,
      },
    ],
    glossaryIds: ['tessellation', 'menqach'],
    lessonId: 'lesson-zellige',
    learningLinks: [
      {
        id: 'll-zl-lesson',
        title: 'Geometry in Zellige Tilework',
        type: 'lesson',
        href: '/learn?lesson=lesson-zellige',
        isInternal: true,
        duration: '6 min',
        description: 'Explore beveled edges, reverse assembly, and repeating star geometry.',
      },
      {
        id: 'll-zl-ref',
        title: 'Met Museum: Geometric Patterns in Islamic Art',
        type: 'article',
        href: 'https://www.metmuseum.org/toah/hd/geom/hd_geom.htm',
        isInternal: false,
        description: 'Clear visual primer on star-and-polygon tessellations across architecture.',
      },
    ],
  },
  {
    id: 'craft-batik',
    slug: 'javanese-batik',
    name: 'Javanese Batik',
    shortDescription:
      'Hot beeswax drawn by spouted pen to resist indigo and warm sogan earth dyes.',
    origin: 'Yogyakarta & Solo, Indonesia',
    region: 'Southeast Asia',
    category: 'Textiles',
    difficulty: 'Intermediate',
    era: 'Centuries-old court & folk tradition',
    accentColor: '#5B3A24',
    estimatedLearningTime: '35 min intro',
    estimatedLearningMinutes: 35,
    materialGroups: ['Cotton & Linen', 'Wax & Resin', 'Natural Dyes'],
    dateAdded: '2026-12-18',
    timeToRead: '5 min read',
    patternKey: 'batik',
    illustration: {
      patternKey: 'batik',
      alt: 'Diagonal batik parang wave ovals in deep brown, golden ochre, and indigo',
      palette: ['#3D2B1F', '#D9A75A', '#2B3E5E'],
      caption: 'Classic parang-inspired diagonal rhythm painted with molten wax before dyeing.',
    },
    summary:
      'Batik is a wax-resist dyeing craft: hot wax seals chosen areas of cloth so dye only colors the exposed fabric. By repeating wax drawing and dye baths, artisans build astonishing layered depth.',
    culturalContext:
      'Recognized globally as living heritage, Javanese batik carries rich symbolism in everyday wear and ceremonies. Court cities like Yogyakarta favor calm sogan browns, deep indigo, and ivory, while coastal towns celebrate bright botanical hues.',
    materials: [
      'Fine tightly woven cotton or silk (mori)',
      'Beeswax & natural resin blend (malam)',
      'Indigo, sogan bark, & plant dye baths',
    ],
    techniques: [
      'Freehand wax drawing (batik tulis)',
      'Copper-stamp waxing (batik cap)',
      'Layered resist dyeing',
      'Hot-water wax removal (lorod)',
    ],
    tools: [
      'Canting spouted copper wax pen',
      'Small wax melting pan (wajan)',
      'Wooden drying & dyeing frame',
      'Copper pattern stamps (cap)',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Sketch Motifs onto Mori Cloth',
        description:
          'Light pencil guides map diagonal stripes, blossoms, or symbolic court motifs across softened white cotton.',
        tip: 'Keep pencil lines gentle so they vanish beneath the first dye bath.',
      },
      {
        step: 2,
        title: 'Draw with Molten Wax',
        description:
          'Holding a canting pen like a paintbrush, the artisan glides warm wax over lines that should stay light.',
        tip: 'Wax needs to penetrate both sides of the fabric to block dye cleanly.',
      },
      {
        step: 3,
        title: 'Dip in Cool Dye Baths',
        description:
          'Fabric is submerged in indigo or bark dyes, dried, and re-waxed between shades to build deep layers.',
        tip: 'Dyers typically move from lightest colors to darkest colors so deeper baths do not mask pale shapes.',
      },
      {
        step: 4,
        title: 'Boil Out the Wax',
        description:
          'A simmering water bath melts away the hardened wax, revealing crisp ivory outlines against rich color.',
        tip: 'Reclaimed wax can often be filtered and reused in practice cloths.',
      },
    ],
    examples: [
      {
        id: 'bt-1',
        title: 'Sogan Parang Rhythm',
        motif: 'Diagonal Wave',
        caption: 'Warm amber strokes echoing steady ocean waves over deep cocoa brown.',
        palette: ['#3D2B1F', '#D9A75A', '#2B3E5E'],
        variant: 1,
      },
      {
        id: 'bt-2',
        title: 'Indigo Night Blossom',
        motif: 'Floral Resist',
        caption: 'Crisp un-dyed cream petals emerging against saturated midnight indigo.',
        palette: ['#1F324F', '#FAF4E6', '#B97E26'],
        variant: 2,
      },
      {
        id: 'bt-3',
        title: 'Coastal Terracotta Lattice',
        motif: 'Organic Grid',
        caption: 'Playful warm spice palette inspired by northern Javanese coastal batik.',
        palette: ['#7A3B28', '#E2B46D', '#3E6146'],
        variant: 3,
      },
    ],
    glossaryIds: ['mordant', 'canting'],
    lessonId: 'lesson-block-printing',
    learningLinks: [
      {
        id: 'll-bt-lesson',
        title: 'Compare with Relief Dyeing',
        type: 'lesson',
        href: '/learn?lesson=lesson-block-printing',
        isInternal: true,
        duration: '6 min',
        description: 'See how wax-resist dyeing in Java differs from relief block stamping in Jaipur—two distinct traditions compared for method.',
      },
      {
        id: 'll-bt-ref',
        title: 'UNESCO Intangible Heritage: Indonesian Batik',
        type: 'article',
        href: 'https://ich.unesco.org/en/RL/indonesian-batik-00170',
        isInternal: false,
        description: 'Cultural background on tulis and cap batik traditions.',
      },
    ],
  },
  {
    id: 'craft-sashiko',
    slug: 'sashiko-stitching',
    name: 'Sashiko Stitching',
    shortDescription:
      'Rhythmic white running stitches that strengthen and ornament indigo cloth.',
    origin: 'Tohoku, Japan',
    region: 'East Asia',
    category: 'Needlework',
    difficulty: 'Beginner',
    era: 'Edo period (1603–1868)',
    accentColor: '#253652',
    estimatedLearningTime: '20 min intro',
    estimatedLearningMinutes: 20,
    materialGroups: ['Cotton & Linen', 'Thread & Yarn'],
    dateAdded: '2026-12-05',
    timeToRead: '4 min read',
    patternKey: 'sashiko',
    illustration: {
      patternKey: 'sashiko',
      alt: 'Deep indigo fabric embroidered with white geometric star running stitches',
      palette: ['#253652', '#FAF6EE', '#788AA5'],
      caption: 'Bold ivory running stitches layered over sturdy indigo workwear cotton.',
    },
    summary:
      'Sashiko means “little stabs.” Originally created by farming and fishing families to mend and warm worn workwear, it uses bold white cotton stitches across deep indigo fabric in calm, geometric rhythms.',
    culturalContext:
      'Born from thrift and care, Sashiko often paired layered scraps into boro garments passed down through families. Today beginners love it because the only stitch required is the humble running stitch.',
    materials: [
      'Soft woven indigo cotton or linen',
      'Twisted matte white Sashiko thread',
      'Water-soluble fabric chalk pencil',
    ],
    techniques: [
      'Continuous running stitch loading',
      'Visible mending & boro layering',
      'Geometric grid transfer',
      'Slack-loop tension balancing',
    ],
    tools: [
      'Long sharp Sashiko needle',
      'Palm thimble for steady pushing',
      'Ruler or stencil grid',
      'Small thread snips',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Mark a Light Grid',
        description:
          'Draw soft chalk guidelines to anchor waves, stars, or overlapping circles evenly across the cloth.',
        tip: 'Keep lines faint so they rinse away cleanly when finished.',
      },
      {
        step: 2,
        title: 'Load Multiple Stitches',
        description:
          'Rather than sewing one stitch at a time, guide the long needle through several ripples before pulling gently.',
        tip: 'Try to keep visible stitches slightly longer than the tiny gaps.',
      },
      {
        step: 3,
        title: 'Leave Gentle Slack',
        description:
          'At each turn or corner, leave a tiny hidden thread loop on the back so the fabric stays flat and supple.',
        tip: 'Slack prevents puckering after the garment is washed.',
      },
      {
        step: 4,
        title: 'Wash & Press Flat',
        description:
          'A gentle rinse erases chalk lines and relaxes the cotton so the textured stitching softly blooms.',
        tip: 'Even imperfect stitches look rhythmic once seen together as a pattern.',
      },
    ],
    examples: [
      {
        id: 'sk-1',
        title: 'Asanoha Hemp Star',
        motif: 'Geometric Star',
        caption: 'Crisp six-pointed stars stitched in bright ivory thread over deep indigo.',
        palette: ['#253652', '#FAF6EE', '#788AA5'],
        variant: 1,
      },
      {
        id: 'sk-2',
        title: 'Seigaiha Calm Waves',
        motif: 'Concentric Arcs',
        caption: 'Overlapping ocean ripples symbolizing peace, steady effort, and resilience.',
        palette: ['#2B3E5E', '#EDE5D7', '#4D6585'],
        variant: 2,
      },
      {
        id: 'sk-3',
        title: 'Crossed Shippo Rings',
        motif: 'Linked Circles',
        caption: 'Interlocking circle stitches expressing harmony and lasting connection.',
        palette: ['#1F2D42', '#F7F1E5', '#B45339'],
        variant: 3,
      },
    ],
    glossaryIds: ['running-stitch', 'boro'],
    lessonId: 'lesson-kintsugi',
    learningLinks: [
      {
        id: 'll-sk-lesson',
        title: 'Mindful Repair Aesthetics',
        type: 'lesson',
        href: '/learn?lesson=lesson-kintsugi',
        isInternal: true,
        duration: '5 min',
        description: 'Explore Sashiko needlework alongside Kintsugi lacquerware—two distinct Japanese traditions that each value careful repair.',
      },
      {
        id: 'll-sk-glossary',
        title: 'Running Stitch & Boro Definitions',
        type: 'glossary',
        href: '/learn',
        isInternal: true,
        description: 'Quick plain-language explanations of traditional needlework terms.',
      },
    ],
  },
  {
    id: 'craft-woodcut',
    slug: 'european-woodcut',
    name: 'Woodcut Printmaking',
    shortDescription:
      'Bold carved lines pressed onto cotton rag paper for timeless storybook prints.',
    origin: 'Nuremberg & Alpine Europe',
    region: 'Europe',
    category: 'Paper & Print',
    difficulty: 'Beginner',
    era: '15th century to present',
    accentColor: '#3B322A',
    estimatedLearningTime: '25 min intro',
    estimatedLearningMinutes: 25,
    materialGroups: ['Wood', 'Paper'],
    dateAdded: '2026-12-08',
    timeToRead: '4 min read',
    patternKey: 'woodcut',
    illustration: {
      patternKey: 'woodcut',
      alt: 'High-contrast woodcut sun and alpine ridges framed inside a bold border',
      palette: ['#2B241E', '#F7F0E3', '#6E6356'],
      caption: 'Bold light-and-shadow relief carvings inspired by early European field guides.',
    },
    summary:
      'Woodcut is one of the oldest forms of printmaking: an artist draws a bold silhouette on a smooth plank, carves out every bright area, rolls dark ink over the raised surface, and presses paper firmly across it.',
    culturalContext:
      'Long before modern printing presses, woodcuts spread botanical guides, star charts, fables, and folk posters across town markets. Its strong light-and-shadow contrast remains a favorite medium for beginner printmakers.',
    materials: [
      'Soft pearwood, cherry, or birch plank',
      'Oil- or water-based relief ink',
      'Slightly damp cotton rag paper',
    ],
    techniques: [
      'Reversed image transfer',
      'Directional gouge carving',
      'Thin-layer brayer inking',
      'Hand burnishing',
    ],
    tools: [
      'V-parting tool & U-gouges',
      'Rubber ink roller (brayer)',
      'Flat wooden spoon or baren',
      'Inking glass slab',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Transfer the Reversed Image',
        description:
          'Sketch bold shapes onto the wood grain—remembering prints mirror left-to-right on paper.',
        tip: 'Keep shapes chunky at first; strong silhouettes carry great drama.',
      },
      {
        step: 2,
        title: 'Carve Away the Light',
        description:
          'Use curved gouges to scoop out areas that should remain unprinted paper, always carving away from your fingers.',
        tip: 'Follow the wood grain gently for crisp, splinter-free lines.',
      },
      {
        step: 3,
        title: 'Roll a Thin Ink Layer',
        description:
          'Roll ink across a smooth slab until it makes a soft papery whisper, then glide the brayer across the carved block.',
        tip: 'Two thin passes beat one thick pass that clogs fine details.',
      },
      {
        step: 4,
        title: 'Burnish & Pull the Print',
        description:
          'Lay paper over the block, rub evenly in small circles with a wooden spoon, and peel back the corner to reveal your print.',
        tip: 'That first reveal is what makes every printmaker grin.',
      },
    ],
    examples: [
      {
        id: 'wc-1',
        title: 'Herbarium Botanical Plate',
        motif: 'Botanical Study',
        caption: 'High-contrast leaf and stem silhouette inspired by early field guides.',
        palette: ['#2B241E', '#F7F0E3', '#6E6356'],
        variant: 1,
      },
      {
        id: 'wc-2',
        title: 'Woodland Sun & Ridges',
        motif: 'Chisel Rays',
        caption: 'Directional gouge marks create radiant skies around carved mountain lines.',
        palette: ['#322B24', '#EFE5D3', '#B45339'],
        variant: 2,
      },
      {
        id: 'wc-3',
        title: 'Folk Bird Medallion',
        motif: 'Badge Frame',
        caption: 'Symmetrical border frame anchoring a simple storybook emblem.',
        palette: ['#241F1A', '#F5ECE0', '#46664A'],
        variant: 3,
      },
    ],
    glossaryIds: ['relief-print', 'registration', 'buren'],
    lessonId: 'lesson-block-printing',
    learningLinks: [
      {
        id: 'll-wc-lesson',
        title: 'Relief Printing Foundations',
        type: 'lesson',
        href: '/learn?lesson=lesson-block-printing',
        isInternal: true,
        duration: '6 min',
        description: 'Notice how European plank woodcut uses the broad relief-printing principle, while having its own distinct materials and history from Jaipur block printing.',
      },
      {
        id: 'll-wc-ref',
        title: 'MoMA: What Is a Woodcut?',
        type: 'article',
        href: 'https://www.moma.org/collection/terms/woodcut',
        isInternal: false,
        description: 'Concise primer with historic and contemporary woodcut examples.',
      },
    ],
  },
  {
    id: 'craft-basketry',
    slug: 'coil-basketry',
    name: 'Coil Basketry',
    shortDescription:
      'Fragrant dried grasses wrapped and stitched row by row into sculpted vessels.',
    origin: 'East Africa (Kenya, Rwanda & Uganda)',
    region: 'Sub-Saharan Africa',
    category: 'Basketry',
    difficulty: 'Beginner',
    era: 'Thousands of years of living tradition',
    accentColor: '#7A5F30',
    estimatedLearningTime: '20 min intro',
    estimatedLearningMinutes: 20,
    materialGroups: ['Grasses & Fiber'],
    dateAdded: '2026-12-11',
    timeToRead: '4 min read',
    patternKey: 'basketry',
    illustration: {
      patternKey: 'basketry',
      alt: 'Concentric golden sweetgrass and dark fiber spiral basket coils',
      palette: ['#C59E56', '#7A5F30', '#F5EAD5'],
      caption: 'Tightly bound spiral coils shaped slowly into warm everyday trays and vessels.',
    },
    summary:
      'Coil basketry winds bundles of flexible grasses, sisal, or sweetgrass into a tight spiral, binding each new ring to the one below with rhythmic stitching. Simple materials turn into sturdy bowls, trays, and heirloom vessels.',
    culturalContext:
      'East African coiled basketry traditions—such as banana-fiber and sisal weaving in Uganda, Kenya, and Rwanda—each carry distinct local patterns, materials, and social meanings. While structurally similar coiling methods also appear in unrelated traditions (like Gullah Geechee sweetgrass basketry in the U.S. Lowcountry), each community’s craft has its own history and living heritage.',
    materials: [
      'Dried sweetgrass, banana fiber, or raffia',
      'Flexible sisal wrapping strands',
      'Warm water basin to soften fibers',
    ],
    techniques: [
      'Damp fiber conditioning',
      'Center-knot spiral starting',
      'Figure-eight / wrapped coiling stitch',
      'Gradual rim tapering',
    ],
    tools: [
      'Blunt tapestry needle or bone awl',
      'Sharp trimming shears',
      'Small clips to hold new starts',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Soak & Gather a Bundle',
        description:
          'Mist dried grass briefly in warm water so the fibers turn supple and bend smoothly without snapping.',
        tip: 'Keep extra strands tucked in a damp towel as you work.',
      },
      {
        step: 2,
        title: 'Form the Tight Center Knot',
        description:
          'Wrap the tip of your bundle tightly into a snail-like start coil and lock it with two crisp anchoring stitches.',
        tip: 'A flat, snug center makes shaping the walls effortless later.',
      },
      {
        step: 3,
        title: 'Stitch Row by Row',
        description:
          'Pass your wrapping strip through the coil directly beneath, rotating steadily to grow the base or gently curve upward.',
        tip: 'Stepping each new coil slightly inward creates rounded bowls; outward builds wide trays.',
      },
      {
        step: 4,
        title: 'Taper & Finish the Rim',
        description:
          'Gradually thin the bundle over the last few inches so the rim closes smoothly into the wall curve.',
        tip: 'A few tight whip-stitches protect the rim for years of daily use.',
      },
    ],
    examples: [
      {
        id: 'bk-1',
        title: 'Golden Spiral Tray',
        motif: 'Concentric Rings',
        caption: 'Warm sun-dried grass coils accented with crisp dark stitch ribs.',
        palette: ['#C59E56', '#7A5F30', '#F5EAD5'],
        variant: 1,
      },
      {
        id: 'bk-2',
        title: 'Terracotta Banded Bowl',
        motif: 'Color Block Wrap',
        caption: 'Natural fiber bands interrupted by dyed terracotta wrapping stitches.',
        palette: ['#B45339', '#C8AC78', '#3F342A'],
        variant: 2,
      },
      {
        id: 'bk-3',
        title: 'Sage Meadow Vessel',
        motif: 'Stepped Weave',
        caption: 'Earthy dried reeds paired with calm green-tinted raffia binding.',
        palette: ['#46664A', '#D6C49D', '#5A4A35'],
        variant: 3,
      },
    ],
    glossaryIds: ['coil', 'sweetgrass'],
    lessonId: 'lesson-weaving',
    learningLinks: [
      {
        id: 'll-bk-lesson',
        title: 'Structure & Tension in Fiber Arts',
        type: 'lesson',
        href: '/learn?lesson=lesson-weaving',
        isInternal: true,
        duration: '5 min',
        description: 'Learn how steady tension keeps woven fibers crisp and balanced.',
      },
      {
        id: 'll-bk-ref',
        title: 'Smithsonian Folklife: Sweetgrass Basketry',
        type: 'article',
        href: 'https://folklife.si.edu/',
        isInternal: false,
        description: 'Discover living coiled basketry stories across communities and generations.',
      },
    ],
  },
  {
    id: 'craft-iznik',
    slug: 'iznik-ceramic-painting',
    name: 'Iznik Ceramic Painting',
    shortDescription:
      'Luminous cobalt, turquoise, and coral-red tulips painted onto quartz-white pottery.',
    origin: 'Iznik & Bursa, Turkey',
    region: 'Western Asia',
    category: 'Ceramics',
    difficulty: 'Intermediate',
    era: 'Late 15th century to present',
    accentColor: '#25547E',
    estimatedLearningTime: '30 min intro',
    estimatedLearningMinutes: 30,
    materialGroups: ['Clay & Glaze'],
    dateAdded: '2026-12-20',
    timeToRead: '5 min read',
    patternKey: 'iznik',
    illustration: {
      patternKey: 'iznik',
      alt: 'Symmetrical Iznik tulip motif in cobalt blue, coral red, and ivory',
      palette: ['#25547E', '#FAF6EE', '#C44536'],
      caption: 'Iconic coral-red tulip and cobalt leaves painted under a crystal-clear quartz glaze.',
    },
    summary:
      'Iznik ware is celebrated for its brilliant white quartz body and vibrant floral brushwork—especially tulips, carnations, and curling saz leaves painted in mineral cobalt, sage green, and raised coral red.',
    culturalContext:
      'Flourishing in Ottoman workshops along the shore of Lake Iznik, these ceramics adorned royal tiles, mosque walls, and generous serving dishes. Today contemporary potters revive the formula for its unmatched glow.',
    materials: [
      'Fine quartz-rich fritware clay body',
      'White kaolin slip coating',
      'Mineral pigments (cobalt, copper, iron-red slip)',
      'Clear glossy lead-free overglaze',
    ],
    techniques: [
      'Pounce-dust pattern transfer',
      'Fine contour outlining (tahrir)',
      'Raised bole-red relief painting',
      'Underglaze brushwork & clear firing',
    ],
    tools: [
      'Pointed fine-hair brushes',
      'Pin-pricked stencil paper',
      'Charcoal pounce bag',
      'Ceramic glaze dipping tongs',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Coat with Brilliant White Slip',
        description:
          'Shaped dishes are brushed with a luminous quartz-rich slip so painted colors glow cleanly beneath the glaze.',
        tip: 'Bright white clay makes blues and reds pop like stained glass.',
      },
      {
        step: 2,
        title: 'Pounce the Floral Design',
        description:
          'Artisans dust charcoal through tiny pinholes on paper templates to leave delicate guide dots across the curve.',
        tip: 'Pouncing lets symmetrical tulips flow gracefully around curved plates.',
      },
      {
        step: 3,
        title: 'Outline & Fill Mineral Pigments',
        description:
          'Fine dark lines frame every petal before cobalt, turquoise, and thick raised tomato-red slip fill the forms.',
        tip: 'Hold your brush upright for clean, crisp botanical stems.',
      },
      {
        step: 4,
        title: 'Apply Clear Glaze & Fire',
        description:
          'A translucent glaze locks the artwork safely underneath during firing, giving it a glassy jewel-like shine.',
        tip: 'Colors intensify dramatically once transformed by kiln heat.',
      },
    ],
    examples: [
      {
        id: 'iz-1',
        title: 'Ottoman Tulip Plate',
        motif: 'Floral Medallion',
        caption: 'Symmetrical coral tulip framed by sweeping cobalt leaves on ivory.',
        palette: ['#25547E', '#FAF6EE', '#C44536'],
        variant: 1,
      },
      {
        id: 'iz-2',
        title: 'Turquoise Garden Tile',
        motif: 'Wall Panel',
        caption: 'Cool teal and sapphire accents evoking sunlit courtyard interiors.',
        palette: ['#2D7D82', '#FAF6EE', '#25547E'],
        variant: 2,
      },
      {
        id: 'iz-3',
        title: 'Sage Carnation Study',
        motif: 'Botanical Border',
        caption: 'Warm terracotta red balanced with calm olive-sage floral ribbons.',
        palette: ['#3E6146', '#FAF4EA', '#B45339'],
        variant: 3,
      },
    ],
    glossaryIds: ['tessellation', 'fritware'],
    lessonId: 'lesson-zellige',
    learningLinks: [
      {
        id: 'll-iz-lesson',
        title: 'Geometry & Glaze in Tilework',
        type: 'lesson',
        href: '/learn?lesson=lesson-zellige',
        isInternal: true,
        duration: '6 min',
        description: 'Compare Iznik painted quartz fritware from Ottoman Turkey with Moroccan cut-tile Zellige—two distinct ceramic traditions using different clays and methods.',
      },
      {
        id: 'll-iz-ref',
        title: 'Met Museum: Iznik Ceramics',
        type: 'article',
        href: 'https://www.metmuseum.org/toah/hd/izni/hd_izni.htm',
        isInternal: false,
        description: 'Rich overview of Ottoman floral palettes and quartz fritware history.',
      },
    ],
  },
  {
    id: 'craft-arpillera',
    slug: 'arpillera-applique',
    name: 'Arpillera Appliqué',
    shortDescription:
      'Layered fabric scraps hand-stitched onto burlap to tell colorful community stories.',
    origin: 'Santiago, Chile & Lima, Peru',
    region: 'South America',
    category: 'Needlework',
    difficulty: 'Beginner',
    era: 'Mid-20th century folk tradition',
    accentColor: '#C15435',
    estimatedLearningTime: '20 min intro',
    estimatedLearningMinutes: 20,
    materialGroups: ['Cotton & Linen', 'Thread & Yarn', 'Grasses & Fiber'],
    dateAdded: '2026-12-22',
    timeToRead: '4 min read',
    patternKey: 'arpillera',
    illustration: {
      patternKey: 'arpillera',
      alt: 'Layered Andean mountain landscape collage with small stitched houses and sun',
      palette: ['#C15435', '#F2E3C9', '#3E6146'],
      caption: 'Hand-stitched landscape appliqué capturing Andean peaks, homes, and everyday life.',
    },
    summary:
      'Arpilleras are vivid textile pictures sewn from recycled cotton scraps onto woven burlap backing. Using simple blanket stitches and playful layering, makers depict neighborhoods, markets, landscapes, and daily life.',
    culturalContext:
      'Arpillera traditions have distinct national histories: in Santiago, Chile, women’s workshops created them in the 1970s to document daily realities and community solidarity, while in Lima, Peru, migrant artisans adapted layered appliqué to share highland memories and urban life.',
    materials: [
      'Woven burlap or heavy linen backing',
      'Colorful recycled cotton fabric scraps',
      'Embroidery floss & cotton yarn',
      'Small felt or wool accents for figures',
    ],
    techniques: [
      'Layered landscape appliqué',
      'Blanket & whip-stitch edging',
      'Three-dimensional stuffed details',
      'Narrative scene composition',
    ],
    tools: [
      'Blunt embroidery needle',
      'Small sharp fabric scissors',
      'Straight pins for layout planning',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Build the Sky & Mountains',
        description:
          'Cut broad bands of blue, terracotta, and sage cloth and stitch them across burlap from background to foreground.',
        tip: 'Layering back-to-front naturally creates depth like a storybook diorama.',
      },
      {
        step: 2,
        title: 'Place Homes & Details',
        description:
          'Pin tiny roofs, trees, paths, or market stalls onto the hillside until the story feels lively and balanced.',
        tip: 'Play with bright scrap colors before taking your first stitch.',
      },
      {
        step: 3,
        title: 'Anchor with Bold Stitches',
        description:
          'Sew each cutout securely using colorful whip or blanket stitches that add warm handmade texture.',
        tip: 'Visible contrasting thread makes every edge feel intentional and joyful.',
      },
      {
        step: 4,
        title: 'Frame with a Stitched Border',
        description:
          'Bind the outside edge with a contrasting fabric strip so the picture hangs cleanly as a wall tapestry.',
        tip: 'A bright marigold or indigo border unifies busy storytelling scenes.',
      },
    ],
    examples: [
      {
        id: 'ar-1',
        title: 'Sunlit Village Hillside',
        motif: 'Narrative Scene',
        caption: 'Terracotta slopes, green peaks, and miniature white homes under a golden sun.',
        palette: ['#C15435', '#F2E3C9', '#3E6146'],
        variant: 1,
      },
      {
        id: 'ar-2',
        title: 'Blue Roof Market Day',
        motif: 'Everyday Life',
        caption: 'Indigo accents highlight bustling village rooftops and winding footpaths.',
        palette: ['#B45339', '#EDE3D2', '#2C4468'],
        variant: 2,
      },
      {
        id: 'ar-3',
        title: 'Harvest Valley Tapestry',
        motif: 'Seasonal Story',
        caption: 'Warm ochre and sage layers celebrating autumn harvests in the highlands.',
        palette: ['#B97E26', '#F4EBDC', '#3E6146'],
        variant: 3,
      },
    ],
    glossaryIds: ['running-stitch'],
    lessonId: 'lesson-weaving',
    learningLinks: [
      {
        id: 'll-ar-lesson',
        title: 'Visual Storytelling in Textiles',
        type: 'lesson',
        href: '/learn?lesson=lesson-weaving',
        isInternal: true,
        duration: '5 min',
        description: 'See how Andean textiles use color blocks and shapes to encode place.',
      },
      {
        id: 'll-ar-explore',
        title: 'Browse All Needlework Crafts',
        type: 'guide',
        href: '/explore?category=Needlework',
        isInternal: true,
        description: 'Compare Arpillera appliqué with Japanese Sashiko stitching.',
      },
    ],
  },
];

export const craftCategories = Array.from(new Set(crafts.map((c) => c.category)));
export const craftRegions = Array.from(new Set(crafts.map((c) => c.region)));
export const craftMaterialGroups: MaterialGroup[] = Array.from(
  new Set(crafts.flatMap((c) => c.materialGroups))
).sort((a, b) => a.localeCompare(b));

export const learningTimeOptions: { value: LearningTimeRange; label: string }[] = [
  { value: 'All', label: 'Any Time' },
  { value: 'quick', label: 'Quick Intro (≤ 20 min)' },
  { value: 'medium', label: 'Short Study (25–30 min)' },
  { value: 'deep', label: 'Deep Dive (35+ min)' },
];

export const craftsBySlug = Object.fromEntries(crafts.map((c) => [c.slug, c]));
export const craftsById = Object.fromEntries(crafts.map((c) => [c.id, c]));

export function getCraftBySlug(slug: string): Craft | undefined {
  return craftsBySlug[slug];
}

export function getCraftById(id: string): Craft | undefined {
  return craftsById[id];
}

export function getRelatedCrafts(target: Craft, limit = 3): Craft[] {
  return crafts
    .filter((candidate) => candidate.id !== target.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === target.category) score += 3;
      if (candidate.region === target.region) score += 2;
      const sharedMaterials = candidate.materialGroups.filter((m) =>
        target.materialGroups.includes(m)
      ).length;
      score += sharedMaterials;
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name))
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function getCraftMatchReasons(craft: Craft, rawQuery: string): string[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const reasons: string[] = [];
  if (craft.name.toLowerCase().includes(q)) reasons.push('name');
  if (craft.region.toLowerCase().includes(q) || craft.origin.toLowerCase().includes(q)) {
    reasons.push('region');
  }
  if (craft.category.toLowerCase().includes(q)) reasons.push('category');
  if (craft.materials.some((m) => m.toLowerCase().includes(q))) reasons.push('material');
  if (craft.techniques.some((t) => t.toLowerCase().includes(q))) reasons.push('technique');
  if (reasons.length === 0 && craft.shortDescription.toLowerCase().includes(q)) {
    reasons.push('description');
  }
  return reasons;
}

export function matchesLearningTime(minutes: number, range: LearningTimeRange): boolean {
  if (range === 'All') return true;
  if (range === 'quick') return minutes <= 20;
  if (range === 'medium') return minutes >= 25 && minutes <= 30;
  return minutes >= 35;
}

export function filterCrafts({
  query = '',
  category = 'All',
  region = 'All',
  material = 'All',
  learningTime = 'All',
  difficulty = 'All',
}: CraftFilterOptions): Craft[] {
  const q = query.trim().toLowerCase();
  return crafts.filter((craft) => {
    if (category !== 'All' && craft.category !== category) return false;
    if (region !== 'All' && craft.region !== region) return false;
    if (material !== 'All' && !craft.materialGroups.includes(material)) return false;
    if (!matchesLearningTime(craft.estimatedLearningMinutes, learningTime)) return false;
    if (difficulty !== 'All' && craft.difficulty !== difficulty) return false;
    if (!q) return true;

    return (
      craft.name.toLowerCase().includes(q) ||
      craft.shortDescription.toLowerCase().includes(q) ||
      craft.origin.toLowerCase().includes(q) ||
      craft.region.toLowerCase().includes(q) ||
      craft.category.toLowerCase().includes(q) ||
      craft.materials.some((m) => m.toLowerCase().includes(q)) ||
      craft.materialGroups.some((m) => m.toLowerCase().includes(q)) ||
      craft.techniques.some((t) => t.toLowerCase().includes(q))
    );
  });
}
