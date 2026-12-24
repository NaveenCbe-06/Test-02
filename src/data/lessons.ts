import type { Lesson } from '../types/craft';

export const lessons: Lesson[] = [
  /* ------------------------------------------------------------------------
     BEGINNER-FRIENDLY GUIDES
     ------------------------------------------------------------------------ */
  {
    id: 'lesson-block-printing',
    kind: 'guide',
    title: 'First Steps in Block Printing',
    summary: 'Understand rhythm, negative-space carving, and natural dyes through Jaipur textiles.',
    subtitle: 'Understand rhythm, carving, and natural dyes through Jaipur textiles.',
    duration: '6 min read',
    estimatedTime: '6 min read',
    level: 'Beginner',
    tags: ['Block Printing', 'Relief Carving', 'Natural Dyes'],
    craftSlug: 'jaipur-block-printing',
    relatedCraftSlugs: ['european-woodcut'],
    sections: [
      {
        heading: '1. Carving Negative Space',
        body: 'In relief block printing, every part you carve away stays the color of the fabric, while the raised surface carries the ink. Artisans sketch a motif on seasoned teak wood and slowly remove the background with fine chisels.',
        keyTakeaway: 'Think in opposites: you print the hills, not the valleys.',
      },
      {
        heading: '2. Repeating Patterns with Registration',
        body: 'A single block often prints just one color. Small alignment notches guide the printer to drop the next block in the exact same spot, building layered floral borders without a grid machine.',
        keyTakeaway: 'Consistent corner alignment creates seamless yardage.',
      },
      {
        heading: '3. Washing & Fixing Natural Color',
        body: 'After stamping, fabrics rest in the sun and are gently treated with natural mordants so earthy reds, indigo blues, and turmeric yellows hold up across years of washing.',
        keyTakeaway: 'Mordants lock plant pigments into cloth fibers.',
      },
    ],
    checklist: [
      'Recognize the difference between outline blocks and fill blocks.',
      'Explain why carved wood prints as a relief surface.',
      'Identify natural dye colors like indigo, madder red, and ochre.',
    ],
    quiz: [
      {
        question: 'In relief block printing, which part transfers dye onto the fabric?',
        options: ['The carved-out grooves', 'The raised wooden surface', 'Only the outside edges'],
        correctIndex: 1,
        explanation: 'Ink rests on the raised surface, leaving carved areas blank like the cloth underneath.',
      },
      {
        question: 'What is the role of a mordant in traditional dyeing?',
        options: ['To carve softer wood', 'To help dye bond permanently to fabric', 'To speed up sewing'],
        correctIndex: 1,
        explanation: 'Mordants act like a bridge between natural pigments and textile fibers.',
      },
      {
        question: 'How do printers line up multiple color blocks accurately?',
        options: ['Careful alignment known as registration', 'Printing only in black ink', 'Folding the cloth in half'],
        correctIndex: 0,
        explanation: 'Registration notches and practiced visual cues keep layered colors aligned.',
      },
    ],
  },
  {
    id: 'lesson-kintsugi',
    kind: 'guide',
    title: 'Reading a Kintsugi Repair',
    summary: 'See how broken ceramics become story-filled heirloom vessels with golden lacquer seams.',
    subtitle: 'See how broken ceramics become story-filled heirloom vessels.',
    duration: '5 min read',
    estimatedTime: '5 min read',
    level: 'Beginner',
    tags: ['Kintsugi', 'Lacquer', 'Visible Repair'],
    craftSlug: 'kintsugi',
    relatedCraftSlugs: ['sashiko-stitching'],
    sections: [
      {
        heading: '1. Repair as Honesty',
        body: 'Instead of disguising a fracture, Kintsugi traces each break with warm golden lacquer. The repair becomes part of the object’s biography rather than a flaw to hide.',
        keyTakeaway: 'A vessel’s history can be celebrated right on its surface.',
      },
      {
        heading: '2. Slow Curing in Humidity',
        body: 'Traditional urushi lacquer hardens through moisture, not dry air. Makers tuck mended pieces into a wooden curing cabinet called a muro and wait patiently between each coat.',
        keyTakeaway: 'Patience matters: a true repair takes weeks, not minutes.',
      },
      {
        heading: '3. Dusting the Final Seam',
        body: 'When the final red or black lacquer layer turns tacky, fine gold or brass powder is gently brushed along the seam using a soft brush or cotton puff.',
        keyTakeaway: 'Maki-e turns an everyday repair line into a luminous stroke.',
      },
    ],
    checklist: [
      'Explain why urushi lacquer needs gentle humidity to cure.',
      'Spot the difference between hidden glue repair and Kintsugi.',
      'Recall the meaning of maki-e metallic dusting.',
    ],
    quiz: [
      {
        question: 'What makes traditional urushi lacquer harden properly?',
        options: ['Freezing temperatures', 'Warm, controlled humidity', 'Direct bright flames'],
        correctIndex: 1,
        explanation: 'Urushi cures via a moisture-driven reaction inside a humid cabinet.',
      },
      {
        question: 'What is maki-e?',
        options: ['Sanding a bowl smooth', 'Dusting metal powder onto wet lacquer', 'Glazing clay in a kiln'],
        correctIndex: 1,
        explanation: 'Maki-e means sprinkling metallic powder along still-tacky lacquer seams.',
      },
      {
        question: 'What mindset does Kintsugi invite beginners to notice?',
        options: ['Only flawless items have value', 'Visible repairs enrich an object’s story', 'Ceramics cannot be reused'],
        correctIndex: 1,
        explanation: 'Kintsugi honors care, resilience, and everyday use.',
      },
    ],
  },
  {
    id: 'lesson-weaving',
    kind: 'guide',
    title: 'Warp, Weft & Balance',
    summary: 'Decode woven cloth and tension rhythm using the portable backstrap loom.',
    subtitle: 'Decode woven cloth using the portable backstrap loom.',
    duration: '5 min read',
    estimatedTime: '5 min read',
    level: 'Beginner',
    tags: ['Weaving', 'Textiles', 'Fiber Arts'],
    craftSlug: 'backstrap-weaving',
    relatedCraftSlugs: ['coil-basketry', 'arpillera-applique'],
    sections: [
      {
        heading: '1. Your Body Sets the Tension',
        body: 'A backstrap loom anchors to a tree or post on one end and wraps behind the weaver’s waist on the other. Leaning back gently tightens the threads; leaning forward relaxes them.',
        keyTakeaway: 'The loom is portable because the weaver supplies the frame tension.',
      },
      {
        heading: '2. Understanding Warp vs. Weft',
        body: 'Warp threads stretch lengthwise from anchor to weaver. Weft threads travel side to side, interlacing row by row to build stripes, diamonds, and narrative symbols.',
        keyTakeaway: 'Warp = lengthwise skeleton; Weft = horizontal pattern.',
      },
      {
        heading: '3. Beating the Row Evenly',
        body: 'A smooth wooden sword called a batten presses each new weft row snugly into place, keeping the fabric tight, balanced, and durable.',
        keyTakeaway: 'Even beats yield straight edges and crisp geometry.',
      },
    ],
    checklist: [
      'Tell warp threads apart from weft threads on any woven scarf.',
      'Describe how leaning adjusts tension on a backstrap loom.',
      'Recognize stepped diamond motifs in handwoven textiles.',
    ],
    quiz: [
      {
        question: 'Which threads run lengthwise under tension on a loom?',
        options: ['Warp', 'Weft', 'Fringe'],
        correctIndex: 0,
        explanation: 'Warp threads form the taut lengthwise foundation of the fabric.',
      },
      {
        question: 'How does a backstrap weaver control thread tension?',
        options: ['Turning electric dials', 'Leaning slightly forward or back', 'Soaking the loom in water'],
        correctIndex: 1,
        explanation: 'Because the strap wraps around the weaver’s waist, posture adjusts tension instantly.',
      },
      {
        question: 'What tool separates alternating warp threads to open a path?',
        options: ['A shed stick', 'A glaze brush', 'A menqach hammer'],
        correctIndex: 0,
        explanation: 'The shed stick lifts a set of warp threads so the weft passes smoothly underneath.',
      },
    ],
  },
  {
    id: 'lesson-zellige',
    kind: 'guide',
    title: 'Geometry in Zellige Tilework',
    summary: 'Discover how repeating stars and glazed clay squares are chipped entirely by hand.',
    subtitle: 'Discover how repeating stars and colors are chipped entirely by hand.',
    duration: '6 min read',
    estimatedTime: '6 min read',
    level: 'Intermediate',
    tags: ['Zellige', 'Tessellation', 'Ceramics'],
    craftSlug: 'zellige-mosaic',
    relatedCraftSlugs: ['iznik-ceramic-painting'],
    sections: [
      {
        heading: '1. Glazed Clay First, Shapes Second',
        body: 'Rather than molding tiny pieces individually, artisans fire flat, brightly glazed clay squares first, then trace exact geometric guides on the back.',
        keyTakeaway: 'Every tile starts as a simple square before becoming a star or petal.',
      },
      {
        heading: '2. Hand-Chipping with the Menqach',
        body: 'Using a sharp-edged iron hammer, craftspeople chip beveled edges from the underside so adjacent tiles sit flush on top while leaving room for plaster beneath.',
        keyTakeaway: 'Slight bevels on the back let mosaic surfaces fit tightly.',
      },
      {
        heading: '3. Assembling Face-Down',
        body: 'Pieces are arranged upside down inside a frame following a tessellation grid. Plaster poured over the back locks the mosaic into a single panel before it is lifted upright.',
        keyTakeaway: 'Master tile setters envision the entire star pattern in reverse.',
      },
    ],
    checklist: [
      'Spot repeating star tessellations in tilework.',
      'Understand why tiles are slightly beveled on the underside.',
      'Explain why mosaics are assembled face-down before plastering.',
    ],
    quiz: [
      {
        question: 'What does tessellation mean in Zellige design?',
        options: ['Mixing glazes with wax', 'Shapes fitting together with zero gaps', 'Carving soft wood'],
        correctIndex: 1,
        explanation: 'Tessellations repeat geometric tiles edge-to-edge across a surface.',
      },
      {
        question: 'Why are Zellige tiles chipped slightly narrower on the back?',
        options: ['To save clay weight', 'So the glazed top edges sit snugly together', 'To make them float'],
        correctIndex: 1,
        explanation: 'Beveled undersides prevent mortar from widening the visible seams.',
      },
      {
        question: 'How is a finished panel assembled before mounting on a wall?',
        options: ['Face-down, then backed with plaster', 'Painted directly on glass', 'Stitched with cotton thread'],
        correctIndex: 0,
        explanation: 'Face-down assembly keeps the glazed surface perfectly level.',
      },
    ],
  },

  /* ------------------------------------------------------------------------
     TECHNIQUE EXPLAINERS
     ------------------------------------------------------------------------ */
  {
    id: 'explainer-resist-vs-relief',
    kind: 'explainer',
    title: 'Relief Printing vs. Wax-Resist Dyeing',
    summary: 'A side-by-side method comparison of Jaipur block printing (India) and Javanese batik (Indonesia)—two distinct textile traditions.',
    subtitle: 'Compare two iconic ways artisans add pattern to plain cloth.',
    duration: '4 min read',
    estimatedTime: '4 min read',
    level: 'Beginner',
    tags: ['Block Printing', 'Batik', 'Dyeing'],
    craftSlug: 'javanese-batik',
    relatedCraftSlugs: ['jaipur-block-printing', 'european-woodcut'],
    sections: [
      {
        heading: 'How Relief Adds Color',
        body: 'Relief printing stamps pigment directly onto the raised parts of a carved wood block. You place the color exactly where you want the design to appear.',
        keyTakeaway: 'Relief = press ink onto the surface.',
      },
      {
        heading: 'How Wax-Resist Protects Light Areas',
        body: 'In batik, a spouted canting pen applies molten beeswax where you want to BLOCK dye. When the whole cloth dips into indigo or brown sogan dye, only un-waxed fabric absorbs color.',
        keyTakeaway: 'Resist = shield light shapes before dipping the cloth.',
      },
      {
        heading: 'Visual Clues to Spot Both',
        body: 'Block prints show crisp repeating borders and subtle stamp overlaps. Batik shows fluid hand-drawn lines and delicate crackle veins where dye seeps through tiny wax bends.',
        keyTakeaway: 'Look for tiny crackle veins to spot authentic wax-resist work.',
      },
    ],
    checklist: [
      'Spot the difference between stamped pigment and dipped resist color.',
      'Explain why batik dyers typically move from lightest shade to darkest shade.',
    ],
    quiz: [],
  },
  {
    id: 'explainer-running-stitch-boro',
    kind: 'explainer',
    title: 'Visible Mending: Running Stitch & Boro',
    summary: 'Discover how one simple stitch builds warmth, strength, and calm geometry in cloth.',
    subtitle: 'Why Sashiko turns everyday repair into meditative craft.',
    duration: '4 min read',
    estimatedTime: '4 min read',
    level: 'Beginner',
    tags: ['Sashiko', 'Needlework', 'Visible Mending'],
    craftSlug: 'sashiko-stitching',
    relatedCraftSlugs: ['arpillera-applique'],
    sections: [
      {
        heading: 'One Stitch, Endless Patterns',
        body: 'Sashiko relies entirely on the humble running stitch—in and out of the cloth in steady intervals. Crossing or curving those simple dashes builds stars, waves, and linked rings.',
        keyTakeaway: 'Simple stitches create rich texture when repeated patiently.',
      },
      {
        heading: 'Why Slack Loops Matter',
        body: 'Experienced stitchers leave a small hidden loop on the back whenever a stitch line turns a corner. This slack keeps indigo cotton flat instead of bunching after washing.',
        keyTakeaway: 'Leave room for cotton to relax and shrink naturally.',
      },
    ],
    checklist: [
      'Understand why leaving a tiny thread loop prevents puckering.',
      'Connect Sashiko mending to boro heirloom textiles.',
    ],
    quiz: [],
  },
  {
    id: 'explainer-fritware-glaze',
    kind: 'explainer',
    title: 'Quartz Fritware & Glowing Underglaze',
    summary: 'See why Ottoman Iznik pottery shines like painted glass compared to standard earthenware.',
    subtitle: 'The science and artistry behind luminous white ceramic grounds.',
    duration: '5 min read',
    estimatedTime: '5 min read',
    level: 'Intermediate',
    tags: ['Iznik', 'Ceramics', 'Glazing'],
    craftSlug: 'iznik-ceramic-painting',
    relatedCraftSlugs: ['zellige-mosaic', 'kintsugi'],
    sections: [
      {
        heading: 'The Bright White Canvas',
        body: 'Standard red clay muddies bright blues and greens. Iznik workshops blended crushed quartz into their clay slip, creating a crisp snowy surface underneath the artwork.',
        keyTakeaway: 'Color brilliance starts with the white slip beneath the paint.',
      },
      {
        heading: 'Raised Coral-Red Slip',
        body: 'That famous Iznik tomato-red pigment contains iron-rich clay applied slightly thicker than cobalt blue, so it sits delicately raised right under the clear overglaze.',
        keyTakeaway: 'Tilt an Iznik plate slightly in light to notice subtle raised petals.',
      },
    ],
    checklist: [
      'Explain why quartz-white slip intensifies cobalt and turquoise dyes.',
      'Recognize raised bole-red floral brushwork.',
    ],
    quiz: [],
  },

  /* ------------------------------------------------------------------------
     BEGINNER ACTIVITY IDEAS
     ------------------------------------------------------------------------ */
  {
    id: 'activity-paper-stamp',
    kind: 'activity',
    title: 'Cardboard Relief Stamp Study',
    summary: 'An introductory paper-stamp exercise using everyday supplies to explore negative space—inspired by relief printing principles.',
    subtitle: 'A gentle 15-minute printmaking experiment inspired by Jaipur.',
    duration: '15 min activity',
    estimatedTime: '15 min activity',
    level: 'Beginner',
    tags: ['Activity', 'Block Printing', 'Pattern'],
    craftSlug: 'jaipur-block-printing',
    relatedCraftSlugs: ['european-woodcut'],
    supplies: [
      'Scrap cardboard or clean foam tray',
      'Scissors & glue stick',
      'Washable stamp pad or poster paint',
      'Blank notebook or kraft paper',
    ],
    sections: [
      {
        heading: 'Step 1: Build One Simple Petal Shape',
        body: 'Cut two or three simple geometric leaves or diamonds and glue them onto a flat cardboard backing square. Keep margins wide so ink stays neat.',
        keyTakeaway: 'Bold silhouettes print much cleaner than tiny thin curls.',
      },
      {
        heading: 'Step 2: Stamp a 3×3 Grid',
        body: 'Lightly tap ink onto your raised shape and print a gentle 3×3 row. Notice how rotating your stamp by 90° creates an instant lotus-inspired tile.',
        keyTakeaway: 'Play with alignment shifts and celebrate slight handmade imperfections.',
      },
    ],
    checklist: [
      'Stamp one repeating border with at least four impressions.',
      'Test rotating your stamp to invent a second motif.',
    ],
    quiz: [],
  },
  {
    id: 'activity-star-grid',
    kind: 'activity',
    title: 'Draw an 8-Point Courtyard Star',
    summary: 'An introductory geometry sketching exercise inspired by the overlapping-square logic behind Moroccan eight-point tile stars.',
    subtitle: 'A calm geometric sketching exercise inspired by Fez tilework.',
    duration: '10 min activity',
    estimatedTime: '10 min activity',
    level: 'Beginner',
    tags: ['Activity', 'Zellige', 'Geometry'],
    craftSlug: 'zellige-mosaic',
    relatedCraftSlugs: ['iznik-ceramic-painting'],
    supplies: [
      'Graph paper or plain sketchbook',
      'Pencil & ruler',
      'Two colored pencils (e.g. teal & ochre)',
    ],
    sections: [
      {
        heading: 'Step 1: Overlap Two Equal Squares',
        body: 'Lightly draw a square in the center of your page. Using the same center point, draw a second square rotated 45° so all eight points align evenly.',
        keyTakeaway: 'Complex star mosaics grow out of simple overlapping shapes.',
      },
      {
        heading: 'Step 2: Fill Your Heritage Palette',
        body: 'Color the inner octagon warm ochre and the eight outer points deep teal or cobalt. Repeat the sketch softly across a row to see a tessellation emerge.',
        keyTakeaway: 'Contrast between light centers and dark points creates rhythm.',
      },
    ],
    checklist: [
      'Sketch at least one balanced 8-point star.',
      'Shade with two contrasting earthy colors.',
    ],
    quiz: [],
  },
  {
    id: 'activity-story-collage',
    kind: 'activity',
    title: 'Mini Andean Landscape Collage',
    summary: 'An introductory paper or fabric collage exercise exploring layered storytelling—inspired by arpillera composition.',
    subtitle: 'Playful composition exercise inspired by Arpillera appliqué.',
    duration: '20 min activity',
    estimatedTime: '20 min activity',
    level: 'Beginner',
    tags: ['Activity', 'Arpillera', 'Storytelling'],
    craftSlug: 'arpillera-applique',
    relatedCraftSlugs: ['backstrap-weaving', 'coil-basketry'],
    supplies: [
      'Colorful scrap paper or leftover cloth',
      'Cardstock base',
      'Glue stick or simple needle & thread',
      'Marker for dashed stitch lines',
    ],
    sections: [
      {
        heading: 'Step 1: Layer Sky, Peaks & Ground',
        body: 'Tear or cut three rolling hill bands from warm earth tones and place them back-to-front across your base to create joyful landscape depth.',
        keyTakeaway: 'Overlapping curved edges build instant horizon perspective.',
      },
      {
        heading: 'Step 2: Add One Tiny Memory',
        body: 'Place one small house, garden path, or sun circle, then trace playful dashed lines around the edges to echo Arpillera whip stitches.',
        keyTakeaway: 'Even humble paper scraps carry warm personal stories.',
      },
    ],
    checklist: [
      'Layer three distinct background-to-foreground bands.',
      'Add dashed stitch marks along one contrasting edge.',
    ],
    quiz: [],
  },
];

export const lessonsById = Object.fromEntries(lessons.map((lesson) => [lesson.id, lesson]));
export const learningTags = Array.from(new Set(lessons.flatMap((l) => l.tags))).sort((a, b) =>
  a.localeCompare(b)
);
