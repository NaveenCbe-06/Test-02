import type { Lesson } from '../types/craft';

export const lessons: Lesson[] = [
  {
    id: 'lesson-block-printing',
    title: 'First Steps in Block Printing',
    subtitle: 'Understand rhythm, carving, and natural dyes through Jaipur textiles.',
    duration: '6 min read',
    level: 'Beginner',
    craftSlug: 'jaipur-block-printing',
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
    title: 'Reading a Kintsugi Repair',
    subtitle: 'See how broken ceramics become story-filled heirloom vessels.',
    duration: '5 min read',
    level: 'Beginner',
    craftSlug: 'kintsugi',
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
    title: 'Warp, Weft & Balance',
    subtitle: 'Decode woven cloth using the portable backstrap loom.',
    duration: '5 min read',
    level: 'Beginner',
    craftSlug: 'backstrap-weaving',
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
    title: 'Geometry in Zellige Tilework',
    subtitle: 'Discover how repeating stars and colors are chipped entirely by hand.',
    duration: '6 min read',
    level: 'Beginner',
    craftSlug: 'zellige-mosaic',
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
];

export const lessonsById = Object.fromEntries(lessons.map((lesson) => [lesson.id, lesson]));
